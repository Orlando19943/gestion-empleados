'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    const roles = [
      'Admin',
      'Jefe',
      'Empleado',
      'Usuario nuevo'
    ];
  
      const roleData = roles.map((role) => ({
        name: role,
      }));
  
      await queryInterface.bulkInsert(
        'roles',
        roleData,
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
