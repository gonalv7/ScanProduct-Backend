function initialize(security, utils, fileStorage) {

  const getDocuments = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      const user = security.getLoggedUser(request);

      var query = 'SELECT id, name, date, file_url FROM public.documents WHERE '
        + `patient_id = (SELECT id FROM patients WHERE id = ${request.params.patient_id} AND `
        + `user_id = (SELECT id FROM users WHERE auth_name = '${user}'))`;

      let decryptResponse = (objList) => {
        let response = objList.map(security.decryptObject);
        return response;
      }

      utils.executeVerb(query, response, decryptResponse);
    }
  };

  const postDocument = (request, response, next) => {
    if (utils.canExecuteVerb(request, response)) {
      const user = security.getLoggedUser(request);
      let document = {};
      const gcs_file_url = fileStorage.uploadDocument(request, next);

      document.name = request.body.name;
      document.date = request.body.date;
      document.file_url = gcs_file_url;
      let encryDoc = security.encryptObject(document);

      var query = 'INSERT INTO public.documents (name, date, file_url, patient_id) '
        + `VALUES ('${encryDoc.name}', '${encryDoc.date}', '${encryDoc.file_url}', `
        + `(SELECT id FROM patients WHERE id = ${request.params.patient_id} AND `
        + `user_id = (SELECT id FROM users WHERE auth_name = '${user}'))) RETURNING id`;

      let getInsertedId = (objList) => {
        let response = objList[0];
        response.file_url = gcs_file_url;
        return response;
      }

      utils.executeVerb(query, response, getInsertedId);
    }
  };

  const deleteDocument = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      const user = security.getLoggedUser(request);

      var query = 'DELETE FROM public.documents '
        + `WHERE id= ${request.params.id} AND `
        + `patient_id = (SELECT id FROM patients WHERE id = ${request.params.patient_id} AND `
        + `user_id = (SELECT id FROM users WHERE auth_name = '${user}'))`;

      utils.executeVerb(query, response);
    }
  };

  return documentApi = {
    get: {
      route: "/api/patients/:patient_id/documents",
      action: getDocuments
    },
    post: {
      route: "/api/patients/:patient_id/documents",
      action: postDocument
    },
    delete: {
      route: "/api/patients/:patient_id/documents/:id",
      action: deleteDocument
    }
  }
}

module.exports.initialize = initialize;