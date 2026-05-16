const express = require('express');
const { protect } = require('../middleware/auth');
const { createOrder, getOrders } = require('../controllers/orderController');
const router = express.Router();

router.post('/', protect, createOrder);
router.get('/', protect, getOrders);

module.exports = router;
