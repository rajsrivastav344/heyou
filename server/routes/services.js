// services
const express = require('express');
const ctrl    = require('../controllers');
const { protect } = require('../middleware/auth');

const s = express.Router();
s.get('/', ctrl.getServices);
s.post('/', protect, ctrl.createService);
module.exports = s;
