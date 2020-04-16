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

  return {
    executeVerb: executeVerb
  }
}

module.exports.initialize = initialize;