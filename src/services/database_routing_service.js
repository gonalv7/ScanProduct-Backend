const Database = require('../../database/models').database1;

exports.isFirstDatabaseAvailable = async () => {
  const maxDatabaseRecordsAllowed = 10000;

  try {
    const establishmentAmount = await Database.Establishment.count();
    const productAmount = await Database.Product.count();
    const userAmount = await Database.User.count();
    const valorationAmount = await Database.Valoration.count();

    const databaseRecodsAmount =
      establishmentAmount + productAmount + userAmount + valorationAmount;

    return databaseRecodsAmount < maxDatabaseRecordsAllowed;
  } catch (error) {
    console.log(error.message);
    throw new Error(error.message);
  }
};
