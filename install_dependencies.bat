@echo off
echo ========================================
echo Instalando dependencias do projeto
echo ========================================
echo.

echo [1/2] Instalando dependencias do BACKEND...
cd backend
call npm install
if errorlevel 1 (
    echo ERRO ao instalar dependencias do backend!
    pause
    exit /b 1
)
cd ..

echo.
echo [2/2] Instalando dependencias do FRONTEND...
cd frontend
call npm install
if errorlevel 1 (
    echo ERRO ao instalar dependencias do frontend!
    pause
    exit /b 1
)
cd ..

echo.
echo ========================================
echo Todas as dependencias foram instaladas!
echo ========================================
pause

