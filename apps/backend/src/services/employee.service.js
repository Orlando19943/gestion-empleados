const employeeRepository = require("../repositories/employee.repository");


const getEmployees = async () => {

  return await employeeRepository.findAllWithDetails();

};


module.exports = {
  getEmployees
};