const { Product, Category, Stock } = require('../models');
const { Op } = require('sequelize');

class ProductRepository {
  async findAll(filters = {}) {
    const where = {};
    
    if (filters.categoryId) {
      where.categoryId = filters.categoryId;
    }
    
    if (filters.active !== undefined) {
      where.active = filters.active;
    }
    
    if (filters.minPrice || filters.maxPrice) {
      where.price = {};
      if (filters.minPrice) where.price[Op.gte] = filters.minPrice;
      if (filters.maxPrice) where.price[Op.lte] = filters.maxPrice;
    }
    
    return Product.findAll({
      where,
      include: [
        { model: Category, as: 'category' },
        { model: Stock, as: 'stock' },
      ],
      order: [['createdAt', 'DESC']],
    });
  }

  async findById(id) {
    return Product.findByPk(id, {
      include: [
        { model: Category, as: 'category' },
        { model: Stock, as: 'stock' },
      ],
    });
  }

  async create(data) {
    return Product.create(data);
  }

  async update(id, data) {
    const product = await Product.findByPk(id);
    if (!product) return null;
    return product.update(data);
  }

  async delete(id) {
    const product = await Product.findByPk(id);
    if (!product) return false;
    await product.destroy();
    return true;
  }
}

module.exports = new ProductRepository();