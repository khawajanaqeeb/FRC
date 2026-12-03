$ErrorActionPreference = "Stop"

Write-Host "Starting FRC Python FastAPI Backend on http://127.0.0.1:8000 ..." -ForegroundColor Cyan
$backendJob = Start-Process -FilePath "$PSScriptRoot\backend\.venv\Scripts\uvicorn.exe" `
    -ArgumentList "app.main:app --reload --port 8000" `
    -WorkingDirectory "$PSScriptRoot\backend" `
    -PassThru

Write-Host "Starting FRC Next.js Frontend on http://localhost:3000 ..." -ForegroundColor Cyan
try {
    Push-Location "$PSScriptRoot\frontend"
    npm run dev
}
finally {
    Pop-Location
    if ($backendJob -and !$backendJob.HasExited) {
        Stop-Process -Id $backendJob.Id -Force
    }
}
