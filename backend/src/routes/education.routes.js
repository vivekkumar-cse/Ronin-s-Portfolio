const router = require('express').Router();
router.get('/', require('../controllers/education.controller').list);
module.exports = router;
