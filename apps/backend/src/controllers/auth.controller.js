const authService = require("../services/auth.service");
const response = require("../../utils/response");

const tokensTable = {
  accessTokens: new Set(),
  refreshTokens: new Set(),
};

const login = async (req, res) => {
  const { email, password } = req.body;
  
  const users = await authService.checkPassword(email, password);
  
  res.cookie("refreshToken", users.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      //maxAge: 7 * 24 * 60 * 60 * 1000, 
    });

  const data ={
    id: users.user.id,
    user: users.user.email,
    token: users.accessToken
  }

  return response.successResponse(res, data, "Login successful", 200);
  
};

const logout = async (req, res) => {
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
    });

    return res.status(200).json({
        success: true,
        message: "Logout successful"
    });
}
  


const refreshToken = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({
      success: false,
      message: "No refresh token provided",
    });
  }

  const respond = await authService.refreshAccessToken(refreshToken);

  return response.successResponse(res, { accessToken: respond.newAccessToken, userId: respond.userId }, "Access token refreshed successfully", 200);
}

module.exports = {
  login,
  logout,
  refreshToken
};