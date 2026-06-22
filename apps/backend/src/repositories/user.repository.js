const { users } = require("../../models");

const findAll = async () => {
  result = await users.findAll();
  return result;
};



module.exports = {
  findAll,
};