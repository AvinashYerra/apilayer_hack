Write-Host "Starting Remote Jobs Portal..." -ForegroundColor Green
Write-Host ""
Write-Host "Opening in your default browser..." -ForegroundColor Cyan
Write-Host "Server will be available at: http://localhost:8000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Red
Write-Host ""

# Open browser
Start-Process "http://localhost:8000"

# Start Python server
python -m http.server 8000

