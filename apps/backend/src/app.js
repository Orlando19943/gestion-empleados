require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

const userRoutes = require("./routes/user.routes");
const employeeRoutes = require("./routes/employee.route");

app.use("/api/employees", employeeRoutes);

app.use("/api/users", userRoutes);

module.exports = app;