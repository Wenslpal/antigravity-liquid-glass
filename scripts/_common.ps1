# Shared Antigravity process discovery, scoped stack termination, lock waiting & clean WMI relaunch.
# NOTE: Never use Stop-Process -Name on language_server*; always scope by PID/installDir/parent PID.

function Find-AntigravityLaunch {
    $exe = $null
    $argsStr = ''
    try {
        $procs = Get-CimInstance Win32_Process -Filter "Name='Antigravity.exe'" -ErrorAction SilentlyContinue
        foreach ($p in $procs) {
            if (-not $p.ExecutablePath -or -not (Test-Path $p.ExecutablePath)) { continue }
            $cl = [string]$p.CommandLine
            if ($cl -match '--type=' -or $cl -match '--import=') { continue }
            $exe = $p.ExecutablePath
            if ($cl -match '^"[^"]+"\s*(.*)$') { $argsStr = $Matches[1].Trim() }
            elseif ($cl -match '^\S+\s*(.*)$') { $argsStr = $Matches[1].Trim() }
            $argsStr = ($argsStr -replace '(?:^|\s)--remote-debugging-port=\S+', '').Trim()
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
    $installDir = if ($exe) { (Split-Path -Parent $exe).TrimEnd('\') } else { (Join-Path $env:LOCALAPPDATA 'Programs\antigravity').TrimEnd('\') }
    return @{
        Exe        = $exe
        Args       = $argsStr
        InstallDir = $installDir
    }
}

function Get-AntigravityStackProcesses([string]$rootDir) {
    $dirPrefix = if ($rootDir) { ($rootDir.TrimEnd('\') + '\').ToLowerInvariant() } else { '' }
    $agPids = New-Object 'System.Collections.Generic.HashSet[int]'
    $targets = @()
    try {
        $all = Get-CimInstance Win32_Process -Filter "Name='Antigravity.exe' OR Name LIKE 'language_server%'" -ErrorAction SilentlyContinue
        foreach ($p in $all) {
            if ($p.Name -ieq 'Antigravity.exe') {
                $ep = if ($p.ExecutablePath) { [string]$p.ExecutablePath } else { '' }
                if ($dirPrefix -eq '' -or -not $ep -or $ep.ToLowerInvariant().StartsWith($dirPrefix)) {
                    [void]$agPids.Add([int]$p.ProcessId)
                    $targets += $p
                }
            }
        }
        foreach ($p in $all) {
            if ($p.Name -ieq 'Antigravity.exe') { continue }
            $ep = if ($p.ExecutablePath) { [string]$p.ExecutablePath } else { '' }
            $inDir = ($dirPrefix -ne '') -and $ep.ToLowerInvariant().StartsWith($dirPrefix)
            $fromAg = $agPids.Contains([int]$p.ParentProcessId)
            if ($inDir -or $fromAg) {
                $targets += $p
            }
        }
    } catch {}
    return @($targets)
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

function Start-AntigravityClean($launchInfo, [scriptblock]$OnLog = $null) {
    if (-not $launchInfo -or -not $launchInfo.Exe -or -not (Test-Path $launchInfo.Exe)) {
        if ($OnLog) { & $OnLog 'WARN: Antigravity.exe not found for relaunch' }
        return
    }
    $exePath = $launchInfo.Exe
    $launchArgs = [string]$launchInfo.Args
    $cmdLine = if ($launchArgs) { "`"$exePath`" $launchArgs" } else { "`"$exePath`"" }
    if ($OnLog) { & $OnLog "Launching (detached): $cmdLine" }
    try {
        $r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = $cmdLine }
        if ($null -eq $r -or $r.ReturnValue -ne 0) { throw "WMI ReturnValue=$($r.ReturnValue)" }
    } catch {
        if ($OnLog) { & $OnLog "WMI relaunch fallback: $($_.Exception.Message)" }
        if ($launchArgs) {
            Start-Process -FilePath $exePath -ArgumentList $launchArgs -WindowStyle Normal
        } else {
            Start-Process -FilePath $exePath -WindowStyle Normal
        }
    }
}
