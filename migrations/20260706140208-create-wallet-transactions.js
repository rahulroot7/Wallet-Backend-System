"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.createTable("wallet_transactions", {

      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },

      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id"
        },
        onDelete: "CASCADE"
      },

      type: {
        type: Sequelize.ENUM(
          "CREDIT",
          "DEBIT"
        ),
        allowNull: false
      },

      amount: {
        type: Sequelize.DECIMAL(15,2),
        allowNull: false
      },

      description: {
        type: Sequelize.STRING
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
    await queryInterface.dropTable("wallet_transactions");
  }
};