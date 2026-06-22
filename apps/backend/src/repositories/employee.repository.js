const {
  employees,
  users,
  departments,
  roles
} = require("../../models");


const findAllWithDetails = async () => {

  return await employees.findAll({
    attributes: [],

    include: [
      {
        model: users,
        attributes: [
          "name",
          "email"
        ]
      },
      {
        model: departments,
        attributes: [
          "name"
        ]
      },
      {
        model: roles,
        attributes: [
          "name"
        ]
      }
    ]
  });

};


module.exports = {
  findAllWithDetails
};