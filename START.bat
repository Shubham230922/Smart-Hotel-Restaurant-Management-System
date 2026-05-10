@echo off
echo ========================================
echo   LuxeDine - Hotel & Restaurant System
echo ========================================
echo.
echo Starting Backend Server...
start cmd /k "cd /d "%~dp0backend" && npm run dev"
timeout /t 3 /nobreak > nul
echo Starting Frontend...
start cmd /k "cd /d "%~dp0frontend" && npm start"
echo.
echo Both servers starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo Admin: admin@hotel.com / admin123
echo.
pause
