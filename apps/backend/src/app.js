require("dotenv").config();
const express = require("express");
const app = express();
const cookieParser = require('cookie-parser');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const userRoutes = require("./routes/user.routes");
const employeeRoutes = require("./routes/employee.route");
const authRoutes = require("./routes/auth.route");

app.use("/api/employees", employeeRoutes);

app.use("/api/users", userRoutes);

app.use("/api/auth", authRoutes);

module.exports = app;