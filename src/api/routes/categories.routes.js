const { Router } = require('express');

const CategoriesController = require('../controllers/categories.controller')

const validateUUID = require('../middlewares/validateUUID.middleware');
const validateCategory = require('../middlewares/validateCategory.middleware');

const router = Router();

// GET /categories?active=true
router.get('/', CategoriesController.index);

// GET /categories/:id
router.get('/:id', CategoriesController.show);

// POST /categories
router.post('/', CategoriesController.store);

// PUT /categories/:id
router.put('/:id', CategoriesController.update);

// DELETE /categories/:id
router.delete('/:id', CategoriesController.delete);

module.exports = router;