const express = require('express');
const router = express.Router();
const contractController = require('../controllers/contractController');
const { authenticateToken, hasPermission } = require('../middleware/authMiddleware');

// Get all contracts (role-based access)
router.get('/', authenticateToken, contractController.getAllContracts);

// Create new contract (only procurement officers and admins)
router.post('/', authenticateToken, hasPermission('contracts', 'create'), contractController.createContract);

// Get all procurements (role-based access)
router.get('/procurements', authenticateToken, contractController.getAllProcurements);

// Create new procurement (only procurement officers and admins)
router.post('/procurements', authenticateToken, hasPermission('procurements', 'create'), contractController.createProcurement);

// Get procurement by ID
router.get('/procurements/:id', authenticateToken, contractController.getProcurementById);

// Update procurement status (only authorized roles)
router.put('/procurements/:id/status', authenticateToken, hasPermission('procurements', 'update'), contractController.updateProcurementStatus);

module.exports = router;
