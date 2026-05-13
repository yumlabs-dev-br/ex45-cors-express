const express = require('express');
const cors = require('cors');
const app = express();

// Origins permitidas
const ALLOWED_ORIGINS = [
  'http://localhost:3000',
  'https://meusite.com',
];

// TODO: Configure CORS usando o pacote cors com a lista de origens permitidas.
// Origens não listadas devem ser bloqueadas.
// OPTIONS /api/dados (preflight) deve retornar 204 com headers CORS corretos.

app.get('/api/dados', (req, res) => res.json({ dados: 'ok' }));

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
