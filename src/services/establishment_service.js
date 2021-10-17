const Establishment = require('../../database/models').establishment;

exports.createEstablishment = async (establishmentData) => {
  try {
    const [establishment, created] = await Establishment.findOrCreate({
      where: { name: establishmentData.name },
      defaults: establishmentData
    });

    return establishment;
  } catch (error) {
    console.log(error.message);
    throw new Error(error);
  }
};

exports.getEstablishmentByName = async (name) => {
  try {
    const establishment = await Establishment.findOne({
      where: { name: name }
    });

    return establishment;
  } catch (error) {
    console.log(error.message);
    throw new Error(error);
  }
};
