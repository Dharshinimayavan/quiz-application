@echo off
title Online Quiz - Database Setup
color 0E

echo ============================================
echo   Online Quiz Application - DATABASE SETUP
echo ============================================
echo.
echo This will create the database and load sample data.
echo.

:: ---- Check MySQL ----
where mysql >nul 2>&1
if errorlevel 1 (
    echo [ERROR] mysql client not found in PATH.
    echo.
    echo Common MySQL locations:
    echo   C:\Program Files\MySQL\MySQL Server 8.0\bin
    echo   C:\xampp\mysql\bin
    echo   C:\wamp64\bin\mysql\mysql8.0\bin
    echo.
    echo Please add MySQL bin folder to your PATH, then run this again.
    echo.
    echo --- OR ---
    echo.
    echo You can create the database manually:
    echo   1. Open MySQL Workbench or HeidiSQL
    echo   2. Run: CREATE DATABASE online_quiz_db;
    echo   3. Run the file: online-quiz-backend\src\main\resources\data.sql
    echo.
    pause
    exit /b 1
)

echo [OK] MySQL found.
echo.
set /p MYSQL_USER=Enter MySQL username (default: root): 
if "%MYSQL_USER%"=="" set MYSQL_USER=root

echo.
echo Creating database 'online_quiz_db'...
mysql -u %MYSQL_USER% -p -e "CREATE DATABASE IF NOT EXISTS online_quiz_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
if errorlevel 1 (
    echo [ERROR] Failed to create database. Check your username/password.
    pause
    exit /b 1
)
echo [OK] Database created.

echo.
echo Loading sample data...
mysql -u %MYSQL_USER% -p online_quiz_db < "online-quiz-backend\src\main\resources\data.sql"
if errorlevel 1 (
    echo [WARN] Sample data load failed. Tables may not exist yet.
    echo Run this script AFTER starting the backend at least once.
) else (
    echo [OK] Sample data loaded successfully!
)

echo.
echo ============================================
echo  Database setup complete!
echo  Default logins:
echo    Admin: admin@gmail.com / admin123
echo    User:  user@gmail.com  / user123
echo ============================================
pause
