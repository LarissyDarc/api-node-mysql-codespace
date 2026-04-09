const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

app.use('/clientes', require('./routes/clientes'));
app.use('/servicos', require('./routes/servicos'));
app.use('/agendamentos', require('./routes/agendamentos'));
app.use('/financeiro', require('./routes/financeiro'));

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});