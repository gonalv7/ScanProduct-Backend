const initialize = (utils) => {

  const postValoration = (request, response) => {
    const body = request.body;

    var query = 'INSERT INTO public.valoration (excess_fat, excess_saturated_fat, excess_sodium, excess_sugar, on_display, on_sale, comments, product_id, establishment_id) '
      + `VALUES ('${body.excess_fat}', '${body.excess_saturated_fat}', '${body.excess_sodium}', '${body.excess_sugar}', '${body.on_display}', '${body.on_sale}', `
      + `'${body.comments}', '${body.product_id}', '${body.establishment_id}')`;
      console.log(query);

    let getInsertedId = (objList) => {
      return objList[0];
    }

    utils.executeVerb(query, response, getInsertedId);
  };

  return valorationApi = {
    post: {
      route: "/api/valorations",
      action: postValoration
    }
  }
};

module.exports.initialize = initialize;