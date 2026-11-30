# TirthaSahayak Launch Script (Starts Python Backend & Next.js Frontend)
Write-Host "=========================================" -ForegroundColor Yellow
Write-Host " Starting TirthaSahayak Platform (2.0)" -ForegroundColor Yellow
Write-Host " Plan • Pray • Proceed" -ForegroundColor DarkYellow
Write-Host "=========================================" -ForegroundColor Yellow

$backendJob = Start-Process -FilePath "d:\Hyderabad\backend\venv\Scripts\python.exe" -ArgumentList "-m uvicorn main:app --reload --port 8000 --app-dir backend" -PassThru -NoNewWindow
Write-Host "[✓] Python FastAPI backend started on http://127.0.0.1:8000" -ForegroundColor Green

Set-Location -Path "d:\Hyderabad\frontend"
Write-Host "[✓] Starting Next.js frontend on http://localhost:3000..." -ForegroundColor Cyan
npm run dev
