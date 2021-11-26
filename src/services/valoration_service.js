const Database = require('../../database/models').database1;
const Database2 = require('../../database/models').database2;
const DatabaseRoutingService = require('../services/database_routing_service');

exports.createValoration = async (valorationData) => {
  try {
    const isFirstDatabaseAvailable =
      await DatabaseRoutingService.isFirstDatabaseAvailable();

    let valoration;
    if (isFirstDatabaseAvailable) {
      valoration = await Database.Valoration.create(valorationData);
    } else {
      valoration = await Database2.Valoration.create(valorationData);
    }

    return valoration;
  } catch (error) {
    console.log(error.message);
    throw new Error(error);
  }
};
