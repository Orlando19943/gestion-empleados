const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const asyncHandler = require("../middlewares/async.middleware");
const errorHandler = require('../middlewares/error.middleware');

const authContoller = require("../controllers/auth.controller");

router.post("/login", asyncHandler(authContoller.login));
router.post("/logout", asyncHandler(authContoller.logout));
router.post("/refresh", asyncHandler(authContoller.refreshToken));

//router.use(errorHandler)

module.exports = router;