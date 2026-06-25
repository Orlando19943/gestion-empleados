const express = require("express");
const cookieParser = require('cookie-parser');
require("dotenv").config();
const errorHandler = require('./middlewares/error.middleware');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const userRoutes = require("./routes/user.routes");
const employeeRoutes = require("./routes/employee.route");
const authRoutes = require("./routes/auth.route");

app.use("/api/employees", employeeRoutes);

app.use("/api/users", userRoutes);

app.use("/api/auth", authRoutes);

app.use(errorHandler);
module.exports = app;