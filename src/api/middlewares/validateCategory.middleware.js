module.exports = (req, res, next) => {
    const { name, active } = req.body;

    if (!name || typeof name !== 'string') {
        return res.status(400).json({
        message: 'O campo "name" é obrigatório e deve ser uma string',
        });
    }

    if (active !== undefined && typeof active !== 'boolean') {
        return res.status(400).json({
        message: 'O campo "active" deve ser boolean',
        });
    }

    return next();
};
