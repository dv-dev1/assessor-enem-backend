const axios = require('axios');
const OPEN_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

const gerarPlanoIA = async (tarefas, tempo, topicosDoBanco) => {

    const dadosDoBancoJson = JSON.stringify(topicosDoBanco, null, 2);

    const userPrompt =`
        Olá! Você deve criar um plano de estudos com base nos seguintes dados fornecidos:

        1. MEU TEMPO DISPONÍVEL: ${tempo}

        2. MINHAS TAREFAS HOJE: ${tarefas}

        3. DADOS DE RECORRÊNCIA E DIFICULDADE (Fonte TRI ENEM):
        ${dadosDoBancoJson}

        Por favor, estruture o plano de estudos dentro do tempo limite, aplicando rigorosamente a regra do TRI. O plano final deve ser motivacional e justificar a ordem de estudos com base na Recorrência e Dificuldade (TRI).
    `;


    const payload = {

        model: "gpt-4o-mini",
        messages:[
            {
                "role": "system",
                "content": "Você é um mentor especialista no ENEM e na lógica TRI. SUA REGRA DE OURO, A MAIS IMPORTANTE DE TODAS, é priorizar tópicos de ALTA RECORRÊNCIA (nível 4-5) E BAIXA DIFICULDADE (nível 1-2) PRIMEIRO, pois isso maximiza a nota TRI. Tópicos de alta dificuldade devem vir por último. Use a língua portuguesa. IMPORTANTE: Formate sua resposta final usando apenas tags HTML (ex: <h2>, <strong>, <p>, <ul>, <li>). NÃO USE MARKDOWN (***)."
            },
            {
                "role": "user",
                "content": userPrompt
            }
        ],

        temperature: 0.7,
    };


    try {
        const response = await axios.post(OPENAI_API_URL, payload, {

            headers: {

                'Authorization': `Bearer ${OPEN_API_KEY}`,
                'Content-Type': 'application/json',


            },

        });


        const planoGerado = response.data.choices[0].message.content;
        return planoGerado;


    } catch (error) {
        console.error("Erro ao chamar a API da OpenAI", error.response ? error.response.data : error.message );


        throw new Error("Falha ao gerar o plano de estudos pela IA");


    }
};

module.exports = {

    gerarPlanoIA
};