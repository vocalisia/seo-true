@echo off
REM Auto-indexation script — vendredi soir
REM Run: 1) Indexing API force-index, 2) Sitemap submit, 3) IndexNow ping, 4) Status check

setlocal
set LOGDIR=C:\Users\cohen.000\autoseo\logs
if not exist "%LOGDIR%" mkdir "%LOGDIR%"
set TIMESTAMP=%date:~10,4%-%date:~4,2%-%date:~7,2%_%time:~0,2%-%time:~3,2%
set TIMESTAMP=%TIMESTAMP: =0%
set LOG=%LOGDIR%\auto-indexation_%TIMESTAMP%.log

echo === AUTO-INDEXATION %DATE% %TIME% === > "%LOG%"

echo. >> "%LOG%"
echo [1/3] Indexing API force-index + sitemap re-submit >> "%LOG%"
python C:\Users\cohen.000\autoseo\scripts\gsc-force-index.py >> "%LOG%" 2>&1

echo. >> "%LOG%"
echo [2/3] IndexNow ping (Bing/Yandex) >> "%LOG%"
node C:\Users\cohen.000\autoseo\scripts\indexnow-all-batches.mjs >> "%LOG%" 2>&1

echo. >> "%LOG%"
echo [3/3] GSC status check >> "%LOG%"
python C:\Users\cohen.000\autoseo\scripts\gsc-check-index.py >> "%LOG%" 2>&1

echo. >> "%LOG%"
echo === DONE %DATE% %TIME% === >> "%LOG%"

endlocal
