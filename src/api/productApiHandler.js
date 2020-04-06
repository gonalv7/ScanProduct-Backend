initialize = (utils) => {

  const getProductByBarcode = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {

      var query = 'SELECT p.id, p.name, p.main_photo '
        + 'FROM public.product p '
        + `WHERE p.id= ${request.params.barcode}`;

      utils.executeVerb(query, response);
    }
  };

  const postProduct = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      let body = request.body;

      var query = 'INSERT INTO public.product (name, main_photo, second_photo, third_photo) '
        + `VALUES ('${body.name}', '${body.main_photo}', '${body.second_photo}', '${body.third_photo}', RETURNING id`;

      let getInsertedId = (objList) => {
        return objList[0];
      }

      utils.executeVerb(query, response, getInsertedId);
    }
  };

  // const postDocument = (request, response, next) => {
  //   if (utils.canExecuteVerb(request, response)) {
  //     const user = security.getLoggedUser(request);
  //     let document = {};
  //     const gcs_file_url = fileStorage.uploadDocument(request, next);

  //     document.name = request.body.name;
  //     document.date = request.body.date;
  //     document.file_url = gcs_file_url;

  //     var query = 'INSERT INTO public.documents (name, date, file_url, patient_id) '
  //       + `VALUES ('${document.name}', '${document.date}', '${document.file_url}', `
  //       + `(SELECT id FROM patients WHERE id = ${request.params.patient_id} AND `
  //       + `user_id = (SELECT id FROM users WHERE auth_name = '${user}'))) RETURNING id`;

  //     let getInsertedId = (objList) => {
  //       let response = objList[0];
  //       response.file_url = gcs_file_url;
  //       return response;
  //     }

  //     utils.executeVerb(query, response, getInsertedId);
  //   }
  // };

  return productApi = {
    getProductByBarcode: {
      route: "/api/products/:barcode",
      action: getProductByBarcode
    },
    post: {
      route: "/api/products",
      action: postProduct
    }
  }
};

module.exports.initialize = initialize;