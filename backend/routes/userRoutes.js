// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/authMiddleWare');
const userController = require('../controllers/userController');

// Route to get a list of all stores (existing code)
router.get('/stores', authenticateToken, userController.getStores);

// Route to submit or modify a rating (new code)
router.post('/ratings', authenticateToken, userController.submitRating);

module.exports = router;