require('dotenv').config();

module.exports = {
  development: {
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    databases: {
      database1: {
        use_env_variable: 'DATABASE_URL'
      },
      database2: {
        use_env_variable: 'SECOND_DATABASE_URL'
      }
    }
  },
  test: {
    url: process.env.DATABASE_URL,
    dialect: 'postgres'
  },
  production: {
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    databases: {
      database1: {
        use_env_variable: 'DATABASE_URL'
      },
      database2: {
        use_env_variable: 'SECOND_DATABASE_URL'
      }
    }
  }
};
