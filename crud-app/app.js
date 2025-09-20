// stagezone-backend/app.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

// --- CORREÇÃO AQUI ---
// O caminho foi corrigido de '../routes/userRoutes' para './routes/userRoutes'
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = 3001;

mongoose.connect('mongodb://localhost/stagezone', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('>>> CONEXÃO COM O MONGODB BEM-SUCEDIDA <<<'))
  .catch(err => console.error('!!! ERRO AO CONECTAR AO MONGODB:', err));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', userRoutes);

app.listen(PORT, () => {
  console.log(`>>> SERVIDOR STAGEZONE A CORRER NA PORTA ${PORT} <<<`);
});