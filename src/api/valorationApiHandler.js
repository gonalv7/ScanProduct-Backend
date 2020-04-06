const initialize = (utils) => {

  const postValoration = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      const body = request.body;

      var query = 'INSERT INTO public.valoration (excess_fat, excess_saturated_fat, excess_sodium, excess_sugar, on_display, on_sale, comments, product_id) '
        + `VALUES ('${body.excess_fat}', '${body.excess_saturated_fat}', '${body.excess_sodium}', '${body.excess_sugar}', '${body.on_display}', '${body.on_sale}', `
        + `'${body.comments}', '${body.product_id}')`;

      let getInsertedId = (objList) => {
        let response = objList[0];
        response.file_url = gcs_file_url;
        return response;
      }

      utils.executeVerb(query, response, getInsertedId);
    }
  };

  return valorationApi = {
    post: {
      route: "/api/products/:product_id/valorations",
      action: postValoration
    }
  }
};

module.exports.initialize = initialize;