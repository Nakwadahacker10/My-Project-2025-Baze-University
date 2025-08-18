const mongoose = require('mongoose');

const bidSchema = new mongoose.Schema({
  // Procurement Reference
  procurement: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Procurement',
    required: true
  },
  
  // Bidder Information
  bidder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Bid Information
  bidNumber: {
    type: String,
    required: true,
    unique: true
  },
  bidAmount: {
    type: Number,
    required: true
  },
  bidAmountInWords: {
    type: String,
    required: true
  },
  currency: {
    type: String,
    default: 'NGN'
  },
  
  // Bid Security
  bidSecurity: {
    amount: {
      type: Number,
      required: true
    },
    bankName: String,
    bankBranch: String,
    guaranteeNumber: String,
    issueDate: Date,
    expiryDate: Date,
    documentUrl: String
  },
  
  // Technical Proposal
  technicalProposal: {
    score: {
      type: Number,
      default: 0
    },
    maxScore: {
      type: Number,
      default: 70
    },
    evaluationCriteria: [{
      criterion: String,
      score: Number,
      maxScore: Number,
      comments: String,
      evaluatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      evaluatedAt: Date
    }],
    overallComments: String,
    evaluatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    evaluatedAt: Date
  },
  
  // Financial Proposal
  financialProposal: {
    score: {
      type: Number,
      default: 0
    },
    maxScore: {
      type: Number,
      default: 30
    },
    priceAnalysis: {
      lowestBid: Number,
      averageBid: Number,
      priceScore: Number,
      comments: String
    },
    evaluatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    evaluatedAt: Date
  },
  
  // Total Score
  totalScore: {
    type: Number,
    default: 0
  },
  
  // Bid Status
  status: {
    type: String,
    enum: [
      'Draft',
      'Submitted',
      'Under Technical Evaluation',
      'Technically Qualified',
      'Technically Disqualified',
      'Under Financial Evaluation',
      'Financially Qualified',
      'Financially Disqualified',
      'Under Final Evaluation',
      'Recommended for Award',
      'Awarded',
      'Rejected',
      'Withdrawn'
    ],
    default: 'Draft'
  },
  
  // Submission Information
  submittedAt: {
    type: Date,
    default: Date.now
  },
  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  ipAddress: String,
  userAgent: String,
  
  // Documents
  documents: [{
    name: String,
    type: {
      type: String,
      enum: [
        'Technical Proposal',
        'Financial Proposal',
        'Bid Security',
        'Tax Clearance Certificate',
        'CAC Registration',
        'Audited Financial Statement',
        'Bank Reference Letter',
        'Technical Qualification',
        'Pencom Compliance Certificate',
        'ITF Compliance Certificate',
        'NSITF Compliance Certificate',
        'Zamfara State Business Registration',
        'Local Content Certificate',
        'Other'
      ]
    },
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    },
    verified: {
      type: Boolean,
      default: false
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    verifiedAt: Date,
    comments: String
  }],
  
  // Evaluation Results
  evaluationResults: {
    technicalEvaluation: {
      completed: {
        type: Boolean,
        default: false
      },
      completedAt: Date,
      completedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      committeeMembers: [{
        member: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
        },
        role: String,
        signature: String,
        signedAt: Date
      }]
    },
    financialEvaluation: {
      completed: {
        type: Boolean,
        default: false
      },
      completedAt: Date,
      completedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      committeeMembers: [{
        member: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
        },
        role: String,
        signature: String,
        signedAt: Date
      }]
    }
  },
  
  // Comments and Notes
  comments: [{
    comment: String,
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    addedAt: {
      type: Date,
      default: Date.now
    },
    isInternal: {
      type: Boolean,
      default: false
    }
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
    details: String,
    previousStatus: String,
    newStatus: String,
    ipAddress: String
  }]
}, {
  timestamps: true
});

// Indexes for better query performance
bidSchema.index({ procurement: 1, bidder: 1 });
bidSchema.index({ status: 1, submittedAt: -1 });
bidSchema.index({ bidNumber: 1 });
bidSchema.index({ 'technicalProposal.score': -1 });
bidSchema.index({ totalScore: -1 });

// Pre-save middleware to generate bid number
bidSchema.pre('save', function(next) {
  if (this.isNew && !this.bidNumber) {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this.bidNumber = `BID-${timestamp}-${random}`;
  }
  next();
});

// Virtual for formatted bid amount
bidSchema.virtual('formattedBidAmount').get(function() {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: this.currency || 'NGN'
  }).format(this.bidAmount);
});

// Virtual for evaluation status
bidSchema.virtual('evaluationStatus').get(function() {
  if (this.status === 'Technically Disqualified') return 'Disqualified';
  if (this.status === 'Financially Disqualified') return 'Disqualified';
  if (this.status === 'Awarded') return 'Awarded';
  if (this.status === 'Rejected') return 'Rejected';
  if (this.totalScore > 0) return 'Evaluated';
  return 'Pending Evaluation';
});

module.exports = mongoose.model('Bid', bidSchema); 