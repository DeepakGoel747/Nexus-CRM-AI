
@echo off
setlocal EnableExtensions
title NEXUS CRM LAUNCHER

set "ROOT=%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"
set "NODE_ENV=development"
set "PG_DATABASE_URL=postgres://postgres:postgres@localhost:5433/twenty_dev"

echo ========================================
echo         NEXUS CRM STARTUP
echo ========================================
echo.

echo [1/7] Checking Node.js...
node -v
if errorlevel 1 goto FAILED

echo.
echo [2/7] Checking Docker Desktop...
docker info >nul 2>&1
if errorlevel 1 (
    echo ERROR: Start Docker Desktop first.
    goto FAILED
)

echo.
echo [3/7] Checking existing services...

powershell -NoProfile -Command "if (Get-NetTCPConnection -State Listen -LocalPort 3000,3001 -ErrorAction SilentlyContinue) { exit 1 }"
if errorlevel 1 (
    echo ERROR: Backend or frontend port already in use.
    echo Close existing Nexus server windows first.
    goto FAILED
)

powershell -NoProfile -Command "if (Get-CimInstance Win32_Process -Filter 'Name = ''node.exe''' | Where-Object { $_.CommandLine -like '*dist/queue-worker/queue-worker.js*' }) { exit 1 }"
if errorlevel 1 (
    echo ERROR: An existing worker may already be running.
    goto FAILED
)

echo.
echo [4/7] Starting PostgreSQL and Redis...

docker start twenty-dev-db-1 twenty-dev-redis-1
if errorlevel 1 goto FAILED

echo Waiting for PostgreSQL...
call :WAIT_DB
if errorlevel 1 goto FAILED

echo PostgreSQL is ready.

echo Waiting for Redis...
call :WAIT_REDIS
if errorlevel 1 goto FAILED

echo Redis is healthy.

echo.
echo [5/7] Starting Nexus Backend...

start "NEXUS BACKEND" /D "%ROOT%packages\twenty-server" cmd /k "node --enable-source-maps dist/main"

call :WAIT_HTTP http://localhost:3000/healthz
if errorlevel 1 (
    echo ERROR: Backend did not become ready.
    echo Check the NEXUS BACKEND window.
    goto FAILED
)

echo Backend is ready.

echo.
echo [6/7] Starting Nexus Worker...

start "NEXUS WORKER" /D "%ROOT%packages\twenty-server" cmd /k "node --enable-source-maps dist/queue-worker/queue-worker.js"

echo Worker launched.

echo.
echo [7/7] Starting Nexus Frontend...

start "NEXUS FRONTEND" /D "%ROOT%packages\twenty-front" cmd /k "npx --no-install vite --port 3001 --strictPort"

call :WAIT_HTTP http://localhost:3001/
if errorlevel 1 (
    echo ERROR: Frontend did not become ready.
    echo Check the NEXUS FRONTEND window.
    goto FAILED
)

echo Frontend is ready.

echo.
echo ========================================
echo       NEXUS CRM IS READY
echo ========================================
echo.
echo Website:  http://localhost:3001/
echo Backend:  http://localhost:3000/
echo Database: localhost:5433
echo Redis:    localhost:6379
echo.
echo Worker launched. Check its window for errors.

start "" "http://localhost:3001/"

pause
exit /b 0

:WAIT_DB
for /L %%i in (1,1,30) do (
    docker exec twenty-dev-db-1 pg_isready -U postgres -d twenty_dev >nul 2>&1
    if not errorlevel 1 exit /b 0
    timeout /t 2 /nobreak >nul
)
echo ERROR: PostgreSQL readiness check failed.
exit /b 1

:WAIT_REDIS
for /L %%i in (1,1,30) do (
    powershell -NoProfile -Command "$status = docker inspect --format '{{.State.Health.Status}}' twenty-dev-redis-1 2>$null; if ($LASTEXITCODE -eq 0 -and $status -eq 'healthy') { exit 0 }; exit 1"
    if not errorlevel 1 exit /b 0
    timeout /t 2 /nobreak >nul
)
echo ERROR: Redis readiness check failed.
exit /b 1

:WAIT_HTTP
for /L %%i in (1,1,60) do (
    curl.exe -f -s --max-time 5 "%~1" >nul 2>&1
    if not errorlevel 1 exit /b 0
    timeout /t 3 /nobreak >nul
)
exit /b 1

:FAILED
echo.
echo ========================================
echo          STARTUP FAILED
echo ========================================
echo Check the error above and server windows.
pause
exit /b 1
