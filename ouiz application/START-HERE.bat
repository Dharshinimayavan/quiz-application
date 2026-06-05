@echo off
title Online Quiz - Launcher
color 0F

echo.
echo  ██████╗ ██╗   ██╗██╗███████╗ █████╗ ██████╗ ██████╗
echo  ██╔═══██╗██║   ██║██║╚══███╔╝██╔══██╗██╔══██╗██╔══██╗
echo  ██║   ██║██║   ██║██║  ███╔╝ ███████║██████╔╝██████╔╝
echo  ██║▄▄ ██║██║   ██║██║ ███╔╝  ██╔══██║██╔═══╝ ██╔═══╝
echo  ╚██████╔╝╚██████╔╝██║███████╗██║  ██║██║     ██║
echo   ╚══▀▀═╝  ╚═════╝ ╚═╝╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝
echo.
echo  Online Quiz Application Launcher
echo  ===================================
echo.
echo  [1] Setup Database (run FIRST, one time only)
echo  [2] Start Backend  (Spring Boot - port 8080)
echo  [3] Start Frontend (React - port 5173)
echo  [4] Open App in Browser
echo  [5] Exit
echo.
set /p choice=Enter choice (1-5): 

if "%choice%"=="1" call setup-database.bat
if "%choice%"=="2" start "Backend" call start-backend.bat
if "%choice%"=="3" start "Frontend" call start-frontend.bat
if "%choice%"=="4" start "" "http://localhost:5173"
if "%choice%"=="5" exit

goto :eof
