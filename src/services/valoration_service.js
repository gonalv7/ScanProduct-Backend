const Database = require('../../database/models').database1;

exports.createValoration = async (valorationData) => {
  try {
    const valoration = await Database.Valoration.create(valorationData);

    return valoration;
  } catch (error) {
    console.log(error.message);
    throw new Error(error);
  }
};
