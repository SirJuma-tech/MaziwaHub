const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { allowRoles } = require('../middleware/auth');

// Only Clerks or Managers can register new cooperative farmers
router.post('/', allowRoles('clerk', 'manager'), async (req, res) => {
  const { farmer_no, farmer_name, phone } = req.body;
  if (!farmer_no || !farmer_name || !phone) {
    return res.status(400).json({ error: 'Farmer No, Name, and Phone are all required.' });
  }

  try {
    await db.query(
      'INSERT INTO farmers (farmer_no, farmer_name, phone) VALUES (?, ?, ?)',
      [farmer_no.toUpperCase(), farmer_name, phone]
    );
    res.status(201).json({ message: `Farmer ${farmer_name} (${farmer_no.toUpperCase()}) registered!` });
  } catch (err) {
    res.status(400).json({ error: 'Farmer No or Phone already exists.' });
  }
});

module.exports = router;
