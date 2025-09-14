// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleWare');
// You will create this controller later
const adminController = require('../controllers/adminController'); 

// This route requires authentication and only allows system_administrator
router.post('/add-user',authenticateToken,authorizeRole('system_administrator'),adminController.addUser);

router.post('/add-store', authenticateToken, authorizeRole('system_administrator'), adminController.addStore);
// Route to get dashboard metrics
router.get('/dashboard-metrics', authenticateToken, authorizeRole('system_administrator'), adminController.getDashboardMetrics);

// Route to get a list of users
router.get('/users', authenticateToken, authorizeRole('system_administrator'), adminController.getUsers);

// Route to get a list of stores
router.get('/stores', authenticateToken, authorizeRole('system_administrator'), adminController.getStores);
// Route to get details of a single store
router.get('/stores/:id', authenticateToken, authorizeRole('system_administrator'), adminController.getStoreDetails);

module.exports = router;