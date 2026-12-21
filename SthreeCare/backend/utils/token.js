const jwt = require('jsonwebtoken');
const { env } = require('../config/env');

exports.signToken = (id) => jwt.sign({ id }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
