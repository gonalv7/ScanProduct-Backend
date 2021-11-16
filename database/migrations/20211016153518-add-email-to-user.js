'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.addColumn('user', 'email', Sequelize.TEXT);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.removeColumn('user', 'email');
  }
};
