const Sequelize = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  return Valoration.init(sequelize, DataTypes);
};

class Valoration extends Sequelize.Model {
  static init(sequelize, DataTypes) {
    super.init(
      {
        id: {
          autoIncrement: true,
          type: DataTypes.BIGINT,
          allowNull: false,
          primaryKey: true
        },
        excess_fat: {
          type: DataTypes.BOOLEAN,
          allowNull: false
        },
        excess_saturated_fat: {
          type: DataTypes.BOOLEAN,
          allowNull: false
        },
        excess_sodium: {
          type: DataTypes.BOOLEAN,
          allowNull: false
        },
        excess_sugar: {
          type: DataTypes.BOOLEAN,
          allowNull: false
        },
        on_display: {
          type: DataTypes.BOOLEAN,
          allowNull: false
        },
        on_sale: {
          type: DataTypes.BOOLEAN,
          allowNull: false
        },
        comments: {
          type: DataTypes.TEXT,
          allowNull: true
        },
        product_barcode: {
          type: DataTypes.TEXT,
          allowNull: false,
          references: {
            model: 'product',
            key: 'barcode'
          }
        },
        establishment_id: {
          type: DataTypes.BIGINT,
          allowNull: false,
          references: {
            model: 'establishment',
            key: 'id'
          }
        },
        created_at: {
          type: DataTypes.DATE,
          allowNull: true,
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
        tableName: 'valoration',
        schema: 'public',
        timestamps: false,
        indexes: [
          {
            name: 'valoration_pkey',
            unique: true,
            fields: [{ name: 'id' }]
          }
        ]
      }
    );
    return Valoration;
  }
}
