param(
    [switch]$Delay,
    [int]$DelaySeconds = 0
)

$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$patcher = Join-Path $scriptDir 'patch_asar.py'
$exe = Join-Path $env:LOCALAPPDATA 'Programs\antigravity\Antigravity.exe'
$asar = Join-Path $env:LOCALAPPDATA 'Programs\antigravity\resources\app.asar'
$bak = "$asar.liquid-bg-bak"
$logFile = Join-Path (Split-Path -Parent $scriptDir) 'data\reapply.log'

function Write-Log($msg) {
    try {
        $dir = Split-Path -Parent $logFile
        if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
        Add-Content -Path $logFile -Value ("[{0}] {1}" -f (Get-Date -Format 's'), $msg)
    } catch {}
    Write-Host $msg
}

if ($DelaySeconds -gt 0) {
    Start-Sleep -Seconds $DelaySeconds
} elseif ($Delay) {
    Start-Sleep -Milliseconds 1100
}

Write-Log '[LiquidGlassMiami] Stopping Antigravity processes to unlock app.asar...'
$launchArgs = ''
try {
    $mainProc = Get-CimInstance Win32_Process -Filter "Name='Antigravity.exe'" -ErrorAction SilentlyContinue |
        Where-Object { $_.CommandLine -and $_.CommandLine -notmatch '--type=' } |
        Select-Object -First 1
    if ($mainProc -and $mainProc.CommandLine) {
        $cmdLine = [string]$mainProc.CommandLine
        if ($cmdLine -match '^"[^"]+"\s*(.*)$') { $launchArgs = $Matches[1].Trim() }
        elseif ($cmdLine -match '^\S+\s*(.*)$') { $launchArgs = $Matches[1].Trim() }
    }
} catch {}
$procs = Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue
if ($procs) {
    $procs | Stop-Process -Force -ErrorAction SilentlyContinue
}

# Wait until app.asar file lock is genuinely released (up to 10s)
$unlocked = $false
for ($i = 0; $i -lt 40; $i++) {
    try {
        $fs = [System.IO.File]::Open($asar, 'Open', 'ReadWrite', 'None')
        $fs.Close()
        $unlocked = $true
        break
    } catch {
        Start-Sleep -Milliseconds 250
    }
}

if (-not $unlocked) {
    Write-Log '[LiquidGlassMiami] WARN: app.asar still held, retrying Stop-Process...'
    Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Milliseconds 1000
}

$patched = $false
for ($attempt = 1; $attempt -le 3; $attempt++) {
    Write-Log "[LiquidGlassMiami] Patch attempt $attempt/3..."
    & python $patcher apply
    if ($LASTEXITCODE -eq 0) {
        $patched = $true
        break
    }
    Start-Sleep -Milliseconds 800
}

if (-not $patched) {
    Write-Log '[LiquidGlassMiami] ERROR: Patch failed after 3 attempts. Ensuring app.asar integrity...'
    if ((-not (Test-Path $asar) -or (Get-Item $asar).Length -lt 100000) -and (Test-Path $bak)) {
        Copy-Item -Path $bak -Destination $asar -Force
        Write-Log '[LiquidGlassMiami] Restored clean backup app.asar.'
    }
}

if (Test-Path $exe) {
    Write-Log '[LiquidGlassMiami] Relaunching Antigravity...'
    if ($launchArgs) {
        Start-Process $exe -ArgumentList $launchArgs
    } else {
        Start-Process $exe
    }
}
if (-not $patched) { exit 1 }
