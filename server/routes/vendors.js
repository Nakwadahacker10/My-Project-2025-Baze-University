const express = require('express');
const router = express.Router();
const User = require('../models/user');
const { authenticateToken, hasPermission } = require('../middleware/authMiddleware');

// Test endpoint to check if the route is working
router.get('/test', (req, res) => {
  res.json({ message: 'Vendor routes are working!' });
});

// GET /admin/vendors/pending - List all pending suppliers
router.get('/pending', authenticateToken, hasPermission('users', 'read'), async (req, res) => {
  try {
    console.log('Fetching pending vendors...');
    const pendingVendors = await User.find({ role: 'supplier', status: 'pending' });
    console.log('Found pending vendors:', pendingVendors.length);
    res.json(pendingVendors);
  } catch (err) {
    console.error('Error fetching pending vendors:', err);
    res.status(500).json({ message: 'Failed to fetch pending vendors.' });
  }
});

// GET /admin/vendors/all - List all suppliers (for debugging)
router.get('/all', authenticateToken, hasPermission('users', 'read'), async (req, res) => {
  try {
    console.log('Fetching all vendors...');
    const allVendors = await User.find({ role: 'supplier' });
    console.log('Found all vendors:', allVendors.length);
    res.json(allVendors);
  } catch (err) {
    console.error('Error fetching all vendors:', err);
    res.status(500).json({ message: 'Failed to fetch all vendors.' });
  }
});

// PUT /admin/vendors/:id/approve - Approve a supplier
router.put('/:id/approve', authenticateToken, hasPermission('users', 'manage'), async (req, res) => {
  try {
    const vendor = await User.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'approved',
        approvedBy: req.user._id,
        approvedAt: new Date()
      },
      { new: true }
    );
    if (!vendor) return res.status(404).json({ message: 'Vendor not found.' });
    res.json({ message: 'Vendor approved successfully.', vendor });
  } catch (err) {
    console.error('Error approving vendor:', err);
    res.status(500).json({ message: 'Failed to approve vendor.' });
  }
});

// PUT /admin/vendors/:id/reject - Reject a supplier
router.put('/:id/reject', authenticateToken, hasPermission('users', 'manage'), async (req, res) => {
  try {
    const vendor = await User.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'rejected',
        approvedBy: req.user._id,
        approvedAt: new Date(),
        rejectionReason: req.body.reason || 'No reason provided'
      },
      { new: true }
    );
    if (!vendor) return res.status(404).json({ message: 'Vendor not found.' });
    res.json({ message: 'Vendor rejected successfully.', vendor });
  } catch (err) {
    console.error('Error rejecting vendor:', err);
    res.status(500).json({ message: 'Failed to reject vendor.' });
  }
});

// GET /admin/vendors/:id - Get specific vendor details
router.get('/:id', authenticateToken, hasPermission('users', 'read'), async (req, res) => {
  try {
    const vendor = await User.findById(req.params.id).select('-password');
    if (!vendor) return res.status(404).json({ message: 'Vendor not found.' });
    res.json(vendor);
  } catch (err) {
    console.error('Error fetching vendor:', err);
    res.status(500).json({ message: 'Failed to fetch vendor details.' });
  }
});

module.exports = router; 