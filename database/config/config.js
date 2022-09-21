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
        use_env_variable: 'DATABASE1_URL'
      },
      database2: {
        use_env_variable: 'HEROKU_POSTGRESQL_PINK_URL'
      }
    }
  },
  database1: {
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    dialect: 'postgres',
    use_env_variable: 'DATABASE1_URL'
  },
  database2: {
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    dialect: 'postgres',
    use_env_variable: 'HEROKU_POSTGRESQL_PINK_URL'
  },
  test: {
    url: process.env.DATABASE1_URL,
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
        use_env_variable: 'DATABASE1_URL'
      },
      database2: {
        use_env_variable: 'HEROKU_POSTGRESQL_PINK_URL'
      }
    }
  }
};
