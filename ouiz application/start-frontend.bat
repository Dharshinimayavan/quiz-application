@echo off
title Online Quiz - Frontend (React + Vite)
color 0B

echo ============================================
echo   Online Quiz Application - FRONTEND
echo   React app on http://localhost:5173
echo ============================================
echo.

:: ---- Check Node.js ----
where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js 18+ from https://nodejs.org
    echo After installing, close this window and run it again.
    pause
    exit /b 1
)

for /f "tokens=*" %%v in ('node -v') do echo [OK] Node.js %%v found.
for /f "tokens=*" %%v in ('npm -v') do echo [OK] npm %%v found.

echo.
cd /d "%~dp0online-quiz-frontend"

:: Install dependencies if node_modules doesn't exist
if not exist "node_modules\" (
    echo [INFO] Installing npm dependencies (first time only)...
    npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
    echo [OK] Dependencies installed.
)

echo.
echo [INFO] Starting React frontend at http://localhost:5173 ...
echo [INFO] Press Ctrl+C to stop.
echo.

npm run dev

pause
