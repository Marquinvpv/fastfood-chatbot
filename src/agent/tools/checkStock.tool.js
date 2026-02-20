const stockService = require('../../business/services/stock.service');

module.exports = {
  name: 'checkStock',
  description: 'Check if a product is available in stock',
  parameters: {
    type: 'object',
    properties: {
      productId: {
        type: 'string',
        description: 'The UUID of the product to check',
      },
    },
    required: ['productId'],
  },
  execute: async ({ productId }) => {
    const stock = await stockService.getByProductId(productId);
    return {
      available: stock.quantity > 0,
      quantity: stock.quantity,
      isLowStock: stock.quantity <= stock.minQuantity,
    };
  },
};