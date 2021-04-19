const initialize = (database) => {

  const executeVerb = (query, response, resultFunc = undefined) => {
    database.executeQuery(query)
      .then((data) => {
        let result = (resultFunc !== undefined ? resultFunc(data) : data);
        response.send(result);
      })
      .catch((errObj => {
        console.log('---> Error executing query: ', query, ' ERROR: ', errObj);
        response.status(errObj.code).send(errObj.err);
      }))
  }

  const executeVerbWithoutResponse = (query, resultFunc = undefined) => new Promise((resolve, reject) => {
    database.executeQuery(query)
      .then((data) => {
        let result = (resultFunc !== undefined ? resultFunc(data) : data);
        resolve(result);
      })
      .catch((errObj => {
        console.log('---> Error executing query: ', query, ' ERROR: ', errObj);
        reject(errObj);
      }))
  });

  const checkIfAuthenticated = (request, response, next) => {
    const uid = request.headers.userid
    const token = request.headers.authorization;
    const getTokenQuery = `SELECT token FROM public.user WHERE uid = '${uid}';`;
    const getUserToken = (dbRetunedValues) => {
      return dbRetunedValues[0];
    }

    executeVerbWithoutResponse(getTokenQuery, getUserToken)
      .then((result) => {
        if (result.token == token) {
          console.log('Token verified');
          next();
        }
        else {
          console.log('--> ERROR token match failed');
          response.status(401).send({ error: 'You are not authorized to make this request' });
        }
      })
      .catch((errObj => {
        response.status(400).send({ error: 'bad request' });
      }));
  }

  return {
    executeVerb: executeVerb,
    executeVerbWithoutResponse: executeVerbWithoutResponse,
    checkIfAuthenticated: checkIfAuthenticated
  }
}

module.exports.initialize = initialize;