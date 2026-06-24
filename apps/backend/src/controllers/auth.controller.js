const authService = require("../services/auth.service");

const login = async (req, res) => {
  try {
    const {email, password} = req.body;
    const users = await authService.checkPassword(email, password);

    res.cookie("token", users.token, {
      httpOnly: true,
      //secure: process.env.NODE_ENV === "production",
      //sameSite: "strict",
    });

    res.status(200).json({
      success: true,
      data: {
        message: "Login successful",
        data: users,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  login,
};