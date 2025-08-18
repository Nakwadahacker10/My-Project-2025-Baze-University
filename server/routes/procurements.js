const express = require('express');
const router = express.Router();
const { authenticateToken, hasPermission } = require('../middleware/authMiddleware');
const {
  getAllProcurements,
  getProcurementById,
  createProcurement,
  updateProcurement,
  submitForApproval,
  approveProcurement,
  publishProcurement,
  getPendingApprovals,
  getProcurementStats
} = require('../controllers/procurementController');

// Apply authentication middleware to all routes
router.use(authenticateToken);

// Get all procurements (with filtering and pagination)
router.get('/', getAllProcurements);

// Get procurement statistics
router.get('/stats', getProcurementStats);

// Get procurements pending approval
router.get('/pending-approvals', getPendingApprovals);

// Get single procurement by ID
router.get('/:id', getProcurementById);

// Create new procurement
router.post('/', createProcurement);

// Update procurement
router.put('/:id', updateProcurement);

// Submit procurement for approval
router.post('/:id/submit', submitForApproval);

// Approve/reject procurement
router.post('/:id/approve', approveProcurement);

// Publish procurement
router.post('/:id/publish', publishProcurement);

module.exports = router; 