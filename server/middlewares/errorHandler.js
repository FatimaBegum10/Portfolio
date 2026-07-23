export const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const payload = {
    status: 'error',
    message: err.message || 'Internal server error',
    errors: err.details || undefined
  };

  if (process.env.NODE_ENV === 'development') {
    payload.stack = err.stack;
  }

  res.status(status).json(payload);
};
