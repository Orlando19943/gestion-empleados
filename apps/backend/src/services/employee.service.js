const employeeRepository = require("../repositories/employee.repository");


const getEmployees = async (offset, limit, filter) => {

  return await employeeRepository.findAllWithDetails(offset, limit, filter);

};


module.exports = {
  getEmployees
};