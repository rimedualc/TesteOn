# Backend - Contador de Visitas

## Deploy no Render

1. Crie uma conta no [Render](https://render.com)
2. Crie um novo "Web Service"
3. Conecte seu repositório Git ou faça upload dos arquivos
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `PORT`: Deixe vazio (Render define automaticamente)
     - `FRONTEND_URL`: URL do seu frontend no Vercel (ex: https://seu-projeto.vercel.app)

5. Após o deploy, copie a URL do serviço (ex: https://seu-backend.onrender.com)

6. Use essa URL no arquivo `.env.local` do frontend como `NEXT_PUBLIC_API_URL`

## Executar Localmente

```bash
npm install
npm start
```

O servidor estará disponível em `http://localhost:3001`

