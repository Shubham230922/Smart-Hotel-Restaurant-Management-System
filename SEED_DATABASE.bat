@echo off
echo ========================================
echo   Seeding Database with Sample Data
echo ========================================
echo.
echo Make sure MongoDB is running!
echo.
cd /d "%~dp0backend"
node seed.js
pause
