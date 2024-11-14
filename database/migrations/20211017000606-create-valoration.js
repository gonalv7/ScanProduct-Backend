'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('valoration', {
      id: {
        autoIncrement: true,
        type: Sequelize.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      excess_fat: {
        type: Sequelize.BOOLEAN,
        allowNull: false
      },
      excess_saturated_fat: {
        type: Sequelize.BOOLEAN,
        allowNull: false
      },
      excess_sodium: {
        type: Sequelize.BOOLEAN,
        allowNull: false
      },
      excess_sugar: {
        type: Sequelize.BOOLEAN,
        allowNull: false
      },
      on_display: {
        type: Sequelize.BOOLEAN,
        allowNull: false
      },
      on_sale: {
        type: Sequelize.BOOLEAN,
        allowNull: false
      },
      comments: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      product_barcode: {
        type: Sequelize.TEXT,
        allowNull: false,
        references: {
          model: 'product',
          key: 'barcode'
        }
      },
      establishment_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        references: {
          model: 'establishment',
          key: 'id'
        }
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
    await queryInterface.dropTable('valoration');
  }
};
