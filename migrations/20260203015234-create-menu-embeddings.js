'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Enable pgvector extension
    await queryInterface.sequelize.query('CREATE EXTENSION IF NOT EXISTS vector');

    await queryInterface.createTable('menu_embeddings', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      product_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'products',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      content: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // Add vector column using raw SQL
    await queryInterface.sequelize.query(
      'ALTER TABLE menu_embeddings ADD COLUMN embedding vector(1536)'
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('menu_embeddings');
  },
};