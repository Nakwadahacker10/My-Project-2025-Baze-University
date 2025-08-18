const express = require('express');
const router = express.Router();  // This creates a router function

// Add your routes
router.get('/', (req, res) => {
  res.send('API Home');
});

// Add this line to use the vendors route
router.use('/admin/vendors', require('./vendors'));

// Make sure to export the router directly
module.exports = router;  // NOT module.exports = { router }