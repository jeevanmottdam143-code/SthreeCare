const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiters');
const c = require('../controllers/authController');

router.post('/register', authLimiter,
  body('name').trim().isLength({ min: 1, max: 60 }).withMessage('Name is required (max 60 characters)'),
  body('email').isEmail().withMessage('Enter a valid email').normalizeEmail(),
  body('password').isLength({ min: 8, max: 100 }).withMessage('Password must be at least 8 characters'),
  validate, c.register);
router.post('/login', authLimiter,
  body('email').isEmail().withMessage('Enter a valid email').normalizeEmail(),
  body('password').isString().notEmpty().withMessage('Password is required'),
  validate, c.login);
router.get('/me', auth, c.me);
router.delete('/account', auth, authLimiter,
  body('password').isString().notEmpty().withMessage('Password is required to delete account'),
  validate, c.deleteAccount);
module.exports = router;
