@echo off
title Next.js Dev Server

REM Go to project directory
cd /d "%~dp0"

REM Start Next.js dev server
start "Next.js" cmd /k npm run dev

REM Wait a few seconds for server to start
ping 127.0.0.1 -n 6 > nul

REM Open localhost
start "" "http://localhost:3000"
