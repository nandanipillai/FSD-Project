@echo off
title EduManage - School Management System
color 0A

echo.
echo  ============================================
echo    EduManage - School Management System
echo  ============================================
echo.

:: Start MongoDB
echo  [1/3] Starting MongoDB...
set MONGOD="C:\Users\rahul\AppData\Local\mongodb\mongodb-win32-x86_64-windows-7.0.14\bin\mongod.exe"
set DATADIR="C:\Users\rahul\AppData\Local\mongodb\data\db"
start "" /B %MONGOD% --dbpath %DATADIR% --port 27017 --bind_ip 127.0.0.1
timeout /t 3 /nobreak >nul
echo  [1/3] MongoDB started on port 27017 ✓

:: Start Backend
echo  [2/3] Starting Backend Server...
cd /d "C:\Users\rahul\Desktop\FSD-Project\server"
start "Backend - EduManage" cmd /k "node server.js"
timeout /t 3 /nobreak >nul
echo  [2/3] Backend running on http://localhost:5000 ✓

:: Start Frontend
echo  [3/3] Starting Frontend...
cd /d "C:\Users\rahul\Desktop\FSD-Project\client"
start "Frontend - EduManage" cmd /k "npx vite --port 5173"
timeout /t 4 /nobreak >nul
echo  [3/3] Frontend running on http://localhost:5173 ✓

echo.
echo  ============================================
echo    App is ready! Opening in browser...
echo  ============================================
echo.
echo  Admin Login:   admin@school.com / password123
echo  Student Login: student@school.com / password123
echo.
timeout /t 2 /nobreak >nul
start "" "http://localhost:5173"

echo  Press any key to exit this window...
pause >nul
