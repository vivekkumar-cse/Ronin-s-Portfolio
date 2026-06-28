const router = require('express').Router();
router.get('/', require('../controllers/skills.controller').list);
module.exports = router;
