const express = require('express');
const productController = require('../controllers/productController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProduct);
router.get('/category/:category', productController.getProductsByCategory);
router.get('/artisan/:artisanId', productController.getArtisanProducts);

// Protected routes - only authenticated artisans can access
router.use(authMiddleware.verifyToken);

router.post('/', productController.createProduct);
router.patch('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);
router.patch('/:id/stock', productController.updateStock);

module.exports = router;