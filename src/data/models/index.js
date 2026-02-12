const { Sequelize } = require('sequelize');
const config = require('../../config/database');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
  }
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.Category = require('./category.model')(sequelize, Sequelize);
db.Product = require('./product.model')(sequelize, Sequelize);
db.Order = require('./order.model')(sequelize, Sequelize);
db.OrderItem = require('./orderItem.model')(sequelize, Sequelize);
db.Stock = require('./stock.model')(sequelize, Sequelize);
db.MenuEmbedding = require('./menuEmbedding.model')(sequelize, Sequelize);

// Define associations
db.Category.hasMany(db.Product, { foreignKey: 'categoryId', as: 'products' });
db.Product.belongsTo(db.Category, { foreignKey: 'categoryId', as: 'category' });

db.Order.hasMany(db.OrderItem, { foreignKey: 'orderId', as: 'items' });
db.OrderItem.belongsTo(db.Order, { foreignKey: 'orderId', as: 'order' });

db.Product.hasMany(db.OrderItem, { foreignKey: 'productId', as: 'orderItems' });
db.OrderItem.belongsTo(db.Product, { foreignKey: 'productId', as: 'product' });

db.Product.hasOne(db.Stock, { foreignKey: 'productId', as: 'stock' });
db.Stock.belongsTo(db.Product, { foreignKey: 'productId', as: 'product' });

db.Product.hasOne(db.MenuEmbedding, { foreignKey: 'productId', as: 'embedding' });
db.MenuEmbedding.belongsTo(db.Product, { foreignKey: 'productId', as: 'product' });

module.exports = db;