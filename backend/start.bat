@echo off
setlocal enabledelayedexpansion

echo.
echo ========================================
echo    MetroSathi - Backend Startup
echo ========================================
echo.

REM Check if MongoDB is running
echo Checking MongoDB connection...
mongosh --eval "db.version()" >nul 2>&1
if !errorlevel! neq 0 (
    echo.
    echo [WARNING] MongoDB is not running!
    echo.
    echo To start MongoDB on Windows:
    echo 1. Press Windows+R and type 'services.msc'
    echo 2. Find 'MongoDB' and click 'Start'
    echo OR
    echo 3. Open Command Prompt as Administrator and run:
    echo    net start MongoDB
    echo.
    echo Waiting 5 seconds before continuing...
    timeout /t 5
) else (
    echo [OK] MongoDB is connected
)

echo.

REM Check if virtual environment exists
if not exist "venv" (
    echo Creating Python virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install/Update dependencies
echo Installing dependencies...
pip install -r requirements.txt -q

REM Clear Python cache
if exist "__pycache__" (
    rmdir /s /q "__pycache__" 2>nul
)

echo.
echo ====================================
echo Starting Flask Backend Server
echo ====================================
echo.
echo ✓ Backend: http://localhost:5000
echo ✓ Health Check: http://localhost:5000/api/health
echo.
echo MongoDB target: mongodb://localhost:27017/metrosathi
echo.
echo Press Ctrl+C to stop
echo.

python app.py

if !errorlevel! neq 0 (
    echo.
    echo [ERROR] Backend failed to start
    echo Check error messages above
    pause
)
    echo Please edit .env with your configuration:
    echo   - MongoDB URI
    echo   - Email credentials
    echo   - JWT secret key
    echo.
)

REM Start the server
echo.
echo Starting Flask server on http://localhost:5000...
echo Press Ctrl+C to stop the server
echo.

python app.py

pause
