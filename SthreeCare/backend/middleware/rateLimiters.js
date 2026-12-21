const rateLimit = require('express-rate-limit');

const make = (windowMs, max, message) =>
  rateLimit({ windowMs, max, standardHeaders: true, legacyHeaders: false, message: { message } });

exports.apiLimiter = make(15 * 60 * 1000, 300, 'Too many requests. Please try again later.');
exports.authLimiter = make(15 * 60 * 1000, 20, 'Too many login attempts. Please try again later.');
exports.chatLimiter = make(60 * 1000, 10, 'You are sending messages too quickly. Please wait a moment.');
