const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/farmer-totals', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT f.farmer_no, f.farmer_name, SUM(d.litres) AS total_litres, SUM(d.litres * c.rate) AS total_amount
      FROM deliveries d
      JOIN farmers f ON d.farmer_no = f.farmer_no
      JOIN centres c ON d.centre_id = c.centre_id
      WHERE d.delivery_date BETWEEN '2026-10-01' AND '2026-10-31'
      GROUP BY f.farmer_no, f.farmer_name
    `);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database query failed' });
  }
});

module.exports = router;
