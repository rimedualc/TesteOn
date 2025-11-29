@echo off
echo ========================================
echo Iniciando projeto TesteOn
echo ========================================
echo.

REM Verificar se as dependencias foram instaladas
if not exist "backend\node_modules" (
    echo ERRO: Dependencias do backend nao encontradas!
    echo Execute install_dependencies.bat primeiro.
    pause
    exit /b 1
)

if not exist "frontend\node_modules" (
    echo ERRO: Dependencias do frontend nao encontradas!
    echo Execute install_dependencies.bat primeiro.
    pause
    exit /b 1
)

echo Iniciando BACKEND na porta 3001...
start "Backend - TesteOn" cmd /k "cd backend && npm start"

timeout /t 3 /nobreak >nul

echo Iniciando FRONTEND na porta 3000...
start "Frontend - TesteOn" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo Projeto iniciado com sucesso!
echo.
echo Backend: http://localhost:3001
echo Frontend: http://localhost:3000
echo ========================================
echo.
echo Pressione qualquer tecla para fechar esta janela...
echo (Os servidores continuarao rodando nas outras janelas)
pause >nul

