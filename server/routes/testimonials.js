const express = require('express');
const ctrl    = require('../controllers');
const { protect } = require('../middleware/auth');
const router  = express.Router();
router.get('/', ctrl.getTestimonials);
router.post('/', protect, ctrl.createTestimonial);
module.exports = router;
