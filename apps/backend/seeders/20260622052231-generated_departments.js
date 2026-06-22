'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    const departments = [
      'Recursos Humanos',
      'Tecnología',
      'Finanzas',
      'Marketing',
      'Ventas'
    ];
  
      const departmentData = departments.map((department) => ({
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
