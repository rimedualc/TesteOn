const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Contador em memória (em produção, use um banco de dados)
let contador = 0;

// Configurar CORS para permitir requisições do frontend
const allowedOrigins = process.env.FRONTEND_URL 
  ? process.env.FRONTEND_URL.split(',').map(url => url.trim())
  : ['http://localhost:3000', '*'];

app.use(cors({
  origin: function (origin, callback) {
    // Permite requisições sem origin (mobile apps, Postman, etc)
    if (!origin) return callback(null, true);
    
    // Em desenvolvimento, permite tudo
    if (allowedOrigins.includes('*')) return callback(null, true);
    
    // Em produção, verifica se a origin está permitida
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // Permite por enquanto, ajuste conforme necessário
    }
  },
  credentials: true
}));

app.use(express.json());

// Endpoint para obter e incrementar o contador
app.get('/api/contador', (req, res) => {
  contador++;
  res.json({ 
    contador: contador,
    mensagem: 'Contador incrementado com sucesso!'
  });
});

// Endpoint de health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', contador: contador });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📊 Endpoint: http://localhost:${PORT}/api/contador`);
});

