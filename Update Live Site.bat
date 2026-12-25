@echo off
title Fudizz - Update Live Site
cd /d "%~dp0"
echo.
echo  Step 1 of 3: Building the live website...
set STATIC_EXPORT=1
set BASE_PATH=/Fudizz-app
call npm run build
if errorlevel 1 (
  echo.
  echo  BUILD FAILED. Live site was NOT changed. Please tell the developer about the error above.
  pause
  exit /b 1
)
echo.
echo  Step 2 of 3: Preparing the live files in docs folder...
if exist docs rmdir /s /q docs
xcopy out docs /E /I /Y > nul
type nul > docs\.nojekyll
echo.
echo  Step 3 of 3: Saving to GitHub (your backup + live host)...
git add -A
git commit -m "Update live site"
git push
echo.
echo  DONE! Wait 1-2 minutes, then open:
echo  https://kishorejayshankar.github.io/Fudizz-app/
echo.
pause
