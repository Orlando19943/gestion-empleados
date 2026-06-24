'use strict';

const { roles } = require("../models");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    const rolesCount = await roles.count();
    console.log('Roles count:', rolesCount);
    if (rolesCount > 0) {
      return;
    }

    const rolesTypes = [
      'Admin',
      'Jefe',
      'Empleado',
      'Usuario nuevo'
    ];
  
      const roleData = rolesTypes.map((role) => ({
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
