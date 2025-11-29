# 🚀 TesteOn - Projeto Teste Vercel + Render

Projeto simples de teste com **frontend no Vercel** e **backend no Render**.

## 📋 O que é?

Um contador de visitas simples que demonstra a comunicação entre:
- **Frontend**: Next.js (deploy no Vercel)
- **Backend**: Node.js/Express (deploy no Render)

## 🏗️ Estrutura do Projeto

```
TesteOn/
├── backend/          # API Node.js/Express
├── frontend/         # Aplicação Next.js
├── Docs/             # Documentação do projeto
├── install_dependencies.bat  # Instala dependências
└── TesteOn.bat       # Inicia o projeto
```

## ⚡ Início Rápido (3 Passos)

1. **Configurar ambiente:**
   ```bash
   configurar_ambiente.bat
   ```

2. **Instalar dependências (se necessário):**
   ```bash
   install_dependencies.bat
   ```

3. **Iniciar projeto:**
   ```bash
   TesteOn.bat
   ```

Acesse: **http://localhost:3000** 🎉

> 📖 **Para guia completo:** Veja `GUIA_INICIO.md` ou `INICIO_RAPIDO.txt`

## 🚀 Como Usar Localmente (Detalhado)

### 1. Instalar Dependências

Execute o script:
```bash
install_dependencies.bat
```

Ou manualmente:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configurar Variáveis de Ambiente

**Opção A - Automático:**
```bash
configurar_ambiente.bat
```

**Opção B - Manual:**

**Backend** (`backend/.env`):
```
PORT=3001
FRONTEND_URL=http://localhost:3000
```

**Frontend** (`frontend/.env.local`):
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 3. Iniciar o Projeto

Execute:
```bash
TesteOn.bat
```

Ou manualmente:
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Acesse: **http://localhost:3000**

## 🌐 Deploy

### Backend no Render

1. Acesse [Render.com](https://render.com) e crie uma conta
2. Crie um novo **Web Service**
3. Conecte seu repositório Git ou faça upload
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `FRONTEND_URL`: URL do seu frontend no Vercel
5. Copie a URL do serviço (ex: `https://seu-backend.onrender.com`)

### Frontend no Vercel

1. Acesse [Vercel.com](https://vercel.com) e crie uma conta
2. Conecte seu repositório Git
3. Configure:
   - **Framework Preset**: Next.js
   - **Environment Variables**:
     - `NEXT_PUBLIC_API_URL`: URL do seu backend no Render
4. Faça o deploy!

## 📝 Endpoints da API

- `GET /api/contador` - Retorna e incrementa o contador
- `GET /health` - Health check do servidor

## 🛠️ Tecnologias

- **Backend**: Node.js, Express, CORS
- **Frontend**: Next.js 14, React, TypeScript

## 📄 Licença

Este é um projeto de teste/estudo.

