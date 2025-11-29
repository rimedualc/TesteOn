# Frontend - Contador de Visitas

## Deploy no Vercel

1. Crie uma conta no [Vercel](https://vercel.com)
2. Instale a CLI do Vercel (opcional): `npm i -g vercel`
3. No diretório do frontend, execute: `vercel`
4. Ou conecte seu repositório Git no dashboard da Vercel
5. Configure a variável de ambiente:
   - `NEXT_PUBLIC_API_URL`: URL do seu backend no Render (ex: https://seu-backend.onrender.com)

## Executar Localmente

```bash
npm install
npm run dev
```

O frontend estará disponível em `http://localhost:3000`

## Configuração

Crie um arquivo `.env.local` com:
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Para produção, use a URL do seu backend no Render.

