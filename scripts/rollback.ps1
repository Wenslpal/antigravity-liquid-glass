$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
. (Join-Path $scriptDir '_common.ps1')
$patcher = Join-Path $scriptDir 'patch_asar.py'

$launchInfo = Find-AntigravityLaunch
$exe = $launchInfo.Exe
$installDir = $launchInfo.InstallDir
$asar = Join-Path $installDir 'resources\app.asar'

$stopped = $false
$rolledBack = $false
try {
    $initialTargets = Get-AntigravityStackProcesses $installDir
    if ($initialTargets.Count -gt 0) {
        Write-Host "[LiquidBG] Closing Antigravity stack under $installDir to unlock $asar..." -ForegroundColor Yellow
        foreach ($p in $initialTargets) {
            Stop-Process -Id ([int]$p.ProcessId) -Force -ErrorAction SilentlyContinue
        }
        $stopped = $true
    }

    # Wait until processes exit AND app.asar exclusive lock is genuinely released (up to 12s)
    $unlocked = $false
    $deadline = (Get-Date).AddSeconds(12)
    while ((Get-Date) -lt $deadline) {
        $alive = Get-AntigravityStackProcesses $installDir
        if ($alive.Count -gt 0) {
            foreach ($p in $alive) {
                Stop-Process -Id ([int]$p.ProcessId) -Force -ErrorAction SilentlyContinue
            }
            Start-Sleep -Milliseconds 200
            continue
        }
        if (-not (Test-Path $asar)) {
            $unlocked = $true
            break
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
        Write-Warning '[LiquidBG] app.asar still held after 12s, attempting rollback anyway...'
    }

    python $patcher rollback --asar $asar
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Rollback failed with exit code $LASTEXITCODE"
        exit $LASTEXITCODE
    }
    $rolledBack = $true
} finally {
    if ($stopped -and $exe -and (Test-Path $exe)) {
        Write-Host '[LiquidBG] Relaunching Antigravity...' -ForegroundColor Green
        Start-AntigravityClean $launchInfo
    }
}
if (-not $rolledBack) { exit 1 }
