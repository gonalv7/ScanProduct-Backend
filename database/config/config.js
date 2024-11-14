require('dotenv').config();
const parse = require('sequelize-parse-url');

const databaseUrl = parse(process.env.DATABASE_URL);

module.exports = {
  // The development section is the Server Configuration
  development: {
    databases: {
      database1: {
        use_env_variable: 'DATABASE_URL',
      },
    }
  },
  // The database1 section is the Sequelize Scripts Configuration
  database1: {
    dialect: databaseUrl.dialect,
    username: databaseUrl.username,
    password: databaseUrl.password,
    host: databaseUrl.host,
    port: databaseUrl.port,

    // dialect: 'postgres',
    // username: 'postgres',
    // password: '0c76edc73e3708f61c2bea9786ad0982893ce3acb05b7af4',
    // host: 'localhost',
    // port: '5432'
  },
  test: {
    url: process.env.DATABASE_URL,
    dialect: 'postgres'
  },
  production: {
    databases: {
      database1: {
        use_env_variable: 'DATABASE_URL'
      },
    }
  }
};
