const DataTypes = require('sequelize').DataTypes;
const _establishment = require('./database1/establishment');
const _product = require('./database1/product');
const _user = require('./database1/user');
const _valoration = require('./database1/valoration');

function initModels(sequelize) {
  const establishment = _establishment(sequelize, DataTypes);
  const product = _product(sequelize, DataTypes);
  const user = _user(sequelize, DataTypes);
  const valoration = _valoration(sequelize, DataTypes);

  valoration.belongsTo(establishment, {
    as: 'establishment',
    foreignKey: 'establishment_id'
  });
  establishment.hasMany(valoration, {
    as: 'valorations',
    foreignKey: 'establishment_id'
  });
  valoration.belongsTo(product, { as: 'product', foreignKey: 'product_id' });
  product.hasMany(valoration, { as: 'valorations', foreignKey: 'product_id' });

  return {
    establishment,
    product,
    user,
    valoration
  };
}

module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
