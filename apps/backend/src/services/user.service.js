const userRepository = require("../repositories/user.repository");

const getAllUsers = async (offset, limit) => {
  const users = await userRepository.findAll(offset, limit);

  return users;
};

const getUserById = async (userId) => {
  const user = await userRepository.findById(userId);

  return user;
}

const getUserByEmail = async (email) => {
  const user = await userRepository.findByEmail(email);
  return user;
};


module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
};