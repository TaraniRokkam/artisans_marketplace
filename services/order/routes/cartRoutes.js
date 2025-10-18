const express = require('express');
const cartController = require('../controllers/cartController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All cart routes are protected
router.use(authMiddleware.verifyToken);

router.get('/', cartController.getCart);
router.post('/add', cartController.addToCart);
router.patch('/items/:productId', cartController.updateCartItem);
router.delete('/items/:productId', cartController.removeFromCart);
router.delete('/clear', cartController.clearCart);

module.exports = router;