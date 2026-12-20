param(
    [switch]$Delay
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

if ($Delay) {
    Start-Sleep -Milliseconds 1100
}

Write-Log '[LiquidGlassMiami] Stopping Antigravity processes to unlock app.asar...'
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
    Start-Process $exe
}
if (-not $patched) { exit 1 }
