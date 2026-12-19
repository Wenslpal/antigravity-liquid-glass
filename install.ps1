$ErrorActionPreference = 'Stop'
$srcRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$destRoot = Join-Path $env:USERPROFILE '.gemini\config\plugins\liquid-bg'

Write-Host "[LiquidBG] Installing plugin to $destRoot ..." -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path $destRoot | Out-Null

foreach ($item in @('plugin.json', 'mcp_config.json', 'assets', 'runtime', 'server', 'ui', 'scripts')) {
    $src = Join-Path $srcRoot $item
    if (Test-Path $src) {
        Copy-Item -Path $src -Destination $destRoot -Recurse -Force
    }
}

$reapply = Join-Path $destRoot 'scripts\reapply.ps1'
Write-Host '[LiquidBG] Applying surgical ASAR hook and relaunching Antigravity...' -ForegroundColor Green
& powershell -ExecutionPolicy Bypass -File $reapply
