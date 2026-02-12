const { validate: isUuid } = require('uuid');

module.exports = (req, res, next) => {
    const { id } = req.params;

    if (id && !isUuid(id)) {
        return res.status(400).json({
            message: 'ID inválido',
        });
    }

    return next();
};
