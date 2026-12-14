@echo off
cd /d "%~dp0"
if not exist server\.env (echo Run setup.bat first. & pause & exit /b 1)
docker compose up -d --wait --wait-timeout 180 || (echo MongoDB startup failed. & pause & exit /b 1)
echo Open http://localhost:5173 in your browser.
call npm run dev
pause
