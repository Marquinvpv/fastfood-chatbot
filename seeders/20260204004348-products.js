'use strict';
const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('products', [
      // Burgers
      {
        id: uuidv4(),
        name: 'Classic Burger',
        description: 'Beef patty with lettuce, tomato, and special sauce',
        price: 8.99,
        category_id: '11111111-1111-1111-1111-111111111111',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Cheese Burger',
        description: 'Classic burger with melted cheddar cheese',
        price: 9.99,
        category_id: '11111111-1111-1111-1111-111111111111',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Double Bacon Burger',
        description: 'Two beef patties with crispy bacon and cheese',
        price: 12.99,
        category_id: '11111111-1111-1111-1111-111111111111',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Chicken Burger',
        description: 'Crispy chicken breast with mayo and pickles',
        price: 8.49,
        category_id: '11111111-1111-1111-1111-111111111111',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      // Sides
      {
        id: uuidv4(),
        name: 'French Fries',
        description: 'Crispy golden french fries',
        price: 3.99,
        category_id: '22222222-2222-2222-2222-222222222222',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Onion Rings',
        description: 'Crispy battered onion rings',
        price: 4.49,
        category_id: '22222222-2222-2222-2222-222222222222',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Chicken Nuggets',
        description: '6 pieces of crispy chicken nuggets',
        price: 5.99,
        category_id: '22222222-2222-2222-2222-222222222222',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      // Drinks
      {
        id: uuidv4(),
        name: 'Coca-Cola',
        description: 'Classic Coca-Cola 500ml',
        price: 2.49,
        category_id: '33333333-3333-3333-3333-333333333333',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Chocolate Milkshake',
        description: 'Creamy chocolate milkshake',
        price: 4.99,
        category_id: '33333333-3333-3333-3333-333333333333',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Orange Juice',
        description: 'Fresh orange juice 400ml',
        price: 3.49,
        category_id: '33333333-3333-3333-3333-333333333333',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      // Desserts
      {
        id: uuidv4(),
        name: 'Ice Cream Sundae',
        description: 'Vanilla ice cream with chocolate sauce',
        price: 3.99,
        category_id: '44444444-4444-4444-4444-444444444444',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Apple Pie',
        description: 'Warm apple pie slice',
        price: 2.99,
        category_id: '44444444-4444-4444-4444-444444444444',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('products', null, {});
  },
};