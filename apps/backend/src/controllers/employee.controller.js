const employeeService = require("../services/employee.service");


const getEmployees = async (req,res)=>{
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const filters = req.query || {};
  console.log("Filters received:", filters);
  const offset = (page - 1) * limit;
  try {
    const employees = await employeeService.getEmployees(offset, limit, filters);
    const employeesData = employees.rows.map(employee => ({
      id: employee.dataValues.id,
      userName: employee.dataValues.userName,
      email: employee.dataValues.userEmail,
      department: employee.dataValues.departmentName,
      phoneNumber: "+502 12345678",
    }));
    const response = {
      success: true,
      page,
      limit,
      total: employees.count,
      data: employeesData
    };
    res.json(response);


  } catch(error){

    res.status(500).json({
      success:false,
      message:error.message
    });

  }

};


module.exports = {
  getEmployees
};