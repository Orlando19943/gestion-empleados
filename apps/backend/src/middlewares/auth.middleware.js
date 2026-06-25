const jwt = require("jsonwebtoken");
const {errorResponse} = require("../../utils/response");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return errorResponse(res, "Invalid authorization header format", 400);
  }
  const token = authHeader.replace("Bearer ", "").trim();

  if (!token) {
    return errorResponse(res, "Access denied. No token provided.", 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = decoded.id;
    next();
  } catch (error) {
    return errorResponse(res, "Invalid token.",401);
  }

};

module.exports = authMiddleware;