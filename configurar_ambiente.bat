@echo off
echo ========================================
echo Configurando arquivos de ambiente
echo ========================================
echo.

REM Criar .env do backend
if not exist "backend\.env" (
    echo Criando backend\.env...
    (
        echo PORT=3001
        echo FRONTEND_URL=http://localhost:3000
    ) > backend\.env
    echo [OK] backend\.env criado!
) else (
    echo [INFO] backend\.env ja existe, pulando...
)

echo.

REM Criar .env.local do frontend
if not exist "frontend\.env.local" (
    echo Criando frontend\.env.local...
    (
        echo NEXT_PUBLIC_API_URL=http://localhost:3001
    ) > frontend\.env.local
    echo [OK] frontend\.env.local criado!
) else (
    echo [INFO] frontend\.env.local ja existe, pulando...
)

echo.
echo ========================================
echo Configuracao concluida!
echo ========================================
echo.
echo Arquivos criados:
echo   - backend\.env
echo   - frontend\.env.local
echo.
echo Agora voce pode executar: TesteOn.bat
echo.
pause

