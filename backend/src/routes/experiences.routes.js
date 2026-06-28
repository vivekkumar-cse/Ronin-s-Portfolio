const router = require('express').Router();
router.get('/', require('../controllers/experiences.controller').list);
module.exports = router;
