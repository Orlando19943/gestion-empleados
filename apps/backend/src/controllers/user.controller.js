const userService = require("../services/user.service");
const response = require("../../utils/response");

const getAllUsers = async (req, res) => {
  const users = await userService.getAllUsers();
  if (!users || users.length === 0) {
    const error = new Error("No users found");
    error.statusCode = 404;
    throw error;
  }
  return response.successResponse(res, users, "Users retrieved successfully", 200);
};


const getUserByEmail = async (req, res) => {

  const { email } = req.params;
  const user = await userService.getUserByEmail(email);

  if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error
      
    }

  return response.successResponse(res, user, "User found", 200);
  
  /* try {
    const { email } = req.params;
    const user = await userService.getUserByEmail(email);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  } */
};

module.exports = {
  getAllUsers,
  getUserByEmail,
};