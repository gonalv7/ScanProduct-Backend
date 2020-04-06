initialize = (utils) => {

  const postEstablishment = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      let body = request.body;

      var query = 'INSERT INTO public.establishment (name) '
        + `VALUES ('${body.name}') RETURNING id`;

      let getInsertedId = (objList) => {
        return objList[0];
      }

      utils.executeVerb(query, response, getInsertedId);
    }
  }

  return establishmentApi = {
    post: {
      route: "/api/establishments",
      action: postEstablishment
    }
  }
}

module.exports.initialize = initialize;