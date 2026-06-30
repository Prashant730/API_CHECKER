@echo off
echo ========================================
echo   API Checker - Setup Test
echo ========================================
echo.

echo [Test 1] Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js not found! Please install Node.js
    pause
    exit /b 1
) else (
    echo ✅ Node.js is installed
)

echo.
echo [Test 2] Checking backend files...
if exist "backend\package.json" (
    echo ✅ Backend package.json found
) else (
    echo ❌ Backend package.json not found!
    pause
    exit /b 1
)

echo.
echo [Test 3] Checking frontend files...
if exist "frontend\package.json" (
    echo ✅ Frontend package.json found
) else (
    echo ❌ Frontend package.json not found!
    pause
    exit /b 1
)

echo.
echo [Test 4] Checking backend .env file...
if exist "backend\.env" (
    echo ✅ Backend .env file exists
) else (
    echo ⚠️  Backend .env file missing - creating...
    copy "backend\.env.example" "backend\.env"
    echo ✅ .env file created
)

echo.
echo [Test 5] Checking if ports are free...
netstat -ano | findstr ":3001" >nul 2>&1
if errorlevel 1 (
    echo ✅ Port 3001 is free
) else (
    echo ⚠️  Port 3001 is in use - you may need to close the existing app
)

netstat -ano | findstr ":3000" >nul 2>&1
if errorlevel 1 (
    echo ✅ Port 3000 is free
) else (
    echo ⚠️  Port 3000 is in use - you may need to close the existing app
)

echo.
echo ========================================
echo   Setup Check Complete!
echo ========================================
echo.
echo Ready to start? Run: start.bat
echo.
pause
