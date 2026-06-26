const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const asyncHandler = require("../middlewares/async.middleware");
const errorHandler = require('../middlewares/error.middleware');

const employeeController = require("../controllers/employee.controller");

router.get(
  "/",
  authMiddleware,
  asyncHandler(employeeController.getEmployees)
);

module.exports = router;