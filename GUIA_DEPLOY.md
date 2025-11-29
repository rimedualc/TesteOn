# 🚀 GUIA COMPLETO DE DEPLOY - Vercel + Render

## 📋 Checklist Antes de Começar

- [x] Projeto testado localmente e funcionando
- [ ] Conta criada no Render.com
- [ ] Conta criada no Vercel.com
- [ ] Repositório Git criado (GitHub, GitLab, etc)
- [ ] Código commitado e enviado para o repositório

---

## 🌐 PARTE 1: DEPLOY DO BACKEND NO RENDER

### Passo 1: Criar Conta no Render

1. Acesse: **https://render.com**
2. Clique em **"Get Started for Free"**
3. Faça login com **GitHub** (recomendado) ou email
4. Confirme seu email se necessário

### Passo 2: Conectar Repositório

1. No dashboard do Render, clique em **"New +"** no canto superior direito
2. Selecione **"Web Service"**
3. Se você já tem um repositório Git:
   - Clique em **"Connect account"** (GitHub/GitLab/Bitbucket)
   - Autorize o Render a acessar seus repositórios
   - Selecione o repositório do projeto
   - Selecione a branch (geralmente `main` ou `master`)
4. Se não tem repositório ainda:
   - Crie um no GitHub primeiro
   - Faça upload do código
   - Depois conecte aqui

### Passo 3: Configurar o Serviço

Preencha os campos:

**Nome do Serviço:**
```
testeon-backend
```
(ou qualquer nome que preferir)

**Região:**
```
Oregon (US West)
```
(ou a mais próxima de você)

**Branch:**
```
main
```
(ou a branch que você está usando)

**Root Directory:**
```
backend
```
⚠️ **MUITO IMPORTANTE:** Deixe como `backend` (não deixe vazio!)

**Runtime:**
```
Node
```

**Build Command:**
```
npm install
```

**Start Command:**
```
npm start
```

### Passo 4: Configurar Variáveis de Ambiente

Na seção **"Environment Variables"**, adicione:

**Variável 1:**
- **Key:** `PORT`
- **Value:** (deixe vazio - Render define automaticamente)

**Variável 2:**
- **Key:** `FRONTEND_URL`
- **Value:** `https://seu-projeto.vercel.app`
  ⚠️ **Por enquanto deixe um placeholder, você vai atualizar depois!**

### Passo 5: Plano e Deploy

1. Selecione o plano **"Free"** (para teste)
2. Clique em **"Create Web Service"**
3. Aguarde o build (pode levar 2-5 minutos)
4. Você verá os logs em tempo real

### Passo 6: Verificar Deploy

Quando o deploy terminar:

1. Você verá uma mensagem: **"Your service is live"**
2. Copie a URL do serviço (ex: `https://testeon-backend.onrender.com`)
3. Teste no navegador: `https://seu-backend.onrender.com/api/contador`
4. Deve retornar: `{"contador":1,"mensagem":"Contador incrementado com sucesso!"}`

✅ **Backend no ar!** Anote essa URL, você vai precisar dela!

---

## 🎨 PARTE 2: DEPLOY DO FRONTEND NO VERCEL

### Passo 1: Criar Conta no Vercel

1. Acesse: **https://vercel.com**
2. Clique em **"Sign Up"**
3. Faça login com **GitHub** (recomendado)
4. Autorize o Vercel a acessar seus repositórios

### Passo 2: Importar Projeto

1. No dashboard, clique em **"Add New..."** → **"Project"**
2. Selecione o repositório do seu projeto
3. Clique em **"Import"**

### Passo 3: Configurar o Projeto

**Framework Preset:**
```
Next.js
```
(Deve detectar automaticamente)

**Root Directory:**
```
frontend
```
⚠️ **MUITO IMPORTANTE:** Mude de `/` para `frontend`!

**Build Command:**
```
npm run build
```
(Deve aparecer automaticamente)

**Output Directory:**
```
.next
```
(Deve aparecer automaticamente)

**Install Command:**
```
npm install
```
(Deve aparecer automaticamente)

### Passo 4: Configurar Variáveis de Ambiente

Na seção **"Environment Variables"**, adicione:

**Variável:**
- **Key:** `NEXT_PUBLIC_API_URL`
- **Value:** Cole aqui a URL do seu backend no Render
  Exemplo: `https://testeon-backend.onrender.com`
- **Environments:** Marque todas (Production, Preview, Development)

### Passo 5: Fazer Deploy

1. Clique em **"Deploy"**
2. Aguarde o build (é rápido, geralmente 1-2 minutos)
3. Você verá os logs em tempo real

### Passo 6: Verificar Deploy

Quando terminar:

1. Você verá: **"Congratulations! Your project has been deployed"**
2. Copie a URL do projeto (ex: `https://testeon.vercel.app`)
3. Acesse no navegador
4. ⚠️ **Pode dar erro de CORS ainda** - isso é normal! Continue para o próximo passo.

✅ **Frontend no ar!** Anote essa URL!

---

## 🔗 PARTE 3: CONECTAR TUDO

### Passo 1: Atualizar Backend com URL do Frontend

1. Volte ao **Render**
2. Vá no seu Web Service
3. Clique na aba **"Environment"**
4. Encontre a variável `FRONTEND_URL`
5. Clique em **"Edit"** ou **"Update"**
6. Cole a URL do Vercel (ex: `https://testeon.vercel.app`)
7. Clique em **"Save Changes"**
8. O Render vai reiniciar o serviço automaticamente (aguarde 1-2 minutos)

### Passo 2: Testar Tudo Funcionando

1. Acesse a URL do Vercel no navegador
2. O contador deve aparecer e funcionar!
3. Cada vez que atualizar a página, o contador aumenta
4. Teste o botão "Atualizar Contador"

✅ **TUDO FUNCIONANDO!** 🎉

---

## 🐛 SOLUÇÃO DE PROBLEMAS

### Erro: "Cannot GET /"
- **Causa:** Root Directory errado no Render
- **Solução:** Verifique se está como `backend` (não vazio)

### Erro: "Module not found"
- **Causa:** Dependências não instaladas
- **Solução:** Verifique se o Build Command está como `npm install`

### Erro de CORS no navegador
- **Causa:** `FRONTEND_URL` não configurado corretamente
- **Solução:** 
  1. Verifique se a URL do Vercel está correta no Render
  2. Certifique-se de que inclui `https://` (não `http://`)
  3. Aguarde o reinício do serviço no Render

### Frontend não conecta ao backend
- **Causa:** `NEXT_PUBLIC_API_URL` não configurado
- **Solução:**
  1. Verifique se a variável está configurada no Vercel
  2. Certifique-se de que o nome está correto: `NEXT_PUBLIC_API_URL`
  3. Faça um novo deploy no Vercel após adicionar a variável

### Render mostra "Build failed"
- **Causa:** Erro no código ou configuração
- **Solução:**
  1. Veja os logs de build no Render
  2. Verifique se o `package.json` está correto
  3. Verifique se o `server.js` está na pasta `backend`

### Vercel mostra "Build failed"
- **Causa:** Erro no código ou configuração
- **Solução:**
  1. Veja os logs de build no Vercel
  2. Verifique se o Root Directory está como `frontend`
  3. Verifique se o `package.json` está correto

### Backend funciona mas contador não incrementa
- **Causa:** Normal! O contador reseta quando o Render reinicia (plano free)
- **Solução:** Isso é esperado no plano gratuito. Para persistir, use um banco de dados.

---

## 📝 RESUMO DAS URLS

Anote aqui suas URLs:

**Backend (Render):**
```
https://_____________________.onrender.com
```

**Frontend (Vercel):**
```
https://_____________________.vercel.app
```

---

## ✅ CHECKLIST FINAL

- [ ] Backend deployado no Render
- [ ] Backend testado e funcionando (acessar /api/contador)
- [ ] Frontend deployado no Vercel
- [ ] Variável `NEXT_PUBLIC_API_URL` configurada no Vercel
- [ ] Variável `FRONTEND_URL` configurada no Render
- [ ] Tudo funcionando em produção!
- [ ] Contador incrementando corretamente

---

## 🎯 PRÓXIMOS PASSOS (Opcional)

Depois que tudo estiver funcionando:

1. **Adicionar banco de dados** (MongoDB, PostgreSQL) para persistir o contador
2. **Configurar domínio personalizado** no Vercel e Render
3. **Adicionar mais funcionalidades** ao projeto
4. **Configurar CI/CD** para deploy automático

---

## 💡 DICAS IMPORTANTES

- ⚠️ No plano **Free do Render**, o serviço "dorme" após 15 minutos de inatividade
- ⚠️ A primeira requisição após dormir pode demorar ~30 segundos
- ⚠️ O contador reseta quando o Render reinicia (use banco de dados para persistir)
- ✅ O **Vercel** não tem essas limitações no plano free
- ✅ Sempre teste localmente antes de fazer deploy
- ✅ Use variáveis de ambiente, nunca hardcode URLs

---

**Boa sorte com o deploy! 🚀**

