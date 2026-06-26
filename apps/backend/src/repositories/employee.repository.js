const {
  employees,
  users,
  departments,
  roles
} = require("../../models");

const { Sequelize } = require("sequelize");


const findAllWithDetails = async (offset, limit, filter) => {
  const departmentWhere = {};
  console.log("Department filter:", filter.department_id);
  if (filter.department_id) {
    departmentWhere.id_department = filter.department_id;
  }
  console.log("Department where clause:", departmentWhere);
  return await employees.findAndCountAll({
    attributes: [
      [Sequelize.col("employees.id_employee"), "id"],
      [Sequelize.col("user.name"), "userName"],
      [Sequelize.col("user.email"), "userEmail"],
      [Sequelize.col("department.name"), "departmentName"],
      [Sequelize.col("role.name"), "roleName"]
    ],
    offset: offset,
    limit: limit,
    include: [
      {
        model: users,
        attributes: [
        ]
      },
      {
        model: departments,
        attributes: [
        ],
        where: departmentWhere
      },
      {
        model: roles,
        attributes: [
        ]
      }
    ]
  });

};


module.exports = {
  findAllWithDetails
};