const express = require('express');
const bodyParser = require('body-parser');
const app = express();

// Configura o Express para entender dados em formato JSON
app.use(bodyParser.json());

// Funções de cálculo
const operacoes = {
    soma: (a, b) => a + b,
    subtracao: (a, b) => a - b,
    multiplicacao: (a, b) => a * b,
    divisao: (a, b) => b !== 0 ? a / b : "Erro: Divisão por zero"
};

// Rota de Soma
app.post('/soma', (req, res) => {
    const { a, b } = req.body;
    const resultado = operacoes.soma(Number(a), Number(b));
    res.send(`Resultado da Soma: ${resultado}`);
});

// Rota de Subtração
app.post('/subtracao', (req, res) => {
    const { a, b } = req.body;
    const resultado = operacoes.subtracao(Number(a), Number(b));
    res.send(`Resultado da Subtração: ${resultado}`);
});

// Rota de Multiplicação
app.post('/multiplicacao', (req, res) => {
    const { a, b } = req.body;
    const resultado = operacoes.multiplicacao(Number(a), Number(b));
    res.send(`Resultado da Multiplicação: ${resultado}`);
});

// Rota de Divisão
app.post('/divisao', (req, res) => {
    const { a, b } = req.body;
    const resultado = operacoes.divisao(Number(a), Number(b));
    res.send(`Resultado da Divisão: ${resultado}`);
});

// Iniciando o servidor
const port = 3001;
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});