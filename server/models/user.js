const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  // Basic Information
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  
  // Role and Access Control
  role: {
    type: String,
    required: true,
    enum: [
      'admin',
      'supplier',
      'government',
      'chief_executive',
      'board_member',
      'permanent_secretary',
      'commissioner',
      'tender_committee_member',
      'bpp_representative',
      'local_govt_hod',
      'local_govt_secretary',
      'local_govt_chairman',
      'procurement_officer',
      'head_of_department',
      'director',
      'governor',
      'evaluator',
      'auditor',
      'legal_officer'
    ],
    default: 'supplier'
  },
  
  // Additional Role Information
  approvalThreshold: {
    type: Number,  // Maximum contract value the user can approve
    default: 0
  },
  
  // Specific Permissions
  permissions: {
    procurement: [{
      type: String,
      enum: ['create', 'read', 'update', 'delete', 'approve', 'publish']
    }],
    contracts: [{
      type: String,
      enum: ['create', 'read', 'update', 'delete', 'approve', 'sign']
    }],
    bids: [{
      type: String,
      enum: ['create', 'read', 'update', 'delete', 'evaluate', 'approve']
    }],
    documents: [{
      type: String,
      enum: ['upload', 'read', 'delete', 'approve']
    }],
    reports: [{
      type: String,
      enum: ['generate', 'read', 'export']
    }]
  },
  
  // Contact Information
  phone: {
    type: String,
    trim: true,
    default: ''
  },
  
  // Company/Organization Information (for suppliers)
  company: {
    type: String,
    trim: true,
    default: ''
  },
  
  // Department and Position (for government)
  department: {
    type: String,
    trim: true,
    default: ''
  },
  position: {
    type: String,
    trim: true,
    default: ''
  },
  
  // Status
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  }
}, {
  timestamps: true
});

// Indexes for better query performance
UserSchema.index({ email: 1 });
UserSchema.index({ role: 1 });

// Virtual for full name
UserSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`.trim();
});

module.exports = mongoose.model('User', UserSchema);
