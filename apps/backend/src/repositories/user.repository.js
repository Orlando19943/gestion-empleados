const { users } = require("../../models");

const findAll = async (offset, limit) => {
  result = await users.findAll({ offset, limit });
  return result;
};

const findById = async (userId) => {
  const user = await users.findByPk(userId);
  return user;
};


const findByEmail = async (email) => {
  const user = await users.findOne({ where: { email } });
  return user;
};

module.exports = {
  findAll,
  findById,
  findByEmail,
};