const { errorResponse } = require('../../utils/response');

const errorHandler = (err, req, res, next) => {
  console.error(err);

  return errorResponse(
    res,
    err.message || 'Error interno del servidor',
    err.statusCode || 500
  );
};

module.exports = errorHandler;