const departmentRepository = require("../repositories/department.repository");

const getDepartments = async (offset, limit) => {
  const departments = await departmentRepository.findAll(offset, limit);

  return departments;
};



module.exports = {
  getDepartments,
};