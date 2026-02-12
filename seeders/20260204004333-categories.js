'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('categories', [
      {
        id: '11111111-1111-1111-1111-111111111111',
        name: 'Burgers',
        description: 'Delicious beef and chicken burgers',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: '22222222-2222-2222-2222-222222222222',
        name: 'Sides',
        description: 'French fries, onion rings, and more',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: '33333333-3333-3333-3333-333333333333',
        name: 'Drinks',
        description: 'Sodas, shakes, and beverages',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: '44444444-4444-4444-4444-444444444444',
        name: 'Desserts',
        description: 'Ice cream and sweet treats',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('categories', null, {});
  },
};