const express = require("express");
const app = express();
const path = require("path");

app.use(express.urlencoded({ extended: true }));

const agendamentoRoutes = require("./routes/agendamento");

app.use("/", agendamentoRoutes);

app.listen(3000, () => {
  console.log("Rodando em http://localhost:3000");
});