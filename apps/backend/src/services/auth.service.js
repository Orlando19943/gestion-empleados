const userService = require("./user.service");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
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
  const isPasswordValid = user ? await bcrypt.compare(password, user.password) : false;
  if (!user || !isPasswordValid) {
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

  return {newAccessToken: newAccessToken, userId: decoded.id};
};

const hashPassword = async (password) => {
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  return hashedPassword;
}


module.exports = {
  checkPassword,
  refreshAccessToken,
  hashPassword
};