require("dotenv").config();

const express = require("express");
const sequelize = require("./config/database");

const app = express();

app.use(express.json());

async function startServer() {
  try {
    await sequelize.authenticate();

    console.log("Conexión a MySQL exitosa");

    app.listen(3000, () => {
      console.log("Servidor ejecutándose en puerto 3000");
    });
  } catch (error) {
    console.error("Error de conexión:", error);
  }
}

startServer();