const mongoose = require('mongoose');
const topicoEnemSchema = new mongoose.Schema({

    materia:String,
    topico:String,
    recorrencia:Number,
    dificuldade:Number,


});

const TopicoEnem = mongoose.model('TopicoEnem', topicoEnemSchema);
module.exports = TopicoEnem;