const DatabaseRoutingService = require('../services/database_routing_service');
const Database = require('../../database/models').database1;
const Database2 = require('../../database/models').database2;

exports.createEstablishment = async (establishmentData) => {
  try {
    let establishment = await Database.Establishment.findOne({
      where: { name: establishmentData.name }
    });

    const establishmentNotFoundInFirstDb = !establishment;

    if (establishmentNotFoundInFirstDb) {
      establishment = await Database2.Establishment.findOne({
        where: { name: establishmentData.name }
      });
    }

    const establishmentNotFound = !establishment;

    if (establishmentNotFound) {
      const isFirstDatabaseAvailable =
        await DatabaseRoutingService.isFirstDatabaseAvailable();

      if (isFirstDatabaseAvailable) {
        establishment = await Database.Establishment.create(establishmentData);
      } else {
        establishment = await Database2.Establishment.create(establishmentData);
      }
    }

    return establishment;
  } catch (error) {
    console.log(error.message);
    throw new Error(error);
  }
};

exports.getEstablishmentByName = async (name) => {
  try {
    let establishment = await Database.Establishment.findOne({
      where: { name: name }
    });

    if (!establishment) {
      establishment = await Database2.Establishment.findOne({
        where: { name: name }
      });
    }

    return establishment;
  } catch (error) {
    console.log(error.message);
    throw new Error(error);
  }
};
