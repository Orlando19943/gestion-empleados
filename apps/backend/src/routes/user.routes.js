const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const asyncHandler = require("../middlewares/async.middleware");
const errorHandler = require('../middlewares/error.middleware');

const userController = require("../controllers/user.controller");

router.get("/", userController.getAllUsers);

router.get("/:email",authMiddleware ,asyncHandler(userController.getUserByEmail));



module.exports = router;