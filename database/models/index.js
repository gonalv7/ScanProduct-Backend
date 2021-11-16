'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
const config = require(__dirname + '/../config/config.js')[env];
const databases = {};

//Extract database names into an array
const databaseNames = Object.keys(config.databases);

//Loop over the array and create a new Sequelize instance for every database from config.js
for (const databaseName of databaseNames) {
  const databaseUrlKey = config.databases[databaseName].use_env_variable;
  databases[databaseName] = new Sequelize(process.env[databaseUrlKey], config);

  fs.readdirSync(`${__dirname}/${databaseName}`)
    .filter((file) => {
      return (
        file.indexOf('.') !== 0 && file !== basename && file.slice(-3) === '.js'
      );
    })
    .forEach((file) => {
      const model = require(path.join(`${__dirname}/${databaseName}`, file))(
        databases[databaseName],
        Sequelize.DataTypes
      );
      databases[databaseName][model.name] = model;
    });

  Object.keys(databases).forEach((modelName) => {
    if (databases[modelName].associate) {
      databases[modelName].associate(databases);
    }
  });
}

databases.Sequelize = Sequelize;

module.exports = databases;
