const express = require("express");
const router = express.Router();
const path = require("path");

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/index.html"));
});

router.post("/agendamento", (req, res) => {
  const dados = req.body;
  let erros = [];

  for (let campo in dados) {
    if (!dados[campo] && campo !== "observacao") {
      erros.push(`O campo ${campo} é obrigatório`);
    }
  }

  const agora = new Date();
  const dataConsulta = new Date(dados.dataHora);

  if (!dados.dataHora || dataConsulta <= agora) {
    erros.push("A data deve ser futura");
  }

  if (erros.length > 0) {
    return res.sendFile(path.join(__dirname, "../views/erros.html"));
  }

  res.sendFile(path.join(__dirname, "../views/agendamento.html"));
});

module.exports = router;