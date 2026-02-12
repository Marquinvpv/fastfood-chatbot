const { Category } = require('../../data/models')

class CategoriesController {
    // GET /categories?active=true
    async index(req, res) {
        try {
            const { active } = req.query;

            const where = {};

            if (active !== undefined) {
                where.active = active === 'true';
            }

            const categories = await Category.findAll({
                where,
                order: [['created_at', 'DESC']],
            });

            return res.json(categories);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro ao listar categorias' });
        }
    }

    // GET /categories/:id
    async show(req, res) {
        try {
            const { id } = req.params;

            const category = await Category.findByPk(id, {
                include: ['products'],
            });

            if (!category) {
                return res.status(404).json({ message: 'Categoria não encontrada' });
            }

            return res.json(category);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro ao buscar categoria' });
        }
    }

    // POST /categories
    async store(req, res) {
        try {
            const { name, description } = req.body;

            if (!name) {
                return res.status(400).json({ message: 'Nome é obrigatório' });
            }

            const category = await Category.create({
                name,
                description,
                active: true,
            });

            return res.status(201).json(category);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro ao criar categoria' });
        }
    }

    // PUT /categories/:id
    async update(req, res) {
        try {
            const { id } = req.params;
            const { name, description, active } = req.body;

            const category = await Category.findByPk(id);

            if (!category) {
                return res.status(404).json({ message: 'Categoria não encontrada' });
            }

            await category.update({
                name,
                description,
                active,
            });

            return res.json(category);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro ao atualizar categoria' });
        }
    }

    // DELETE /categories/:id
    async delete(req, res) {
        try {
            const { id } = req.params;

            const category = await Category.findByPk(id);

            if (!category) {
                return res.status(404).json({ message: 'Categoria não encontrada' });
            }

            await category.destroy();

            return res.status(204).send();
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Erro ao deletar categoria' });
        }
    }
}

module.exports = new CategoriesController();