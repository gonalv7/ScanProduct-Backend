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
  })

  return {
    executeVerb: executeVerb,
    executeVerbWithoutResponse: executeVerbWithoutResponse
  }
}

module.exports.initialize = initialize;