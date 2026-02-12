module.exports = (error, req, res, next) => {
    console.error(error);

    if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
            message: 'Erro de validação',
            errors: error.errors.map(err => err.message),
        });
    }

    return res.status(500).json({
        message: 'Erro interno do servidor',
    });
};
