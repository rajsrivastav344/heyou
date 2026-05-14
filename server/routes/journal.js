const express = require('express');
const ctrl    = require('../controllers');
const { protect } = require('../middleware/auth');
const router  = express.Router();
router.get('/', ctrl.getPosts);
router.get('/:slug', ctrl.getPost);
router.post('/', protect, ctrl.createPost);
module.exports = router;
