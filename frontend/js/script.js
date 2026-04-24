const express = require('express');
const cors = require('cors');

const app = express();

// PORTA DINÂMICA (melhor prática)
const PORT = process.env.PORT || 3000;

// MIDDLEWARES
app.use(cors());
app.use(express.json());

// ROTA PRINCIPAL (teste)
app.get('/', (req, res) => {
    res.json({ mensagem: "API funcionando 🚀" });
});

// ROTAS (com proteção contra erro)
try {
    app.use('/clientes', require('./routes/clientes'));
    app.use('/servicos', require('./routes/servicos'));
    app.use('/agendamentos', require('./routes/agendamentos'));
    app.use('/financeiro', require('./routes/financeiro'));
} catch (error) {
    console.error("Erro ao carregar rotas:", error.message);
}

// TRATAMENTO DE ERRO GLOBAL
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ erro: "Erro interno do servidor" });
});

// SERVIDOR
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:3000`);
});