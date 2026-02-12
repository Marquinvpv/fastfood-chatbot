const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const MenuEmbedding = sequelize.define('MenuEmbedding', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'products',
        key: 'id',
      },
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    // Note: pgvector type will be handled in migration with raw SQL
    embedding: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  }, {
    tableName: 'menu_embeddings',
    timestamps: true,
    underscored: true,
  });

  return MenuEmbedding;
};