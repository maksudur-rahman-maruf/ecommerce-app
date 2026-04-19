@echo off
echo Starting ShopZone eCommerce App...
echo.

start "ShopZone Backend" cmd /k "cd server && npm run dev"
timeout /t 3 /nobreak >nul
start "ShopZone Frontend" cmd /k "cd client && npm run dev"

echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause
