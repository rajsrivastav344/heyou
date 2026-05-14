const express = require('express');
const ctrl    = require('../controllers');
const { protect } = require('../middleware/auth');
const router  = express.Router();
router.post('/', ctrl.submitContact);
router.get('/', protect, ctrl.getContacts);
module.exports = router;
