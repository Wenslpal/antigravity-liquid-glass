param(
  [ValidateSet('save', 'switch', 'add-new')]
  [string]$Action,
  [string]$VaultFile = "",
  [string]$ExpectedEmail = "",
  [string]$ScopeFile = "$env:APPDATA\Antigravity\credential-user-scope",
  [string]$AppStorageFile = "$env:APPDATA\Antigravity\app_storage.json",
  [string]$LockFile = "$env:APPDATA\Antigravity\lockfile",
  [string]$TargetName = "gemini:antigravity",
  [int]$RestartDelaySeconds = 1
)

$ErrorActionPreference = 'Stop'

$vaultRoot = Join-Path (Split-Path -Parent $PSScriptRoot) 'data\vault'
$logFile = Join-Path $vaultRoot 'switch.log'
function Write-VaultLog([string]$msg) {
  try {
    if ($vaultRoot -and -not (Test-Path $vaultRoot)) { New-Item -ItemType Directory -Force -Path $vaultRoot | Out-Null }
    $ts = (Get-Date).ToString('yyyy-MM-dd HH:mm:ss.fff')
    Add-Content -Path $logFile -Value "[$ts] $msg" -Encoding UTF8
  } catch {}
}

Add-Type -AssemblyName System.Security

$credSrc = @"
using System;
using System.Runtime.InteropServices;

public static class WinCredBridge {
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
  public struct CREDENTIAL {
    public uint Flags;
    public uint Type;
    public string TargetName;
    public string Comment;
    public System.Runtime.InteropServices.ComTypes.FILETIME LastWritten;
    public uint CredentialBlobSize;
    public IntPtr CredentialBlob;
    public uint Persist;
    public uint AttributeCount;
    public IntPtr Attributes;
    public string TargetAlias;
    public string UserName;
  }

  public sealed class ReadResult {
    public bool Found;
    public int ErrorCode;
    public string UserName;
    public uint Persist;
    public byte[] Blob;
  }

  public sealed class OpResult {
    public bool Ok;
    public int ErrorCode;
  }

  [DllImport("advapi32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
  public static extern bool CredReadW(string target, uint type, uint reservedFlag, out IntPtr credPtr);

  [DllImport("advapi32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
  public static extern bool CredWriteW([In] ref CREDENTIAL userCredential, [In] uint flags);

  [DllImport("advapi32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
  public static extern bool CredDeleteW(string target, uint type, uint flags);

  [DllImport("advapi32.dll", SetLastError = true)]
  public static extern void CredFree(IntPtr cred);

  [DllImport("kernel32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
  public static extern bool MoveFileExW(string lpExistingFileName, string lpNewFileName, uint dwFlags);

  public static ReadResult ReadGeneric(string target) {
    IntPtr ptr;
    if (!CredReadW(target, 1, 0, out ptr)) {
      return new ReadResult { Found = false, ErrorCode = Marshal.GetLastWin32Error(), UserName = "", Persist = 2, Blob = new byte[0] };
    }
    try {
      CREDENTIAL c = (CREDENTIAL)Marshal.PtrToStructure(ptr, typeof(CREDENTIAL));
      byte[] blob = new byte[c.CredentialBlobSize];
      if (c.CredentialBlobSize > 0 && c.CredentialBlob != IntPtr.Zero) {
        Marshal.Copy(c.CredentialBlob, blob, 0, (int)c.CredentialBlobSize);
      }
      return new ReadResult { Found = true, ErrorCode = 0, UserName = c.UserName ?? "", Persist = c.Persist > 0 ? c.Persist : 2u, Blob = blob };
    } finally {
      CredFree(ptr);
    }
  }

  public static OpResult WriteGeneric(string target, string userName, byte[] blob, uint persist) {
    if (blob == null || blob.Length == 0 || blob.Length > 2560) {
      return new OpResult { Ok = false, ErrorCode = 87 };
    }
    IntPtr mem = IntPtr.Zero;
    try {
      mem = Marshal.AllocCoTaskMem(blob.Length);
      Marshal.Copy(blob, 0, mem, blob.Length);
      CREDENTIAL c = new CREDENTIAL();
      c.Type = 1; // CRED_TYPE_GENERIC
      c.TargetName = target;
      c.UserName = userName ?? "";
      c.CredentialBlobSize = (uint)blob.Length;
      c.CredentialBlob = mem;
      c.Persist = persist > 0 ? persist : 2u;
      bool ok = CredWriteW(ref c, 0);
      return new OpResult { Ok = ok, ErrorCode = ok ? 0 : Marshal.GetLastWin32Error() };
    } finally {
      if (mem != IntPtr.Zero) Marshal.FreeCoTaskMem(mem);
    }
  }

  public static OpResult DeleteGeneric(string target) {
    bool ok = CredDeleteW(target, 1, 0);
    return new OpResult { Ok = ok, ErrorCode = ok ? 0 : Marshal.GetLastWin32Error() };
  }

  public static OpResult ReplaceFileAtomic(string srcTmp, string dest) {
    // MOVEFILE_REPLACE_EXISTING (0x1) | MOVEFILE_WRITE_THROUGH (0x8)
    bool ok = MoveFileExW(srcTmp, dest, 0x9);
    return new OpResult { Ok = ok, ErrorCode = ok ? 0 : Marshal.GetLastWin32Error() };
  }
}
"@

Add-Type -TypeDefinition $credSrc -Language CSharp

function Protect-Bytes([byte[]]$plain) {
  return [System.Security.Cryptography.ProtectedData]::Protect(
    $plain, $null, [System.Security.Cryptography.DataProtectionScope]::CurrentUser
  )
}

function Unprotect-Bytes([byte[]]$enc) {
  return [System.Security.Cryptography.ProtectedData]::Unprotect(
    $enc, $null, [System.Security.Cryptography.DataProtectionScope]::CurrentUser
  )
}

function Read-BytesShared([string]$filePath) {
  if (-not (Test-Path $filePath)) { return $null }
  $fs = [System.IO.File]::Open($filePath, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read, [System.IO.FileShare]::ReadWrite -bor [System.IO.FileShare]::Delete)
  try {
    $ms = New-Object System.IO.MemoryStream
    $fs.CopyTo($ms)
    return $ms.ToArray()
  } finally {
    $fs.Dispose()
  }
}

function Write-BytesAtomic([string]$destPath, [byte[]]$bytes) {
  $dir = Split-Path -Parent $destPath
  if ($dir -and -not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  $tmp = "$destPath.$PID.$([Guid]::NewGuid().ToString('N').Substring(0,8)).tmp"
  try {
    $fs = [System.IO.File]::Open($tmp, [System.IO.FileMode]::CreateNew, [System.IO.FileAccess]::Write, [System.IO.FileShare]::None)
    try {
      $fs.Write($bytes, 0, $bytes.Length)
      $fs.Flush($true)
    } finally {
      $fs.Dispose()
    }
    $mv = [WinCredBridge]::ReplaceFileAtomic($tmp, $destPath)
    if (-not $mv.Ok) {
      throw "Atomic replace failed for $destPath (win32=$($mv.ErrorCode))"
    }
  } catch {
    try { if (Test-Path $tmp) { Remove-Item -Path $tmp -Force -ErrorAction SilentlyContinue } } catch {}
    throw
  }
}

function Find-AntigravityLaunch {
  $exe = $null
  $argsStr = ""
  try {
    $procs = Get-CimInstance Win32_Process -Filter "Name='Antigravity.exe'" -ErrorAction SilentlyContinue
    foreach ($p in $procs) {
      if (-not $p.ExecutablePath -or -not (Test-Path $p.ExecutablePath)) { continue }
      $cl = [string]$p.CommandLine
      # Ignore child Electron processes (--type=...) and Node sidecar runners (--import=...)
      if ($cl -match '--type=' -or $cl -match '--import=') { continue }
      $exe = $p.ExecutablePath
      if ($cl -match '^"[^"]+"\s*(.*)$') { $argsStr = $Matches[1].Trim() }
      elseif ($cl -match '^\S+\s*(.*)$') { $argsStr = $Matches[1].Trim() }
      # Strip volatile remote-debugging-port=0 if present so relaunch stays clean
      $argsStr = ($argsStr -replace '(?:^|\s)--remote-debugging-port=\S+', '').Trim()
      break
    }
  } catch {}
  if (-not $exe) {
    $cands = @(
      "$env:LOCALAPPDATA\Programs\antigravity\Antigravity.exe",
      "$env:LOCALAPPDATA\Programs\Antigravity\Antigravity.exe"
    )
    foreach ($c in $cands) {
      if (Test-Path $c) { $exe = $c; break }
    }
  }
  return @{ Exe = $exe; Args = $argsStr }
}

function Start-AntigravityClean($launchInfo) {
  if (-not $launchInfo -or -not $launchInfo.Exe -or -not (Test-Path $launchInfo.Exe)) {
    Write-VaultLog "WARN: Antigravity.exe not found for relaunch"
    return
  }
  if ($launchInfo.Args) {
    Write-VaultLog "Launching: $($launchInfo.Exe) $($launchInfo.Args)"
    Start-Process -FilePath $launchInfo.Exe -ArgumentList $launchInfo.Args
  } else {
    Write-VaultLog "Launching: $($launchInfo.Exe)"
    Start-Process -FilePath $launchInfo.Exe
  }
}

function Wait-FileUnlocked([string]$filePath, [int]$timeoutMs = 5000) {
  if (-not (Test-Path $filePath)) { return $true }
  $deadline = (Get-Date).AddMilliseconds($timeoutMs)
  while ((Get-Date) -lt $deadline) {
    try {
      $fs = [System.IO.File]::Open($filePath, [System.IO.FileMode]::Open, [System.IO.FileAccess]::ReadWrite, [System.IO.FileShare]::None)
      $fs.Dispose()
      return $true
    } catch {
      Start-Sleep -Milliseconds 150
    }
  }
  return $false
}

function Stop-AntigravityStack {
  Write-VaultLog "Stopping Antigravity and language_server..."
  Get-Process -Name 'Antigravity','language_server*' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
  $deadline = (Get-Date).AddSeconds(9)
  $allDead = $false
  while ((Get-Date) -lt $deadline) {
    $alive = @(Get-Process -Name 'Antigravity','language_server*' -ErrorAction SilentlyContinue)
    if ($alive.Count -eq 0) { $allDead = $true; break }
    $alive | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Milliseconds 200
  }
  if (-not $allDead) {
    throw "Antigravity or language_server failed to terminate within 9s"
  }
  # Wait for real file lock release (zero blind sleep guessing)
  foreach ($f in @($AppStorageFile, $ScopeFile, $LockFile)) {
    if (-not (Wait-FileUnlocked $f 4500)) {
      throw "File still locked after process exit: $f"
    }
  }
}

function Update-LastLoginEmail([string]$email) {
  if (-not (Test-Path $AppStorageFile)) { return }
  try {
    $raw = [System.Text.Encoding]::UTF8.GetString((Read-BytesShared $AppStorageFile))
    $json = $raw | ConvertFrom-Json
    if ($email) {
      $json | Add-Member -MemberType NoteProperty -Name 'agy.onboarding.lastLoginUsername' -Value $email -Force
    } else {
      if ($json.PSObject.Properties['agy.onboarding.lastLoginUsername']) {
        $json.PSObject.Properties.Remove('agy.onboarding.lastLoginUsername')
      }
    }
    $out = $json | ConvertTo-Json -Depth 25 -Compress
    Write-BytesAtomic $AppStorageFile ([System.Text.Encoding]::UTF8.GetBytes($out))
  } catch {
    Write-VaultLog "Update-LastLoginEmail warning: $($_.Exception.Message)"
  }
}

# OS-level mutex prevents concurrent save/switch/add-new races
$mutex = New-Object System.Threading.Mutex($false, 'Local\AntigravityLiquidBgVault')
$hasLock = $false
try {
  try {
    $hasLock = $mutex.WaitOne(15000)
  } catch [System.Threading.AbandonedMutexException] {
    $hasLock = $true
  }
  if (-not $hasLock) {
    Write-VaultLog "ERR:MUTEX_TIMEOUT"
    Write-Output "ERR:MUTEX_TIMEOUT"
    exit 7
  }

  if ($Action -eq 'save') {
    if (-not $VaultFile) { throw "VaultFile required" }
    $res = [WinCredBridge]::ReadGeneric($TargetName)
    if (-not $res.Found) {
      Write-Output "ERR:CRED_NOT_FOUND:$($res.ErrorCode)"
      exit 2
    }
    if ($null -eq $res.Blob -or $res.Blob.Length -eq 0) {
      Write-Output "ERR:CRED_EMPTY"
      exit 2
    }
    # Guard against stale-cache identity mismatch (never overwrite Account A's snapshot with Account B's live token!)
    if ($ExpectedEmail) {
      try {
        $liveJson = ([System.Text.Encoding]::UTF8.GetString($res.Blob)) | ConvertFrom-Json
        $liveEmail = [string]$liveJson.id_token_email
        if ($liveEmail -and $liveEmail.Trim().ToLowerInvariant() -ne $ExpectedEmail.Trim().ToLowerInvariant()) {
          Write-VaultLog "Save aborted: expected=$ExpectedEmail, liveCred=$liveEmail"
          Write-Output "ERR:EMAIL_MISMATCH"
          exit 8
        }
      } catch {}
    }
    $scopeB64 = ""
    $scopeBytes = Read-BytesShared $ScopeFile
    if ($null -ne $scopeBytes -and $scopeBytes.Length -gt 0) {
      $scopeB64 = [Convert]::ToBase64String($scopeBytes)
    }
    $payload = @{
      userName = $res.UserName
      persist  = [int]$res.Persist
      blobB64  = [Convert]::ToBase64String($res.Blob)
      scopeB64 = $scopeB64
      savedAt  = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
    } | ConvertTo-Json -Compress
    $encBytes = Protect-Bytes ([System.Text.Encoding]::UTF8.GetBytes($payload))
    Write-BytesAtomic $VaultFile $encBytes
    Write-Output "OK:SAVED"
    exit 0
  }

  if ($Action -eq 'add-new') {
    $launchInfo = Find-AntigravityLaunch
    $stopped = $false
    try {
      Write-VaultLog "=== ADD-NEW ACCOUNT (local clear without Google revoke) ==="
      if ($RestartDelaySeconds -gt 0) { Start-Sleep -Seconds $RestartDelaySeconds }
      Stop-AntigravityStack
      $stopped = $true

      $prevCred = [WinCredBridge]::ReadGeneric($TargetName)
      $prevScope = Read-BytesShared $ScopeFile
      try {
        $del = [WinCredBridge]::DeleteGeneric($TargetName)
        # 1168 = ERROR_NOT_FOUND (already clear)
        if (-not $del.Ok -and $del.ErrorCode -ne 1168) {
          throw "CredDeleteW failed (win32=$($del.ErrorCode))"
        }
        if (Test-Path $ScopeFile) {
          Remove-Item -Path $ScopeFile -Force
        }
        Update-LastLoginEmail ""
        Write-VaultLog "Local credential cleared cleanly."
      } catch {
        Write-VaultLog "ADD-NEW mutation failed, rolling back: $($_.Exception.Message)"
        if ($prevCred -and $prevCred.Found -and $prevCred.Blob.Length -gt 0) {
          [void][WinCredBridge]::WriteGeneric($TargetName, $prevCred.UserName, $prevCred.Blob, $prevCred.Persist)
        }
        if ($null -ne $prevScope -and $prevScope.Length -gt 0) {
          try { Write-BytesAtomic $ScopeFile $prevScope } catch {}
        }
        throw
      }
      Write-VaultLog "=== ADD-NEW DONE ==="
      Write-Output "OK:ADD_NEW"
      exit 0
    } catch {
      Write-VaultLog "ADD-NEW ERROR: $($_.Exception.Message)"
      exit 5
    } finally {
      if ($stopped) { Start-AntigravityClean $launchInfo }
    }
  }

  if ($Action -eq 'switch') {
    $launchInfo = Find-AntigravityLaunch
    $stopped = $false
    try {
      Write-VaultLog "=== SWITCH START: $VaultFile ==="
      if (-not $VaultFile -or -not (Test-Path $VaultFile)) {
        Write-VaultLog "ERR:VAULT_MISSING"
        Write-Output "ERR:VAULT_MISSING"
        exit 3
      }
      # 1. Fully decrypt & validate BOTH blobB64 and scopeB64 BEFORE stopping Antigravity!
      $encBytes = Read-BytesShared $VaultFile
      if ($null -eq $encBytes -or $encBytes.Length -eq 0) {
        throw "Vault file is empty"
      }
      $plainBytes = Unprotect-Bytes $encBytes
      $obj = ([System.Text.Encoding]::UTF8.GetString($plainBytes)) | ConvertFrom-Json
      if (-not $obj -or -not $obj.blobB64) {
        throw "Vault payload missing blobB64"
      }
      $blob = [Convert]::FromBase64String([string]$obj.blobB64)
      if ($null -eq $blob -or $blob.Length -eq 0 -or $blob.Length -gt 2560) {
        throw "Vault blob invalid length ($($blob.Length))"
      }
      $scopeBytes = $null
      if ($obj.scopeB64) {
        $scopeBytes = [Convert]::FromBase64String([string]$obj.scopeB64)
      }
      $persist = if ($obj.persist -and [uint32]$obj.persist -gt 0) { [uint32]$obj.persist } else { [uint32]2 }
      $emailHint = ""
      try {
        $credJson = ([System.Text.Encoding]::UTF8.GetString($blob)) | ConvertFrom-Json
        if ($credJson.id_token_email) { $emailHint = [string]$credJson.id_token_email }
      } catch {
        throw "Vault credential blob is not valid JSON"
      }
      Write-VaultLog "Validated snapshot ok (blobLen=$($blob.Length), scopeLen=$(if ($scopeBytes) { $scopeBytes.Length } else { 0 }), email=$emailHint)"

      if ($RestartDelaySeconds -gt 0) { Start-Sleep -Seconds $RestartDelaySeconds }

      # 2. Stop Antigravity + language_server and wait for real file-lock release
      Stop-AntigravityStack
      $stopped = $true

      # 3. Capture previous state in memory for atomic rollback on any failure
      $prevCred = [WinCredBridge]::ReadGeneric($TargetName)
      $prevScope = Read-BytesShared $ScopeFile

      try {
        $wr = [WinCredBridge]::WriteGeneric($TargetName, [string]$obj.userName, $blob, $persist)
        if (-not $wr.Ok) {
          throw "CredWriteW failed (win32=$($wr.ErrorCode))"
        }
        if ($null -ne $scopeBytes -and $scopeBytes.Length -gt 0) {
          Write-BytesAtomic $ScopeFile $scopeBytes
        } elseif (Test-Path $ScopeFile) {
          Remove-Item -Path $ScopeFile -Force
        }
        if ($emailHint) {
          Update-LastLoginEmail $emailHint
        }
        Write-VaultLog "Credentials, scope & app_storage written atomically."
      } catch {
        Write-VaultLog "SWITCH mutation failed, rolling back previous account: $($_.Exception.Message)"
        if ($prevCred -and $prevCred.Found -and $prevCred.Blob.Length -gt 0) {
          [void][WinCredBridge]::WriteGeneric($TargetName, $prevCred.UserName, $prevCred.Blob, $prevCred.Persist)
        }
        if ($null -ne $prevScope -and $prevScope.Length -gt 0) {
          try { Write-BytesAtomic $ScopeFile $prevScope } catch {}
        }
        throw
      }

      Write-VaultLog "=== SWITCH DONE ==="
      Write-Output "OK:SWITCHED"
      exit 0
    } catch {
      Write-VaultLog "SWITCH ERROR: $($_.Exception.Message)"
      exit 6
    } finally {
      if ($stopped) { Start-AntigravityClean $launchInfo }
    }
  }
} finally {
  if ($hasLock) { try { $mutex.ReleaseMutex() } catch {} }
  $mutex.Dispose()
}
