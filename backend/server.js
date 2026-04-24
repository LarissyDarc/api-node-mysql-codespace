const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const SECRET = "florea_secret";

/* BANCO SIMPLES (JSON) */
let users = [
  {
    usuario: "admin",
    senha: bcrypt.hashSync("1234", 10)
  }
];

/* LOGIN */
app.post("/login", async (req, res) => {
  const { usuario, senha } = req.body;

  const user = users.find(u => u.usuario === usuario);

  if (!user) {
    return res.status(401).json({ erro: "Usuário não encontrado" });
  }

  const senhaValida = await bcrypt.compare(senha, user.senha);

  if (!senhaValida) {
    return res.status(401).json({ erro: "Senha inválida" });
  }

  const token = jwt.sign({ usuario }, SECRET, { expiresIn: "1h" });

  res.json({ token });
});

/* PROTEÇÃO */
app.get("/dashboard", (req, res) => {
  const auth = req.headers.authorization;

  if (!auth) {
    return res.status(401).json({ erro: "Token não enviado" });
  }

  const token = auth.split(" ")[1];

  try {
    jwt.verify(token, SECRET);
    res.json({ mensagem: "Acesso permitido" });
  } catch {
    res.status(401).json({ erro: "Token inválido" });
  }
});

/* START */
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});