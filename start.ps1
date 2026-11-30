# TirthaSahayak Launch Script (Starts Python Backend & Next.js Frontend)
$rootDir = $PSScriptRoot

Write-Host "=========================================" -ForegroundColor Yellow
Write-Host " Starting TirthaSahayak Platform" -ForegroundColor Yellow
Write-Host " Plan • Pray • Proceed" -ForegroundColor DarkYellow
Write-Host "=========================================" -ForegroundColor Yellow

# 1. Check Python Venv
$venvPython = Join-Path $rootDir "backend\venv\Scripts\python.exe"
if (-not (Test-Path $venvPython)) {
    Write-Host "[!] Virtual environment not found in backend\venv." -ForegroundColor Yellow
    Write-Host "[*] Creating virtual environment..." -ForegroundColor Cyan
    python -m venv (Join-Path $rootDir "backend\venv")
    Write-Host "[*] Installing backend dependencies..." -ForegroundColor Cyan
    & $venvPython -m pip install -r (Join-Path $rootDir "backend\requirements.txt")
}

# 2. Start Backend
Write-Host "[*] Starting FastAPI Backend on http://localhost:8000..." -ForegroundColor Green
$backendProcess = Start-Process -FilePath $venvPython -ArgumentList "-m uvicorn main:app --reload --port 8000 --app-dir `"$rootDir\backend`"" -PassThru -NoNewWindow
Write-Host "[✓] Python FastAPI backend running (PID: $($backendProcess.Id))" -ForegroundColor Green
Write-Host "    Docs: http://localhost:8000/docs" -ForegroundColor DarkGreen

# 3. Check Frontend node_modules
$nodeModules = Join-Path $rootDir "frontend\node_modules"
if (-not (Test-Path $nodeModules)) {
    Write-Host "[!] node_modules not found in frontend. Running npm install..." -ForegroundColor Yellow
    Push-Location (Join-Path $rootDir "frontend")
    npm install
    Pop-Location
}

# 4. Detect Wi-Fi IP and Start Frontend
$localIp = (ipconfig | Select-String -Pattern "IPv4 Address[^\:]*:\s*([0-9\.]+)" | ForEach-Object { $_.Matches[0].Groups[1].Value } | Where-Object { $_ -notlike "127.*" } | Select-Object -First 1)

Set-Location -Path (Join-Path $rootDir "frontend")
Write-Host "[✓] Starting Next.js frontend..." -ForegroundColor Cyan
Write-Host "    💻 Laptop: http://localhost:3000" -ForegroundColor Cyan
if ($localIp) {
    Write-Host "    📱 Phone:  http://$($localIp):3000" -ForegroundColor Magenta
}
npm run dev
