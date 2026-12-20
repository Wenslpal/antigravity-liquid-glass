param(
    [switch]$Delay,
    [int]$DelaySeconds = 0
)

$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$patcher = Join-Path $scriptDir 'patch_asar.py'
$logFile = Join-Path (Split-Path -Parent $scriptDir) 'data\reapply.log'

function Write-Log($msg) {
    try {
        $dir = Split-Path -Parent $logFile
        if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
        Add-Content -Path $logFile -Value ("[{0}] {1}" -f (Get-Date -Format 's'), $msg)
    } catch {}
    Write-Host $msg
}

$mutex = New-Object System.Threading.Mutex($false, 'Local\AntigravityLiquidBgRepatch')
$hasLock = $false
try {
    try {
        $hasLock = $mutex.WaitOne(20000)
    } catch [System.Threading.AbandonedMutexException] {
        $hasLock = $true
    }
    if (-not $hasLock) {
        Write-Log '[LiquidGlassMiami] Another repatch instance is already running, exiting.'
        exit 0
    }

    if ($DelaySeconds -gt 0) {
        Start-Sleep -Seconds $DelaySeconds
    } elseif ($Delay) {
        Start-Sleep -Milliseconds 1100
    }

    $exe = $null
    $launchArgs = ''
    try {
        $procs = Get-CimInstance Win32_Process -Filter "Name='Antigravity.exe'" -ErrorAction SilentlyContinue
        foreach ($p in $procs) {
            if (-not $p.ExecutablePath -or -not (Test-Path $p.ExecutablePath)) { continue }
            $cl = [string]$p.CommandLine
            if ($cl -match '--type=' -or $cl -match '--import=') { continue }
            $exe = $p.ExecutablePath
            if ($cl -match '^"[^"]+"\s*(.*)$') { $launchArgs = $Matches[1].Trim() }
            elseif ($cl -match '^\S+\s*(.*)$') { $launchArgs = $Matches[1].Trim() }
            $launchArgs = ($launchArgs -replace '(?:^|\s)--remote-debugging-port=\S+', '').Trim()
            break
        }
    } catch {}
    if (-not $exe) {
        foreach ($cand in @(
            (Join-Path $env:LOCALAPPDATA 'Programs\antigravity\Antigravity.exe'),
            (Join-Path $env:LOCALAPPDATA 'Programs\Antigravity\Antigravity.exe')
        )) {
            if (Test-Path $cand) { $exe = $cand; break }
        }
    }
    $asar = if ($exe) { Join-Path (Split-Path -Parent $exe) 'resources\app.asar' } else { Join-Path $env:LOCALAPPDATA 'Programs\antigravity\resources\app.asar' }
    $bak = "$asar.liquid-bg-bak"

    Write-Log "[LiquidGlassMiami] Stopping Antigravity stack to unlock $asar..."
    $stopped = $false
    $patched = $false
    try {
        Get-Process -Name 'Antigravity','language_server*' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
        $stopped = $true

        # Wait until processes exit AND app.asar exclusive lock is genuinely released (up to 12s)
        $unlocked = $false
        $deadline = (Get-Date).AddSeconds(12)
        while ((Get-Date) -lt $deadline) {
            $alive = @(Get-Process -Name 'Antigravity','language_server*' -ErrorAction SilentlyContinue)
            if ($alive.Count -gt 0) {
                $alive | Stop-Process -Force -ErrorAction SilentlyContinue
                Start-Sleep -Milliseconds 200
                continue
            }
            try {
                $fs = [System.IO.File]::Open($asar, 'Open', 'ReadWrite', 'None')
                $fs.Dispose()
                $unlocked = $true
                break
            } catch {
                Start-Sleep -Milliseconds 200
            }
        }
        if (-not $unlocked) {
            Write-Log '[LiquidGlassMiami] WARN: app.asar still held after 12s, attempting patch anyway...'
        }

        $prevEap = $ErrorActionPreference
        $ErrorActionPreference = 'Continue'
        try {
            for ($attempt = 1; $attempt -le 3; $attempt++) {
                Write-Log "[LiquidGlassMiami] Patch attempt $attempt/3..."
                $pyOut = & python $patcher apply 2>&1
                $code = $LASTEXITCODE
                if ($pyOut) { Write-Log (($pyOut | Out-String).Trim()) }
                if ($code -eq 0) {
                    $patched = $true
                    break
                }
                Start-Sleep -Milliseconds 700
            }
        } finally {
            $ErrorActionPreference = $prevEap
        }

        if (-not $patched) {
            Write-Log '[LiquidGlassMiami] ERROR: Patch failed after 3 attempts. Ensuring app.asar integrity...'
            if ((-not (Test-Path $asar) -or (Get-Item $asar).Length -lt 100000) -and (Test-Path $bak)) {
                $tmpRestore = "$asar.$PID.restore.tmp"
                Copy-Item -Path $bak -Destination $tmpRestore -Force
                Move-Item -Path $tmpRestore -Destination $asar -Force
                Write-Log '[LiquidGlassMiami] Restored clean backup app.asar atomically.'
            }
        }
    } finally {
        if ($stopped -and $exe -and (Test-Path $exe)) {
            Write-Log '[LiquidGlassMiami] Relaunching Antigravity...'
            if ($launchArgs) {
                Start-Process -FilePath $exe -ArgumentList $launchArgs
            } else {
                Start-Process -FilePath $exe
            }
        }
    }
    if (-not $patched) { exit 1 }
} finally {
    if ($hasLock) { try { $mutex.ReleaseMutex() } catch {} }
    $mutex.Dispose()
}
