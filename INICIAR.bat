@echo off
title KANNGY Content Engine v10 - Full Stack
echo.
echo ============================================
echo   KANNGY Content Engine v10.1 - Full Stack
echo   Guamo, Tolima, Colombia
echo ============================================
echo.

if not exist "node_modules" (
    echo Instalando dependencias por primera vez...
    npm install
    echo.
)

if not exist "data" (
    echo Creando directorio de datos...
    mkdir data
    echo.
)

echo Iniciando backend en http://localhost:3001
start /B node server/index.js

echo Iniciando frontend en http://localhost:3000
echo Para detener: Ctrl+C
echo.
npm run dev
