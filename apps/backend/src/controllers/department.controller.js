const departmentServices = require("../services/department.service");
const response = require("../../utils/response");

const getDepartments = async (req, res) => {
  
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;
  
  const departments = await departmentServices.getDepartments(offset, limit);
  if (!departments || departments.length === 0) {
    const error = new Error("No departments found");
    error.statusCode = 404;
    throw error;
  }
  return response.successResponse(res, departments, "Departments retrieved successfully", 200);
};

module.exports = {
    getDepartments,
};