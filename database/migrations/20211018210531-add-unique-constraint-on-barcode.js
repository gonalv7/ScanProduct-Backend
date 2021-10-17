'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    queryInterface.addConstraint('product', {
      fields: ['barcode'],
      type: 'unique',
      name: 'custom_unique_constraint_barcode'
    });
  },

  down: async (queryInterface, Sequelize) => {
    queryInterface.removeConstraint(
      'product',
      'custom_unique_constraint_barcode'
    );
  }
};
