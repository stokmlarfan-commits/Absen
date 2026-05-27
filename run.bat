@echo off
REM Install dependencies using npm.cmd (bypasses PowerShell execution policy)
echo Installing dependencies...
npm.cmd install

REM Start the upload server in a new terminal window
echo Starting upload server on port 3000...
start "Absen Upload Server" cmd /k "cd /d c:\test absen && npm.cmd start"

REM Wait a moment for server to start
timeout /t 2 /nobreak

REM Start the HTTP server for frontend in a new terminal window
echo Starting frontend server on port 8000...
start "Absen Frontend Server" cmd /k "cd /d c:\test absen && python -m http.server 8000"

REM Wait and show message
timeout /t 2 /nobreak
echo.
echo ============================================
echo Absen app is running!
echo ============================================
echo Upload Server: http://localhost:3000
echo Frontend: http://localhost:8000/absen.html
echo ============================================
echo.
pause
