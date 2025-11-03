require('dotenv').config();
const express = require("express");
const cors = require('cors');
const connectDB = require('./config/db');
const planoRoutes = require('./routes/planoRoutes');

// Conexão com o banco de dados
connectDB();

const app = express();
const port = process.env.PORT || 3001;

// Middleware para parsear JSON
app.use(express.json());
app.use(cors());

// Rotas da API
app.use('/api', planoRoutes);

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
