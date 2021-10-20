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
        created_at: {
          allowNull: true,
          type: DataTypes.DATE,
          defaultValue: Sequelize.Sequelize.fn('now')
        },
        updated_at: {
          allowNull: true,
          type: DataTypes.DATE,
          defaultValue: Sequelize.Sequelize.fn('now')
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
