# 📦 GUIA: Colocar Projeto no GitHub

## 🎯 O que vamos fazer:

1. Inicializar repositório Git local
2. Fazer commit do código
3. Criar repositório no GitHub
4. Conectar e enviar o código

---

## 📝 PASSO 1: Preparar o Projeto Localmente

### 1.1 Verificar se o Git está instalado

Abra o PowerShell ou CMD e execute:
```bash
git --version
```

Se aparecer um erro, instale o Git: https://git-scm.com/download/win

### 1.2 Navegar até a pasta do projeto

```bash
cd C:\Users\Nego\Documents\TesteOn
```

---

## 🔧 PASSO 2: Inicializar Repositório Git

### 2.1 Inicializar Git

```bash
git init
```

### 2.2 Adicionar todos os arquivos

```bash
git add .
```

### 2.3 Fazer o primeiro commit

```bash
git commit -m "Primeiro commit: projeto TesteOn com backend e frontend"
```

---

## 🌐 PASSO 3: Criar Repositório no GitHub

### 3.1 Acessar GitHub

1. Acesse: **https://github.com**
2. Faça login na sua conta (ou crie uma se não tiver)

### 3.2 Criar Novo Repositório

1. Clique no **"+"** no canto superior direito
2. Selecione **"New repository"**

### 3.3 Configurar Repositório

**Repository name:**
```
TesteOn
```
(ou qualquer nome que preferir)

**Description (opcional):**
```
Projeto teste com frontend no Vercel e backend no Render
```

**Visibilidade:**
- ✅ **Public** (recomendado para teste - é gratuito)
- ⬜ Private (se preferir manter privado)

**NÃO marque nenhuma opção:**
- ⬜ ❌ Add a README file
- ⬜ ❌ Add .gitignore
- ⬜ ❌ Choose a license

(Deixe tudo desmarcado porque já temos os arquivos)

### 3.4 Criar Repositório

Clique em **"Create repository"**

---

## 🚀 PASSO 4: Conectar e Enviar Código

### 4.1 GitHub vai mostrar comandos

Depois de criar, o GitHub mostra uma página com comandos. 

**IMPORTANTE:** Você vai ver algo como:
```
git remote add origin https://github.com/SEU_USUARIO/TesteOn.git
git branch -M main
git push -u origin main
```

### 4.2 Executar os comandos

No PowerShell/CMD, na pasta do projeto, execute:

**Comando 1 - Adicionar remote:**
```bash
git remote add origin https://github.com/SEU_USUARIO/TesteOn.git
```
(Substitua SEU_USUARIO pelo seu usuário do GitHub)

**Comando 2 - Renomear branch:**
```bash
git branch -M main
```

**Comando 3 - Enviar código:**
```bash
git push -u origin main
```

### 4.3 Autenticação

Se pedir login:
- **Username:** Seu usuário do GitHub
- **Password:** Use um **Personal Access Token** (não a senha normal)

**Como criar Personal Access Token:**
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token (classic)
3. Dê um nome (ex: "TesteOn")
4. Marque: **repo** (todas as opções)
5. Generate token
6. **COPIE O TOKEN** (só aparece uma vez!)
7. Use esse token como senha

---

## ✅ PASSO 5: Verificar

1. Recarregue a página do repositório no GitHub
2. Você deve ver todos os arquivos do projeto lá!

---

## 🎯 PRÓXIMO PASSO

Depois que o código estiver no GitHub:
1. Volte ao Render
2. Agora você pode conectar o repositório
3. Continue com o deploy!

---

## 🆘 PROBLEMAS COMUNS

### Erro: "fatal: not a git repository"
- **Solução:** Execute `git init` primeiro

### Erro: "remote origin already exists"
- **Solução:** Execute `git remote remove origin` e depois `git remote add origin ...`

### Erro: "authentication failed"
- **Solução:** Use Personal Access Token, não a senha do GitHub

### Erro: "refusing to merge unrelated histories"
- **Solução:** Execute `git pull origin main --allow-unrelated-histories` primeiro

---

## 📋 RESUMO DOS COMANDOS

```bash
# 1. Ir para a pasta do projeto
cd C:\Users\Nego\Documents\TesteOn

# 2. Inicializar Git
git init

# 3. Adicionar arquivos
git add .

# 4. Fazer commit
git commit -m "Primeiro commit: projeto TesteOn"

# 5. Adicionar remote (substitua SEU_USUARIO)
git remote add origin https://github.com/SEU_USUARIO/TesteOn.git

# 6. Renomear branch
git branch -M main

# 7. Enviar código
git push -u origin main
```

---

**Pronto! Agora seu código está no GitHub! 🎉**

