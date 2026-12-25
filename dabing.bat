@echo off
rem Namluvi hru ceskymi hlasy Edge TTS (Antonin, Vlasta). Potrebuje internet a Python 3.
chcp 65001 >nul
cd /d "%~dp0"
set PY=py -3
where py >nul 2>nul || set PY=python
set P=%LOCALAPPDATA%\zahrada-dabing
if not exist "%P%\Scripts\python.exe" %PY% -m venv "%P%"
if errorlevel 1 (echo Chybi Python 3, stahni ho z python.org & pause & exit /b 1)
"%P%\Scripts\python.exe" -m pip install -q --upgrade edge-tts
"%P%\Scripts\python.exe" nastroje\dabing.py
pause
