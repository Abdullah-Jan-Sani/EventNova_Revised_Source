@echo off
cd /d "%~dp0"
call npm run test || goto fail
call npm run build || goto fail
echo Unit tests and build passed. Keep start.bat running in another window for API integration tests.
call npm run test:integration || goto fail
echo Integration suite passed.
pause
exit /b 0
:fail
echo Verification failed. Review the error above.
pause
exit /b 1
