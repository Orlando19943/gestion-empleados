'use strict';

const { departments } = require("../models");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    const departmentsCount = await departments.count();

    if (departmentsCount > 0) {
      return;
    }

    const departmentsTypes = [
      'Recursos Humanos',
      'Tecnología',
      'Finanzas',
      'Marketing',
      'Ventas'
    ];
  
      const departmentData = departmentsTypes.map((department) => ({
        name: department,
      }));
  
      await queryInterface.bulkInsert(
        'departments',
        departmentData,
        {
          ignoreDuplicates: true
        }
      );
    },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
        usersWithRoles,
        {
          ignoreDuplicates: true
        }
      );
    },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
