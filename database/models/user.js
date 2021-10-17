const Sequelize = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  return user.init(sequelize, DataTypes);
};

class user extends Sequelize.Model {
  static init(sequelize, DataTypes) {
    super.init(
      {
        uid: {
          type: DataTypes.TEXT,
          allowNull: false,
          primaryKey: true
        },
        token: {
          type: DataTypes.TEXT,
          allowNull: true
        },
        email: {
          type: DataTypes.TEXT,
          allowNull: true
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
        tableName: 'user',
        schema: 'public',
        timestamps: false,
        indexes: [
          {
            name: 'user_pkey',
            unique: true,
            fields: [{ name: 'uid' }]
          }
        ]
      }
    );
    return user;
  }
}
