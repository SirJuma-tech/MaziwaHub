const jwt = require('jsonwebtoken');

const requireLogin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied. Please log in.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token.' });
  }
};

const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden: Insufficient permissions.' });
    }
    next();
  };
};

const checkFarmerOwnership = (req, res, next) => {
  if (req.user.role === 'farmer' && req.user.farmer_no !== req.params.farmerNo) {
    return res.status(403).json({ error: 'Privacy violation: You can only view your own records.' });
  }
  next();
};

module.exports = { requireLogin, allowRoles, checkFarmerOwnership };
