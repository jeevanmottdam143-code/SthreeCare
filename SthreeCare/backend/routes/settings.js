const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const c = require('../controllers/settingsController');

router.use(auth);
router.get('/', c.get);
router.put('/',
  body('language').optional().isIn(['en', 'te']).withMessage('Language must be en or te'),
  body('voiceEnabled').optional().isBoolean().withMessage('voiceEnabled must be boolean'),
  body('defaultCycleLength').optional().isInt({ min: 15, max: 60 }).withMessage('Cycle length must be 15-60').toInt(),
  validate, c.update);
module.exports = router;
