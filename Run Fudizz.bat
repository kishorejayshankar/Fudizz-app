@echo off
title Fudizz - Development Server
cd /d "%~dp0"
echo.
echo  Starting Fudizz...
echo  Open your browser at:  http://localhost:3000
echo  Keep this window open. Press Ctrl+C to stop.
echo.
call npm run dev
pause
