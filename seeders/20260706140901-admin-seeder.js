"use strict";

const bcrypt = require("bcrypt");

module.exports = {
  async up(queryInterface) {

    const password = await bcrypt.hash("Admin@123", 10);

    await queryInterface.bulkInsert("users", [

      {
        name: "Super Admin",
        roleId: 2,
        email: "admin@gmail.com",
        password,
        createdAt: new Date(),
        updatedAt: new Date()
      }

    ]);

  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("users", {
      email: "admin@gmail.com"
    });
  }
};