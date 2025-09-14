// routes/storeOwnerRoutes.js
const express = require('express');
const router = express.Router();
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleWare');
const storeOwnerController = require('../controllers/storeOwnerController');

router.get(
    '/dashboard',
    authenticateToken,
    authorizeRole('store_owner'),
    storeOwnerController.getStoreDashboard
);

module.exports = router;