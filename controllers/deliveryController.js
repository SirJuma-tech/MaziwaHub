const db = require('../config/db');

const getAllDeliveries = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT d.delivery_id, d.delivery_date, d.farmer_no, f.farmer_name, c.centre_name, d.litres, (d.litres * c.rate) AS amount
      FROM deliveries d
      JOIN farmers f ON d.farmer_no = f.farmer_no
      JOIN centres c ON d.centre_id = c.centre_id
      ORDER BY d.delivery_date DESC
    `);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load deliveries' });
  }
};

const getFarmerDeliveries = async (req, res) => {
  const { farmerNo } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const offset = (page - 1) * limit;

  try {
    const [rows] = await db.query(
      `SELECT d.delivery_id, DATE_FORMAT(d.delivery_date, '%Y-%m-%d') AS delivery_date, c.centre_name, d.litres, (d.litres * c.rate) AS amount
       FROM deliveries d
       JOIN centres c ON d.centre_id = c.centre_id
       WHERE d.farmer_no = ?
       ORDER BY d.delivery_date DESC
       LIMIT ? OFFSET ?`,
      [farmerNo, limit, offset]
    );
    res.status(200).json({ page, limit, deliveries: rows });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch farmer deliveries' });
  }
};

const createDelivery = async (req, res) => {
  const { delivery_id, delivery_date, farmer_no, centre_id, litres } = req.body;
  if (!delivery_id || !delivery_date || !farmer_no || !centre_id || !litres || Number(litres) <= 0) {
    return res.status(400).json({ error: 'All fields are required and litres must be greater than 0.' });
  }

  try {
    await db.query(
      'INSERT INTO deliveries (delivery_id, delivery_date, farmer_no, centre_id, litres) VALUES (?, ?, ?, ?, ?)',
      [delivery_id, delivery_date, farmer_no, centre_id, litres]
    );
    res.status(201).json({ message: 'Delivery recorded successfully' });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(404).json({ error: 'Farmer or collection centre does not exist.' });
    }
    res.status(400).json({ error: err.message });
  }
};

const updateDelivery = async (req, res) => {
  const { deliveryId } = req.params;
  const { litres } = req.body;
  if (!litres || Number(litres) <= 0) {
    return res.status(400).json({ error: 'Litres must be greater than 0.' });
  }

  try {
    const [result] = await db.query('UPDATE deliveries SET litres = ? WHERE delivery_id = ?', [litres, deliveryId]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Delivery not found.' });
    res.status(200).json({ message: 'Delivery updated successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update delivery' });
  }
};

const deleteDelivery = async (req, res) => {
  const { deliveryId } = req.params;
  try {
    const [result] = await db.query('DELETE FROM deliveries WHERE delivery_id = ?', [deliveryId]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Delivery not found.' });
    res.status(200).json({ message: 'Delivery deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete delivery' });
  }
};

module.exports = { getAllDeliveries, getFarmerDeliveries, createDelivery, updateDelivery, deleteDelivery };
