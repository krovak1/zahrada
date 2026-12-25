@echo off
rem Spusti lokalni server a otevre prohlidku v prohlizeci. Ukonceni: zavri toto okno.
title Dum na louce
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
if errorlevel 1 pause
