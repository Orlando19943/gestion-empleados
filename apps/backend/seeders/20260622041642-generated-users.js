'use strict';

const bcrypt = require('bcrypt');
const usersNames  = require('../utils/names.js');
const { users } = require("../models");


module.exports = {
  async up(queryInterface, Sequelize) {

    const usersCount = await users.count();

    if (usersCount > 0) {
      return;
    }

    const usersWithHash = await Promise.all(
      usersNames.names.map(async (name) => ({
        name: name,
        password: await bcrypt.hash(`${name}123`, 10),
        email: `${name}@example.com`,
      }))
    );

    await queryInterface.bulkInsert(
      'users',
      usersWithHash,
      {
        ignoreDuplicates: true
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  }
};