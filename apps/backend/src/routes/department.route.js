const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const asyncHandler = require("../middlewares/async.middleware");
const errorHandler = require('../middlewares/error.middleware');

const departmentController = require("../controllers/department.controller");

router.get("/",authMiddleware ,asyncHandler(departmentController.getDepartments));



module.exports = router;