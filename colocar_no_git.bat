@echo off
echo ========================================
echo Colocando projeto no Git
echo ========================================
echo.
echo Este script vai:
echo 1. Inicializar o repositorio Git
echo 2. Adicionar todos os arquivos
echo 3. Fazer o primeiro commit
echo.
echo IMPORTANTE: Depois voce precisa:
echo 1. Criar repositorio no GitHub
echo 2. Executar os comandos que o GitHub mostrar
echo.
pause

echo.
echo [1/3] Inicializando repositorio Git...
git init
if errorlevel 1 (
    echo ERRO: Git nao esta instalado!
    echo Instale em: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo.
echo [2/3] Adicionando arquivos...
git add .
if errorlevel 1 (
    echo ERRO ao adicionar arquivos!
    pause
    exit /b 1
)

echo.
echo [3/3] Fazendo commit...
git commit -m "Primeiro commit: projeto TesteOn com backend e frontend"
if errorlevel 1 (
    echo ERRO ao fazer commit!
    pause
    exit /b 1
)

echo.
echo ========================================
echo Repositorio Git inicializado!
echo ========================================
echo.
echo PROXIMOS PASSOS:
echo.
echo 1. Acesse: https://github.com
echo 2. Crie um novo repositorio (nome: TesteOn)
echo 3. NAO marque nenhuma opcao (README, .gitignore, license)
echo 4. Copie os comandos que o GitHub mostrar
echo 5. Execute no terminal:
echo    git remote add origin https://github.com/SEU_USUARIO/TesteOn.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo Veja o arquivo GUIA_GIT.md para instrucoes detalhadas!
echo.
pause

