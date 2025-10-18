const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.post('/register', userController.register);
router.post('/login', userController.login);
router.get('/artisans', userController.getAllArtisans);
router.get('/:id', userController.getUserById);

// Protected routes
router.use(authMiddleware.protect);
router.get('/profile/me', userController.getProfile);
router.patch('/profile/update', userController.updateProfile);

module.exports = router;