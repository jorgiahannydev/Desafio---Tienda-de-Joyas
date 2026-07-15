const errorHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;

  console.error(`[ERROR] ${error.message}`, {
    statusCode,
    details: error.details || null
  });

  res.status(statusCode).json({
    error: error.message || 'Error interno del servidor',
    details: error.details || undefined
  });
};

module.exports = { errorHandler };
