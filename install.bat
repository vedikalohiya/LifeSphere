@echo off
echo ================================
echo LifeSphere - Quick Start Script
echo ================================
echo.

echo Checking if Node.js is installed...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js found

echo.
echo Checking if Python is installed...
where python >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Python is not installed!
    echo Please install Python from https://www.python.org/
    pause
    exit /b 1
)
echo ✓ Python found

echo.
echo Installing frontend dependencies...
echo This may take a few minutes...
npm install
if %errorlevel% neq 0 (
    echo WARNING: npm install had some issues, but may have succeeded
    echo Check the output above for details
)
echo ✓ Frontend dependencies check complete

echo.
echo Installing backend dependencies...
echo This may take several minutes for ML packages...
cd backend
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo WARNING: pip install had some issues, but may have succeeded
    echo Check the output above for details
)
cd ..
echo ✓ Backend dependencies check complete

echo.
echo ================================
echo Installation Complete!
echo ================================
echo.
echo To start the application:
echo.
echo 1. Start Backend (Terminal 1):
echo    cd backend
echo    python main.py
echo.
echo 2. Start Frontend (Terminal 2):
echo    npm run dev
echo.
echo Then open: http://localhost:3000
echo.
echo Note: Make sure MongoDB is running!
echo.
pause
