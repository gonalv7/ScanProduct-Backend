const Database = require('../../database/models').database1;

exports.createEstablishment = async (establishmentData) => {
  try {
    let establishment = await Database.Establishment.findOne({
      where: { name: establishmentData.name }
    });

    const establishmentNotFound = !establishment;

    if (establishmentNotFound) {
      establishment = await Database.Establishment.create(establishmentData);
    }

    return establishment;
  } catch (error) {
    console.error(error.message);
    throw new Error(error);
  }
};

exports.getEstablishmentByName = async (name) => {
  try {
    const establishment = await Database.Establishment.findOne({
      where: { name: name }
    });

    return establishment;
  } catch (error) {
    console.error(error.message);
    throw new Error(error);
  }
};
