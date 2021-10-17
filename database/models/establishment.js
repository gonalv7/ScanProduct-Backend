const Sequelize = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  return establishment.init(sequelize, DataTypes);
};

class establishment extends Sequelize.Model {
  static init(sequelize, DataTypes) {
    super.init(
      {
        id: {
          autoIncrement: true,
          type: DataTypes.BIGINT,
          allowNull: false,
          primaryKey: true
        },
        name: {
          type: DataTypes.TEXT,
          allowNull: false
        },
        createdAt: {
          allowNull: false,
          type: DataTypes.DATE,
          defaultValue: sequelize.literal('NOW()')
        },
        updatedAt: {
          allowNull: false,
          type: DataTypes.DATE,
          defaultValue: sequelize.literal('NOW()')
        }
      },
      {
        sequelize,
        tableName: 'establishment',
        schema: 'public',
        timestamps: false
      }
    );
    return establishment;
  }
}
