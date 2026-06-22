const employeeService = require("../services/employee.service");


const getEmployees = async (req,res)=>{

  try {

    const employees = await employeeService.getEmployees();

    res.json({
      success:true,
      data: employees
    });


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