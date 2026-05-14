// server/routes/projects.js
const express = require('express');
const ctrl    = require('../controllers');
const { protect } = require('../middleware/auth');
const router  = express.Router();

router.get('/',           ctrl.getProjects);
router.get('/:slug',      ctrl.getProject);
router.post('/',    protect, ctrl.createProject);
router.put('/:id',  protect, ctrl.updateProject);
router.delete('/:id', protect, ctrl.deleteProject);

module.exports = router;
