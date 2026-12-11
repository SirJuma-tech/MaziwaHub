const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

router.post('/register', async (req, res) => {
  const { phone, password, role, farmer_no } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await db.query(
      'INSERT INTO users (phone, password, role, farmer_no) VALUES (?, ?, ?, ?)',
      [phone, hashedPassword, role, farmer_no || null]
    );
    res.status(201).json({ message: 'User registered securely' });
  } catch (err) {
    res.status(400).json({ error: 'Registration failed or phone already exists' });
  }
});

router.post('/login', async (req, res) => {
  const { phone, password } = req.body;
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE phone = ?', [phone]);
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Wrong phone or password' });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Wrong phone or password' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, farmer_no: user.farmer_no },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      token,
      user: { id: user.id, phone: user.phone, role: user.role, farmer_no: user.farmer_no }
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error during login' });
  }
});

module.exports = router;
