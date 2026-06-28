const router = require('express').Router();
const ctrl = require('../controllers/contact.controller');
const admin = require('../middleware/auth.middleware');
router.post('/', ctrl.validate, ctrl.create);
router.get('/', admin, ctrl.list);
router.delete('/:id', admin, ctrl.remove);
module.exports = router;
