const router = require('express').Router();
const ctrl = require('../controllers/resume.controller');
const admin = require('../middleware/auth.middleware');
router.get('/', ctrl.get);
router.put('/', admin, ctrl.update);
module.exports = router;
