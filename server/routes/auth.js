// server/routes/auth.js
const express  = require('express');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const mongoose = require('mongoose');
const router   = express.Router();

const AdminSchema = new mongoose.Schema({ email: String, password: String });
const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    if (!admin || !(await bcrypt.compare(password, admin.password)))
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
    res.json({ success: true, token });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;
