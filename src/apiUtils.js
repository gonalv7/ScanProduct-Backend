const initialize = (security, database) => {

  const canExecuteVerb = (request, response) => {
    let isValid = security.isIncomingUserValid(request);

    if (!isValid) {
      response.status(401).send('Unauthorized');
      console.log('Unauthorized access');
    }
    return isValid;
  }

  const executeVerb = (query, response, resultFunc = undefined) => {
    database.executeQuery(query)
      .then((data) => {
        let result = (resultFunc !== undefined ? resultFunc(data) : data);
        response.send(result);
      })
      .catch((errObj => {
        console.log(`ERR: '${errObj.code}', DESC: '${errObj.err}'`);
        response.status(errObj.code).send(errObj.err);
      }))
  }

  return {
    canExecuteVerb: canExecuteVerb,
    executeVerb: executeVerb
  }
}

module.exports.initialize = initialize;