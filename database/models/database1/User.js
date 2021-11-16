const Sequelize = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  return User.init(sequelize, DataTypes);
};

class User extends Sequelize.Model {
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
        created_at: {
          allowNull: true,
          type: DataTypes.DATE,
          defaultValue: sequelize.literal('NOW()')
        },
        updated_at: {
          allowNull: true,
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
    return User;
  }
}
