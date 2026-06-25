const userService = require("./user.service");
const jwt = require("jsonwebtoken");
const { generateAccessToken, generateRefreshToken } = require("../../utils/jwt");

const tokens = {
  accessToken: null,
  refreshToken: null,
};

let accessToken = null;

const setAccessToken = (token) => {
  accessToken = token;
};

const getAccessToken = () => {
  return accessToken;
};

const checkPassword = async (email, password) => {
  const user = await userService.getUserByEmail(email);
  if (!user || user.password !== password) {
    const error = new Error("User or password is incorrect");
    error.statusCode = 404;
    throw error;
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  setAccessToken(accessToken);
  tokens.accessToken = accessToken;
  tokens.refreshToken = refreshToken;
  
  return { user: { id: user.id_user, email: user.email }, accessToken: accessToken, refreshToken: refreshToken };
};

const refreshAccessToken = async (refreshToken) => {

  const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
  
  if (!decoded || !decoded.id) {
    const error = new Error("Invalid refresh token");
    error.statusCode = 401;
    throw error;
  }

  const user = await userService.getUserById(decoded.id);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }
  const newAccessToken = generateAccessToken(user);
  setAccessToken(newAccessToken);

  return newAccessToken;
};


module.exports = {
  checkPassword,
  refreshAccessToken
};