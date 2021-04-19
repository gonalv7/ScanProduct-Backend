initialize = (utils) => {

  const postEstablishment = (request, response) => {
    let body = request.body;
    
    var query = 'SELECT id ' 
              + 'FROM public.establishment ' 
              + `WHERE TRIM(UPPER(name)) = '${body.name.trim().toUpperCase()}'`;

    let getInsertedId = (objList) => {
      return objList[0];
    }

    utils.executeVerbWithoutResponse(query, getInsertedId)
      .then((result) => {
        if (!result) {
          var insertQuery = 'INSERT INTO public.establishment (name) '
                          + `VALUES ('${body.name}') RETURNING id`;

          utils.executeVerb(insertQuery, response, getInsertedId);
        }
        else {
          response.send(result);
        }
      })
      .catch((errObj => {
        response.status(errObj.code).send(errObj.err);
      }));
  }

  return establishmentApi = {
    post: {
      route: "/api/establishments",
      action: postEstablishment
    }
  }
}

module.exports.initialize = initialize;