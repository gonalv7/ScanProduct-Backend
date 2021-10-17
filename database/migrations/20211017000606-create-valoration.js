'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('valoration', {
      id: {
        autoIncrement: true,
        type: DataTypes.BIGINT,
        allowNull: false,
        primaryKey: true
      },
      excess_fat: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      excess_saturated_fat: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      excess_sodium: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      excess_sugar: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      on_display: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      on_sale: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      comments: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      product_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'product',
          key: 'id'
        }
      },
      establishment_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'establishment',
          key: 'id'
        }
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

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('valoration');
  }
};
