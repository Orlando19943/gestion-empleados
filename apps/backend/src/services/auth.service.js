const userService = require("./user.service");
const jwt = require("jsonwebtoken");

const checkPassword = async (email, password) => {
  const user = await userService.getUserByEmail(email);
  if (!user) {
    throw new Error("User not found");
  }
  if (user.password !== password) {
    throw new Error("Invalid password");
  }

  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });
  return { user, token };
};

module.exports = {
  checkPassword
};