@echo off
rem Sestavi instalator exe. Hotovy soubor bude ve slozce vystup.
cd /d "%~dp0"
if exist web rmdir /s /q web
mkdir web
copy ..\index.html web\ >nul
copy ..\styl.css web\ >nul
copy ..\rpg.css web\ >nul
for %%d in (js vendor assets) do xcopy ..\%%d web\%%d\ /e /i /q >nul
call npm install
if errorlevel 1 goto chyba
call npx electron-builder --publish never --win nsis --x64
if errorlevel 1 goto chyba
echo Hotovo, instalator je ve slozce vystup
if not defined CI pause
exit /b 0
:chyba
echo Sestaveni se nepovedlo
if not defined CI pause
exit /b 1
