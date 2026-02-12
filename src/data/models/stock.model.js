const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Stock = sequelize.define('Stock', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: 'products',
        key: 'id',
      },
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    minQuantity: {
      type: DataTypes.INTEGER,
      defaultValue: 5,
    },
  }, {
    tableName: 'stock',
    timestamps: true,
    underscored: true,
  });

  return Stock;
};