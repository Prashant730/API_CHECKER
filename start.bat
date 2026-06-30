@echo off
echo ========================================
echo   API Checker Tool - Quick Start
echo ========================================
echo.

echo [1/4] Installing Backend Dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo Error installing backend dependencies!
    pause
    exit /b 1
)

echo.
echo [2/4] Installing Frontend Dependencies...
cd ..\frontend
call npm install
if errorlevel 1 (
    echo Error installing frontend dependencies!
    pause
    exit /b 1
)

echo.
echo [3/4] Starting Backend Server on port 3001...
cd ..\backend
start "API Checker Backend (Port 3001)" cmd /k "npm start"

timeout /t 5 /nobreak >nul

echo.
echo [4/4] Starting Frontend Server on port 3000...
cd ..\frontend
start "API Checker Frontend (Port 3000)" cmd /k "npm run dev"

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Backend running on: http://localhost:3001
echo Frontend running on: http://localhost:3000
echo.
echo Please wait a few seconds for servers to start...
echo Then open: http://localhost:3000
echo.
echo Press any key to exit this window...
pause >nul
