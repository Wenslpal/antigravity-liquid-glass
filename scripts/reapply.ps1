param(
    [switch]$Delay,
    [int]$DelaySeconds = 0
)

$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
. (Join-Path $scriptDir '_common.ps1')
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

    $launchInfo = Find-AntigravityLaunch
    $exe = $launchInfo.Exe
    $installDir = $launchInfo.InstallDir
    $asar = Join-Path $installDir 'resources\app.asar'
    $bak = "$asar.liquid-bg-bak"

    Write-Log "[LiquidGlassMiami] Stopping Antigravity stack under $installDir to unlock $asar..."
    $stopped = $false
    $patched = $false
    try {
        $initialTargets = Get-AntigravityStackProcesses $installDir
        foreach ($p in $initialTargets) {
            Stop-Process -Id ([int]$p.ProcessId) -Force -ErrorAction SilentlyContinue
        }
        $stopped = $true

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
                $pyOut = & python $patcher apply --asar $asar 2>&1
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
            Write-Log '[LiquidGlassMiami] Relaunching Antigravity (detached, no inherited console)...'
            Start-AntigravityClean $launchInfo { param($m) Write-Log "[LiquidGlassMiami] $m" }
        }
    }
    if (-not $patched) { exit 1 }
} finally {
    if ($hasLock) { try { $mutex.ReleaseMutex() } catch {} }
    $mutex.Dispose()
}
