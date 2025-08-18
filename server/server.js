require('dotenv').config();  // Load .env variables first

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/APMS', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Simple health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/procurements', require('./routes/procurements'));
app.use('/api/bids', require('./routes/bids'));
app.use('/api/contracts', require('./routes/contracts'));
app.use('/api/vendors', require('./routes/vendors'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api', require('./routes/index')); // Add the main routes index
const supplierDashboardRoutes = require('./routes/supplierDashboard');

// Add the routes
app.use('/api/supplier', supplierDashboardRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📋 Procurements API: http://localhost:${PORT}/api/procurements`);
  console.log(`🔗 Supplier API: http://localhost:${PORT}/api/supplier`);
  console.log(`📋 Bids API: http://localhost:${PORT}/api/bids`);
  console.log(`🏢 Vendors API: http://localhost:${PORT}/api/vendors`);
  console.log(`📄 Contracts API: http://localhost:${PORT}/api/contracts`);
});