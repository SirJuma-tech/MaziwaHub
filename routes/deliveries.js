const express = require('express');
const router = express.Router();
const { allowRoles, checkFarmerOwnership } = require('../middleware/auth');
const {
  getAllDeliveries,
  getFarmerDeliveries,
  createDelivery,
  updateDelivery,
  deleteDelivery
} = require('../controllers/deliveryController');

router.get('/', allowRoles('clerk', 'manager'), getAllDeliveries);
router.get('/farmer/:farmerNo', checkFarmerOwnership, getFarmerDeliveries);
router.post('/', allowRoles('clerk'), createDelivery);
router.patch('/:deliveryId', allowRoles('clerk'), updateDelivery);
router.delete('/:deliveryId', allowRoles('clerk'), deleteDelivery);

module.exports = router;
