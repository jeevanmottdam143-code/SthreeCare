const { validationResult } = require('express-validator');

module.exports = function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();
  res.status(400).json({
    message: result.array()[0].msg,
    errors: result.array().map((e) => ({ field: e.path, message: e.msg })),
  });
};
