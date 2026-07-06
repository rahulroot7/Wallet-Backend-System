"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.createTable("kyc_audits", {

      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },

      kycRequestId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "kyc_requests",
          key: "id"
        },
        onDelete: "CASCADE"
      },

      action: {
        type: Sequelize.STRING,
        allowNull: false
      },

      performedBy: {
        type: Sequelize.INTEGER,
        allowNull: false
      },

      remarks: {
        type: Sequelize.TEXT
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },

      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }

    });

  },

  async down(queryInterface) {
    await queryInterface.dropTable("kyc_audits");
  }
};