const express = require('express');
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All order routes are protected
router.use(authMiddleware.verifyToken);

// Customer routes
router.post('/', orderController.createOrder);
router.get('/my-orders', orderController.getCustomerOrders);
router.get('/:id', orderController.getOrder);
router.patch('/:id/cancel', orderController.cancelOrder);

// Artisan routes
router.get('/artisan/orders', orderController.getArtisanOrders);
router.patch('/:id/status', orderController.updateOrderStatus);

module.exports = router;