const Valoration = require('../../database/models').valoration;

exports.createValoration = async (valorationData) => {
  try {
    const valoration = await Valoration.create(valorationData);

    return valoration;
  } catch (error) {
    throw new Error(error);
  }
};