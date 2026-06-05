@echo off
title Online Quiz - Backend (Spring Boot)
color 0A

echo ============================================
echo   Online Quiz Application - BACKEND
echo   Spring Boot on http://localhost:8080
echo ============================================
echo.

:: ---- Check Java ----
java -version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Java not found. Please install Java 17+ from:
    echo         https://adoptium.net/temurin/releases/
    echo         (Choose Windows x64 JDK installer)
    pause
    exit /b 1
)
for /f "tokens=3" %%v in ('java -version 2^>^&1 ^| findstr /i "version"') do echo [OK] Java %%v found.

echo.
echo [INFO] Using Maven Wrapper (downloads Maven automatically if needed)
echo [INFO] First run downloads Maven + all dependencies (~3-5 min).
echo [INFO] Subsequent runs start in ~10 seconds.
echo.

cd /d "%~dp0online-quiz-backend"

:: Use Maven Wrapper (no global Maven needed)
call mvnw.cmd spring-boot:run

if errorlevel 1 (
    echo.
    echo [ERROR] Backend failed to start. Common fixes:
    echo   1. Check MySQL is running on port 3306
    echo   2. Update username/password in:
    echo      online-quiz-backend\src\main\resources\application.properties
    echo   3. Make sure Java 17+ is installed (you have Java 24 - OK)
)

pause
