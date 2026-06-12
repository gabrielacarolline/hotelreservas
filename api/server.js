require('dotenv').config();
const express = require("express");
const cors = require("cors");

const quartoRotas = require("./src/routes/quarto.routes");
const reservaRotas = require("./src/routes/reserva.routes");

const app = express();
app.use(express.json());
app.use(cors());

app.use("/quartos", quartoRotas);
app.use("/reservas", reservaRotas);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor online na porta 3000");
}); 