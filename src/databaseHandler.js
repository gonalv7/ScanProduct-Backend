const { Pool } = require('pg');

const initialize = (config) => {

  const pool = new Pool({
    connectionString: config.database_url,
    ssl: true
  });

  const executeQuery = (query) => {
    return new Promise((resolve, reject) => {
      pool.connect(function (err, client, done) {

        if (err) {
          console.error('---> Error connecting to pg server' + err.stack);
          reject(err);
        }
        else {
          console.log('---> Connection established with pg db server');
          client.query(query, (err, res) => {

            if (err) {
              console.error('---> Error executing query on pg db' + err.stack);
              reject(err);
            }
            else {
              resolve(res.rows);
            }
            client.release();
          });
        }
      });
    })
  }

  return {
    executeQuery: executeQuery
  }
}

module.exports.initialize = initialize;