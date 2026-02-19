@echo off
setlocal enabledelayedexpansion

echo.
echo ========================================
echo    MetroSathi - Frontend Startup
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    echo This may take a few minutes...
    echo.
    call npm install
    if !errorlevel! neq 0 (
        echo.
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
)

REM Clear old caches
if exist ".vite" (
    echo Clearing old cache files...
    rmdir /s /q ".vite" 2>nul
)

echo.
echo ====================================
echo Starting development server...
echo ====================================
echo.
echo ✓ Frontend: http://localhost:5173
echo ✓ Backend: http://localhost:5000 (must be running)
echo.
echo Press Ctrl+C to stop
echo.

npm run dev

if !errorlevel! neq 0 (
    echo.
    echo [ERROR] Frontend failed to start
    echo Check the error messages above
    pause
)

