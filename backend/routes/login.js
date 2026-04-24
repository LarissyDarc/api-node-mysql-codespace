const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
  const { usuario, senha } = req.body;

  db.query(
    "SELECT * FROM usuarios WHERE usuario=? AND senha=?",
    [usuario, senha],
    (err, result) => {
      if (result.length > 0) {
        res.json({ success: true });
      } else {
        res.json({ success: false });
      }
    }
  );
});

module.exports = router;