@echo off
echo ========================================
echo Version Check
echo ========================================
echo.

echo Node Version:
node --version
echo.

echo NPM Version:
npm --version
echo.

echo Angular CLI Version:
cd frontend
call ng version
echo.

echo ========================================
echo.
echo Required versions:
echo - Node: 18.x or higher
echo - NPM: 9.x or higher  
echo - Angular: 17.x
echo.
echo If your versions don't match, please update.
echo.
pause
