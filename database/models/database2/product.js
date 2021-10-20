const Sequelize = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  return product.init(sequelize, DataTypes);
};

class product extends Sequelize.Model {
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
        main_photo: {
          type: DataTypes.TEXT,
          allowNull: false
        },
        second_photo: {
          type: DataTypes.TEXT,
          allowNull: false
        },
        third_photo: {
          type: DataTypes.TEXT,
          allowNull: false
        },
        barcode: {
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
        tableName: 'product',
        schema: 'public',
        timestamps: false,
        indexes: [
          {
            name: 'product_pkey',
            unique: true,
            fields: [{ name: 'id' }]
          }
        ]
      }
    );
    return product;
  }
}
