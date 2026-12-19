$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$patcher = Join-Path $scriptDir 'patch_asar.py'

$procs = Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue
if ($procs) {
    Write-Host '[LiquidBG] Closing Antigravity to unlock app.asar...' -ForegroundColor Yellow
    $procs | Stop-Process -Force
    Start-Sleep -Milliseconds 1200
}

python $patcher rollback
if ($LASTEXITCODE -ne 0) {
    Write-Error "Rollback failed with exit code $LASTEXITCODE"
    exit $LASTEXITCODE
}

$exe = Join-Path $env:LOCALAPPDATA 'Programs\antigravity\Antigravity.exe'
if (Test-Path $exe) {
    Write-Host '[LiquidBG] Relaunching Antigravity...' -ForegroundColor Green
    Start-Process $exe
}
