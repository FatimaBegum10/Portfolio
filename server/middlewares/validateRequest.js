export const validateRequest = (schema) => (req, res, next) => {
  const { error } = schema.validate({
    body: req.body,
    params: req.params,
    query: req.query
  }, { abortEarly: false, allowUnknown: true });

  if (error) {
    const details = error.details.map((detail) => ({
      message: detail.message,
      path: detail.path.join('.')
    }));

    return next({ status: 400, message: 'Validation failed', details });
  }

  req.validated = {
    body: req.body,
    params: req.params,
    query: req.query
  };
  next();
};
