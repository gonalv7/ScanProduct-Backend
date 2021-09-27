const Establishment = require('../../database/models').establishment;

exports.createEstablishment = async (establishmentData) => {
  try {
    const result = await Establishment.findOrCreate({
      where: { name: establishmentData.name },
      defaults: establishmentData
    });

    return result[0];
  } catch (error) {
    throw new Error(error);
  }
};

exports.getEstablishmentByName = async (name) => {
  try {
    const establishment = await Establishment.findOne({
      where: { name: name }
    });

    console.log(establishment, name);

    return establishment;
  } catch (error) {
    throw new Error(error);
  }
};
