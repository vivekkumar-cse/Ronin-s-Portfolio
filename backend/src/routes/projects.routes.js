const router = require('express').Router();
const ctrl = require('../controllers/projects.controller');
const admin = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

router.get('/', ctrl.list);
router.post('/upload', admin, upload.single('image'), ctrl.upload);
router.get('/:id', ctrl.get);
router.post('/', admin, ctrl.create);
router.put('/:id', admin, ctrl.update);
router.delete('/:id', admin, ctrl.remove);

module.exports = router;
