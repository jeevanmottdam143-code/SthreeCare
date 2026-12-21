const router = require('express').Router();
const { body, param } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const c = require('../controllers/periodController');

const rules = (required) => [
  body('startDate')[required ? 'exists' : 'optional']().isISO8601().withMessage('Valid start date required').toDate(),
  body('endDate').optional({ values: 'falsy' }).isISO8601().withMessage('Valid end date required').toDate(),
  body('flow').optional().isIn(['light', 'medium', 'heavy', '']).withMessage('Invalid flow'),
  body('notes').optional().isString().isLength({ max: 500 }).withMessage('Notes too long (max 500)'),
];
router.use(auth);
router.get('/', c.list);
router.post('/', rules(true), validate, c.create);
router.put('/:id', param('id').isMongoId().withMessage('Invalid id'), rules(false), validate, c.update);
router.delete('/:id', param('id').isMongoId().withMessage('Invalid id'), validate, c.remove);
module.exports = router;
