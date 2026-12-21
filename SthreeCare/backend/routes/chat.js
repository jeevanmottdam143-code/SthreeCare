const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const { chatLimiter } = require('../middleware/rateLimiters');
const c = require('../controllers/chatController');

router.post('/', auth, chatLimiter,
  body('message').isString().trim().isLength({ min: 1, max: 1000 }).withMessage('Message must be 1-1000 characters'),
  body('language').optional().isIn(['en', 'te']).withMessage('Language must be en or te'),
  body('history').optional().isArray({ max: 20 }).withMessage('Invalid history'),
  validate, c.chat);
module.exports = router;
