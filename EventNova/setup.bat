@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || goto fail
where npm >nul 2>nul || goto fail
where docker >nul 2>nul || goto fail
docker info >nul 2>nul || goto fail
node server\configure.js || goto fail
call npm install || goto fail
docker compose up -d --wait --wait-timeout 180 || goto fail
call npm run seed || goto fail
call npm run test || goto fail
call npm run build || goto fail
echo Installation, seed, unit tests and build finished.
echo Run start.bat to open EventNova.
pause
exit /b 0
:fail
echo Setup failed. Check the error above, Node.js 22, internet, and running Docker Desktop.
pause
exit /b 1
