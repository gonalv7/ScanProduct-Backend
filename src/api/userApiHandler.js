initialize = (utils) => {

  const getUserToken = (request, response) => {

    const firebaseToken = request.params.firebasetoken;
    console.log('firebaseToken: ', firebaseToken);

    //check valid firebaseToken, if not --> error
    const token = "123token";

    var query = 'UPDATE public.user '
      + `SET token = '${token}' `
      + `WHERE uid = ('${request.params.uid}') RETURNING token;`;

    let getUserToken = (dbRetunedValues) => {
      console.log('retVals: ', dbRetunedValues);
      return dbRetunedValues[0];
    } 

    let createUserIfNeeded = (dbRetunedValues) => {
      if (dbRetunedValues.length == 0) {
        var insertQuery = 'INSERT INTO public.user (uid, token) '
          + `VALUES ('${request.params.uid}', '${token}') RETURNING token;`;

        utils.executeVerb(insertQuery, response, getUserToken);
      } 
      else {
        getUserToken(dbRetunedValues);  
      }
    }

    utils.executeVerb(query, response, createUserIfNeeded);
  }

  const deleteUserToken = (request, response) => {
    
    var query = 'UPDATE public.user '
      + `SET token = ' ' `
      + `WHERE uid = ('${request.params.uid}')`;

    utils.executeVerb(query, response);
  }

  return userApi = {
    getUserToken: {
      route: "/api/users/:uid",
      action: getUserToken
    },
    deleteUserToken: {
      route: "/api/users/:uid",
      action: deleteUserToken
    }
  }
}

module.exports.initialize = initialize;