@echo off
echo Starting Remote Jobs Portal...
echo.
echo Opening in your default browser...
echo Server will be available at: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.
start http://localhost:8000
python -m http.server 8000

