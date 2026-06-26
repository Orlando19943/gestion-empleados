const { departments } = require("../../models");

const findAll = async (offset, limit) => {
  result = await departments.findAll({ offset, limit });
  return result;
};



module.exports = {
  findAll,
};