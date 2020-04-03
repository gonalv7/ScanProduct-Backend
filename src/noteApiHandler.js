initialize = (security, utils) => {

  const getNote = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      const user = security.getLoggedUser(request);

      var query = 'SELECT id, content FROM public.notes WHERE '
        + `patient_id = (SELECT id FROM patients WHERE id = ${request.params.patient_id} AND `
        + `user_id = (SELECT id FROM users WHERE auth_name = '${user}'))`;

      utils.executeVerb(query, response);
    }
  }

  const postNote = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      const user = security.getLoggedUser(request);
      let body = request.body;

      var query = 'INSERT INTO public.notes (content, patient_id) '
        + `VALUES ('${body.content}', `
        + `(SELECT id FROM patients WHERE id = ${request.params.patient_id} AND `
        + `user_id = (SELECT id FROM users WHERE auth_name = '${user}'))) RETURNING id`;

      let getInsertedId = (objList) => {
        return objList[0];
      }

      utils.executeVerb(query, response, getInsertedId);
    }
  }

  const putNote = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      const user = security.getLoggedUser(request);
      let body = request.body;

      var query = `UPDATE public.notes SET content= '${body.content}' `
        + `WHERE id= '${request.params.id}' AND patient_id = (SELECT id FROM patients WHERE id = ${request.params.patient_id} AND `
        + `user_id = (SELECT id FROM users WHERE auth_name = '${user}'))`

      utils.executeVerb(query, response);
    }
  }

  return noteApi = {
    get: {
      route: "/api/patients/:patient_id/note",
      action: getNote
    },
    post: {
      route: "/api/patients/:patient_id/note",
      action: postNote
    },
    put: {
      route: "/api/patients/:patient_id/note/:id",
      action: putNote
    }
  }
}

module.exports.initialize = initialize;