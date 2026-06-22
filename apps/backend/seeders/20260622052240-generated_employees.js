'use strict';

const generateRandomNumber = () => {
  return Math.floor(Math.random() * 5) + 1;
}
const generateRandomNumber2 = () => {
  return Math.floor(Math.random() * 4) + 1;
}

/** @type {import('sequelize-cli').Migration} */
module.exports = {



  async up (queryInterface, Sequelize) {
    const employees = [];

    

    for (let i = 1; i <= 50; i++) {
      employees.push({
        user_id: i,
        department_id: generateRandomNumber(),
        role_id: generateRandomNumber2() 
      });
    }

    await queryInterface.bulkInsert(
      'employees',
      employees,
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
