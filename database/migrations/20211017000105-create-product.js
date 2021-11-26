'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('product', {
      barcode: {
        type: Sequelize.TEXT,
        allowNull: false,
        primaryKey: true
      },
      id: {
        autoIncrement: true,
        type: Sequelize.BIGINT,
        allowNull: false
      },
      name: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      main_photo: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      second_photo: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      third_photo: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      created_at: {
        allowNull: true,
        type: Sequelize.DATE
      },
      updated_at: {
        allowNull: true,
        type: Sequelize.DATE
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('product');
  }
};
