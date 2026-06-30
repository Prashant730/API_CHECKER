@echo off
echo ========================================
echo   Starting Backend Only
echo ========================================
echo.

cd backend

echo Installing dependencies...
call npm install

echo.
echo Starting backend server on port 3001...
echo.
echo You should see:
echo   "🚀 API Checker Backend running on port 3001"
echo.
echo If you see that message, backend is working!
echo.
echo To test: Open http://localhost:3001/health in browser
echo Should show: {"status":"OK","timestamp":"..."}
echo.
echo ========================================
echo.

npm start

pause
