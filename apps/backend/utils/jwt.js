const jwt = require("jsonwebtoken");

function generateAccessToken(user) {
  return jwt.sign(
    {
      id: user.dataValues.id_user,
      email: user.dataValues.email
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      /* expiresIn:
        process.env.ACCESS_TOKEN_EXPIRES */
        expiresIn: "1m" // 15 minutos
    }
  );
}

function generateRefreshToken(user) {
  return jwt.sign(
    {
      id: user.dataValues.id_user
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn:
        process.env.REFRESH_TOKEN_EXPIRES
    }
  );
}

module.exports = {
  generateAccessToken,
  generateRefreshToken
};