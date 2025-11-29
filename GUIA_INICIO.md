# 🎯 GUIA PASSO A PASSO - Por Onde Começar

## 📍 ORDEM RECOMENDADA:

### ✅ FASE 1: TESTAR LOCALMENTE (FAÇA ISSO PRIMEIRO!)
Antes de fazer deploy, você precisa garantir que tudo funciona na sua máquina.

### ✅ FASE 2: DEPLOY DO BACKEND (Render)
Depois que funcionar localmente, faça o deploy do backend primeiro.

### ✅ FASE 3: DEPLOY DO FRONTEND (Vercel)
Por último, faça o deploy do frontend conectando com o backend já no ar.

---

## 🚀 FASE 1: TESTAR LOCALMENTE

### Passo 1: Verificar se as dependências estão instaladas

As dependências já parecem estar instaladas (há `node_modules` nas pastas).
Se precisar reinstalar, execute:
```
install_dependencies.bat
```

### Passo 2: Criar arquivos de configuração (.env)

**2.1 - Backend:**
Crie o arquivo `backend/.env` com este conteúdo:
```
PORT=3001
FRONTEND_URL=http://localhost:3000
```

**2.2 - Frontend:**
Crie o arquivo `frontend/.env.local` com este conteúdo:
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Passo 3: Testar o Backend

Abra um terminal e execute:
```bash
cd backend
npm start
```

Você deve ver:
```
🚀 Servidor rodando na porta 3001
📊 Endpoint: http://localhost:3001/api/contador
```

Teste no navegador: http://localhost:3001/api/contador
Deve retornar: `{"contador":1,"mensagem":"Contador incrementado com sucesso!"}`

### Passo 4: Testar o Frontend

Abra OUTRO terminal e execute:
```bash
cd frontend
npm run dev
```

Você deve ver:
```
- ready started server on 0.0.0.0:3000
```

Acesse no navegador: http://localhost:3000

Você deve ver a página do contador funcionando!

### Passo 5: Testar tudo junto

Ou simplesmente execute:
```
TesteOn.bat
```

Isso abre ambos os servidores automaticamente.

---

## 🌐 FASE 2: DEPLOY DO BACKEND NO RENDER

### Passo 1: Preparar o código

1. Certifique-se de que o `backend/server.js` está correto
2. Certifique-se de que o `backend/package.json` tem o script `"start": "node server.js"`

### Passo 2: Criar conta no Render

1. Acesse: https://render.com
2. Clique em "Get Started for Free"
3. Faça login com GitHub (recomendado) ou email

### Passo 3: Criar Web Service

1. No dashboard, clique em **"New +"** → **"Web Service"**
2. Conecte seu repositório Git (ou faça upload manual)
3. Selecione o repositório e a branch

### Passo 4: Configurar o Serviço

**Nome:** `testeon-backend` (ou o nome que preferir)

**Configurações:**
- **Root Directory:** `backend` (IMPORTANTE!)
- **Environment:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`

**Environment Variables:**
- `PORT`: (deixe vazio - Render define automaticamente)
- `FRONTEND_URL`: `https://seu-frontend.vercel.app` (você vai atualizar depois)

### Passo 5: Fazer Deploy

1. Clique em **"Create Web Service"**
2. Aguarde o build e deploy (pode levar alguns minutos)
3. Quando terminar, copie a URL (ex: `https://testeon-backend.onrender.com`)

### Passo 6: Testar o Backend no Render

Acesse: `https://seu-backend.onrender.com/api/contador`

Deve funcionar igual ao local!

---

## 🎨 FASE 3: DEPLOY DO FRONTEND NO VERCEL

### Passo 1: Preparar o código

1. Certifique-se de que o `frontend/` está correto
2. O arquivo `frontend/app/page.tsx` já está configurado para usar `NEXT_PUBLIC_API_URL`

### Passo 2: Criar conta no Vercel

1. Acesse: https://vercel.com
2. Clique em "Sign Up"
3. Faça login com GitHub (recomendado)

### Passo 3: Importar Projeto

1. No dashboard, clique em **"Add New..."** → **"Project"**
2. Conecte seu repositório Git
3. Selecione o repositório

### Passo 4: Configurar o Projeto

**Framework Preset:** Next.js (deve detectar automaticamente)

**Root Directory:** `frontend` (IMPORTANTE!)

**Environment Variables:**
- `NEXT_PUBLIC_API_URL`: Cole aqui a URL do seu backend no Render
  Exemplo: `https://testeon-backend.onrender.com`

### Passo 5: Fazer Deploy

1. Clique em **"Deploy"**
2. Aguarde o build (é rápido!)
3. Quando terminar, copie a URL (ex: `https://testeon.vercel.app`)

### Passo 6: Atualizar Backend com URL do Frontend

1. Volte ao Render
2. Vá nas configurações do seu Web Service
3. Edite a variável `FRONTEND_URL` para a URL do Vercel
4. Salve (isso vai reiniciar o serviço)

### Passo 7: Testar tudo funcionando!

1. Acesse a URL do Vercel
2. O contador deve funcionar!
3. Cada vez que atualizar a página, o contador aumenta

---

## ✅ CHECKLIST FINAL

- [ ] Backend funciona localmente
- [ ] Frontend funciona localmente
- [ ] Backend deployado no Render
- [ ] Frontend deployado no Vercel
- [ ] Variáveis de ambiente configuradas
- [ ] Tudo funcionando em produção!

---

## 🆘 PROBLEMAS COMUNS

### Backend não inicia localmente
- Verifique se a porta 3001 está livre
- Verifique se o Node.js está instalado: `node --version`

### Frontend não conecta ao backend
- Verifique se o backend está rodando
- Verifique o arquivo `.env.local` do frontend
- Verifique se a URL está correta

### CORS Error no navegador
- Verifique se `FRONTEND_URL` no backend está correto
- No local, pode deixar como `http://localhost:3000`

### Render não faz deploy
- Verifique se o Root Directory está como `backend`
- Verifique se o Start Command está como `npm start`
- Veja os logs de build no Render

### Vercel não faz deploy
- Verifique se o Root Directory está como `frontend`
- Verifique se a variável `NEXT_PUBLIC_API_URL` está configurada
- Veja os logs de build no Vercel

---

## 📞 PRÓXIMOS PASSOS

Depois que tudo estiver funcionando:
- Adicione um banco de dados (ex: MongoDB, PostgreSQL)
- Melhore a interface
- Adicione mais funcionalidades
- Configure domínio personalizado

