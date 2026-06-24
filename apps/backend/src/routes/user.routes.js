const express = require("express");
const router = express.Router();
const middleware = require("../middleware/auth.middleware");

const userController = require("../controllers/user.controller");

router.get("/", userController.getAllUsers);
router.get("/:email", middleware, userController.getUserByEmail);


module.exports = router;