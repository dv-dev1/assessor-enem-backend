const express = require('express');
const router = express.Router();
const TopicoEnem = require('../models/topico.js');
const { gerarPlano } = require('../controllers/planoController');

// A rota base será /api, então aqui definimos o restante: /gerar-plano
router.post('/gerar-plano', gerarPlano);

module.exports = router;
