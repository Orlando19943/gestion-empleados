const userRepository = require("../repositories/user.repository");

const getAllUsers = async () => {
  const users = await userRepository.findAll();

  return users;
};

module.exports = {
  getAllUsers,
};