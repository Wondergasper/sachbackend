module.exports = function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  const payload = {
    success: false,
    error: {
      code: err.code || 'SERVER_ERROR',
      message,
    },
  };
  if (process.env.NODE_ENV !== 'production' && err.stack) {
    payload.error.stack = err.stack;
  }
  return res.status(status).json(payload);
}

