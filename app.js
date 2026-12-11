const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const deliveryRoutes = require('./routes/deliveries');
const reportRoutes = require('./routes/reports');
const uploadRoutes = require('./routes/uploads');
const farmerRoutes = require('./routes/farmers'); // <-- 1. Add this line here
const { requireLogin } = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/deliveries', requireLogin, deliveryRoutes);
app.use('/api/reports', requireLogin, reportRoutes);
app.use('/api/uploads', requireLogin, uploadRoutes);
app.use('/api/farmers', requireLogin, farmerRoutes); // <-- 2. Add this line here

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`MaziwaHub running at http://localhost:${PORT}`));
}

module.exports = app;
