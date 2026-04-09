const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
    db.query("SELECT * FROM clientes", (err, result) => {
        res.json(result);
    });
});

router.post('/', (req, res) => {
    const { nome, telefone, email } = req.body;

    db.query(
        "INSERT INTO clientes (nome, telefone, email) VALUES (?,?,?)",
        [nome, telefone, email],
        () => {
            res.json({ mensagem: "Cliente cadastrado" });
        }
    );
});

router.delete('/:id', (req, res) => {
    db.query(
        "DELETE FROM clientes WHERE id = ?",
        [req.params.id],
        () => {
            res.json({ mensagem: "Cliente removido" });
        }
    );
});

module.exports = router;