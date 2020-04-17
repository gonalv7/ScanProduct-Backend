initialize = (utils, firebase) => {

  const getUserToken = (request, response) => {
    firebase.checkAuthenticatedFirebase(request)
      .then(() => {
        const token = "123token";
      })
      .catch(()=> {
        response.status(401).send({ error: 'You are not authorized to make this request' });
        return;
      });

    const query = 'UPDATE public.user '
      + `SET token = '${token}' `
      + `WHERE uid = ('${request.params.uid}') RETURNING token;`;
    
    const getUserToken = (dbRetunedValues) => {
      return dbRetunedValues[0];
    } 

    utils.executeVerbWithoutResponse(query, getUserToken)
      .then((result) => {
        if (!result) {
          var insertQuery = 'INSERT INTO public.user (uid, token) '
            + `VALUES ('${request.params.uid}', '${token}') RETURNING token;`;
  
          utils.executeVerb(insertQuery, response, getUserToken);
        } 
        else {
          response.send(result);
        }
      })
      .catch((errObj => {
        response.status(errObj.code).send(errObj.err);
      }))
  }

  const deleteUserToken = (request, response) => {
    const query = 'UPDATE public.user '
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