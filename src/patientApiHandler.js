function initialize(security, utils) {

  const getPatients = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      const user = security.getLoggedUser(request);

      let query = 'SELECT p.id, p.name, p.last_name, p.document '
        + 'FROM public.patients p, public.users u '
        + `WHERE p.user_id = u.id AND u.auth_name = '${user}'`;

      let decryptResponse = (objList) => {
        let decryptedResponse = objList.map(security.decryptObject);
        return decryptedResponse.sort((a, b) => {
          if (a.last_name < b.last_name) return -1;
          if (a.last_name > b.last_name) return 1;
          if (a.name < b.name) return -1;
          if (a.name > b.name) return 1;
          return 0;
        });
      }

      utils.executeVerb(query, response, decryptResponse);
    }
  }

  const getPatientById = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      const user = security.getLoggedUser(request);

      var query = 'SELECT p.id, p.name, p.last_name, p.birthdate, p.firstvisit, p.document, '
        + 'p.address, p.phone, p.diagnosis, p.mutualist, p.derived, p.notes '
        + 'FROM public.patients p, public.users u '
        + `WHERE p.id= ${request.params.id} AND p.user_id = u.id AND u.auth_name = '${user}'`;

      let decryptResponse = (objList) => {
        return security.decryptObject(objList[0]);
      }
      utils.executeVerb(query, response, decryptResponse);
    }
  }

  const postPatient = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      const user = security.getLoggedUser(request);
      let body = security.encryptObject(request.body);

      var query = 'INSERT INTO public.patients (name, last_name, birthdate, firstvisit, document, address, phone, diagnosis, mutualist, derived, notes, active, user_id) '
        + `VALUES ('${body.name}', '${body.last_name}', '${body.birthdate}', '${body.firstvisit}', '${body.document}', '${body.address}', `
        + `'${body.phone}', '${body.diagnosis}', '${body.mutualist}', '${body.derived}', '${body.notes}', '1', (SELECT id FROM users WHERE auth_name = '${user}')) RETURNING id`;

      let getInsertedId = (objList) => {
        return objList[0];
      }

      utils.executeVerb(query, response, getInsertedId);
    }
  }

  const putPatient = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      const user = security.getLoggedUser(request);
      let body = security.encryptObject(request.body);

      var query = `UPDATE public.patients SET name= '${body.name}', last_name= '${body.last_name}', birthdate= '${body.birthdate}',`
        + `firstvisit= '${body.firstvisit}', document= '${body.document}', address= '${body.address}', phone= '${body.phone}',`
        + `diagnosis= '${body.diagnosis}', mutualist= '${body.mutualist}', derived= '${body.derived}', notes= '${body.notes}'`
        + `WHERE id= '${request.params.id}' AND user_id = (SELECT id FROM users WHERE auth_name = '${user}')`;

      utils.executeVerb(query, response);
    }
  }

  const deletePatient = (request, response) => {
    if (utils.canExecuteVerb(request, response)) {
      const user = security.getLoggedUser(request);

      var query = 'DELETE FROM public.patients '
        + `WHERE id= ${request.params.id} AND user_id = (SELECT id FROM users WHERE auth_name = '${user}')`;

      utils.executeVerb(query, response);
    }
  }

  return patientApi = {
    get: {
      route: "/api/patients",
      action: getPatients
    },
    getById: {
      route: "/api/patients/:id",
      action: getPatientById
    },
    post: {
      route: "/api/patients",
      action: postPatient
    },
    put: {
      route: "/api/patients/:id",
      action: putPatient
    },
    delete: {
      route: "/api/patients/:id",
      action: deletePatient
    }
  }
}

module.exports.initialize = initialize;