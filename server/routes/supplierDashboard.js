const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/authMiddleware');
const supplierDashboardController = require('../controllers/supplierDashboardController');

// Get supplier dashboard statistics
router.get('/stats', authenticateToken, supplierDashboardController.getStats);

// Get recent activity
router.get('/activity', authenticateToken, supplierDashboardController.getActivity);

// Get notifications
router.get('/notifications', authenticateToken, supplierDashboardController.getNotifications);

// Get upcoming deadlines
router.get('/deadlines', authenticateToken, supplierDashboardController.getDeadlines);

module.exports = router; 