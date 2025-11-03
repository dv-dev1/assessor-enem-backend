const TopicoEnem = require('../models/topico.js');
const { gerarPlanoIA} = require('../services/iaService');

const gerarPlano = async (req, res) => {
        const { tarefas, tempo } = req.body;
    console.log("Recebi as tarefas", tarefas);
    console.log("Recebi o tempo", tempo);

const topicosDoBanco = await TopicoEnem.find();

console.log("Topicos encontrados no banco: ", topicosDoBanco)

   try {
       const planoGerado = await gerarPlanoIA(tarefas, tempo, topicosDoBanco);

       res.status(200).json({

           sucesso: true,
           plano: planoGerado

       });




   } catch (error) {

    console.error("Erro ao gerar plano : ", error.message);
    res.status(500).json({

        sucesso: false,
        erro: "Falha na geracao do plano de estudos."

    })
   }
};

module.exports = {
    gerarPlano,
};
