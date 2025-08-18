const mongoose = require('mongoose');

const securitySchema = new mongoose.Schema({
  // Basic Information
  type: {
    type: String,
    required: true,
    enum: ['Bid Security', 'Performance Guarantee']
  },
  procurement: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Procurement',
    required: true
  },
  contractor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Security Details
  amount: {
    type: Number,
    required: true
  },
  percentage: {
    type: Number,
    required: true,
    validate: {
      validator: function(v) {
        return this.type === 'Bid Security' ? v === 2 : v === 10; // 2% for bid security, 10% for performance guarantee
      },
      message: props => `${props.value}% is not valid for ${props.type}!`
    }
  },
  currency: {
    type: String,
    default: 'NGN'
  },
  
  // Bank Information
  bank: {
    name: {
      type: String,
      required: true
    },
    branch: String,
    contactPerson: String,
    contactEmail: String,
    contactPhone: String
  },
  
  // Security Instrument Details
  instrumentType: {
    type: String,
    required: true,
    enum: ['Bank Guarantee', 'Insurance Bond', 'Treasury Bill', 'Bank Draft']
  },
  instrumentNumber: {
    type: String,
    required: true
  },
  issueDate: {
    type: Date,
    required: true
  },
  expiryDate: {
    type: Date,
    required: true
  },
  
  // Verification and Status
  status: {
    type: String,
    enum: ['Pending Verification', 'Valid', 'Invalid', 'Expired', 'Released', 'Called'],
    default: 'Pending Verification'
  },
  verificationStatus: {
    verified: {
      type: Boolean,
      default: false
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    verificationDate: Date,
    verificationMethod: String,
    verificationRemarks: String
  },
  
  // Document Management
  documents: [{
    type: {
      type: String,
      enum: ['Security Instrument', 'Bank Confirmation', 'Verification Report', 'Release Document']
    },
    url: String,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    uploadDate: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Release Information
  release: {
    requested: {
      type: Boolean,
      default: false
    },
    requestDate: Date,
    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    approved: {
      type: Boolean,
      default: false
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    approvalDate: Date,
    releaseDate: Date,
    releaseRemarks: String
  },
  
  // Claims/Calls on Security
  claims: [{
    reason: String,
    amount: Number,
    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    requestDate: Date,
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Settled'],
      default: 'Pending'
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    approvalDate: Date,
    settlementDate: Date,
    settlementAmount: Number,
    documents: [{
      type: String,
      url: String,
      uploadDate: Date
    }]
  }],
  
  // Audit Trail
  auditTrail: [{
    action: String,
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    performedAt: {
      type: Date,
      default: Date.now
    },
    details: String
  }]
}, {
  timestamps: true
});

// Indexes for better query performance
securitySchema.index({ type: 1, procurement: 1, contractor: 1 });
securitySchema.index({ status: 1 });
securitySchema.index({ expiryDate: 1 });

// Virtual for remaining validity period in days
securitySchema.virtual('remainingValidity').get(function() {
  if (!this.expiryDate) return 0;
  const today = new Date();
  const diffTime = Math.abs(this.expiryDate - today);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// Virtual for formatted amount
securitySchema.virtual('formattedAmount').get(function() {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: this.currency
  }).format(this.amount);
});

module.exports = mongoose.model('Security', securitySchema);