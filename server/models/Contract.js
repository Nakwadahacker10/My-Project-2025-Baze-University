const mongoose = require('mongoose');

const contractSchema = new mongoose.Schema({
  // Contract Information
  contractNumber: {
    type: String,
    required: true,
    unique: true
  },
  procurement: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Procurement',
    required: true
  },
  awardedBid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bid',
    required: true
  },
  
  // Contractor Information
  contractor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Contract Details
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  contractValue: {
    type: Number,
    required: true
  },
  contractValueInWords: {
    type: String,
    required: true
  },
  currency: {
    type: String,
    default: 'NGN'
  },
  
  // Contract Period
  contractStartDate: {
    type: Date,
    required: true
  },
  contractEndDate: {
    type: Date,
    required: true
  },
  originalDuration: {
    type: Number, // in days
    required: true
  },
  extendedDuration: {
    type: Number, // in days
    default: 0
  },
  
  // Contract Status
  status: {
    type: String,
    enum: [
      'Draft',
      'Pending Signature',
      'Signed',
      'Active',
      'Suspended',
      'Terminated',
      'Completed',
      'Closed'
    ],
    default: 'Draft'
  },
  
  // Contract Terms
  contractTerms: {
    advancePayment: {
      percentage: {
        type: Number,
        default: 0
      },
      amount: {
        type: Number,
        default: 0
      },
      conditions: String
    },
    performanceBond: {
      percentage: {
        type: Number,
        default: 10
      },
      amount: {
        type: Number,
        required: true
      },
      bankName: String,
      guaranteeNumber: String,
      issueDate: Date,
      expiryDate: Date,
      documentUrl: String
    },
    retention: {
      percentage: {
        type: Number,
        default: 5
      },
      conditions: String
    },
    liquidatedDamages: {
      dailyRate: Number,
      maximumPercentage: {
        type: Number,
        default: 10
      }
    },
    paymentTerms: {
      type: String,
      default: 'Payment within 30 days of invoice submission'
    }
  },
  
  // Milestones and Deliverables
  milestones: [{
    name: String,
    description: String,
    dueDate: Date,
    amount: Number,
    percentage: Number,
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Completed', 'Delayed'],
      default: 'Pending'
    },
    completedDate: Date,
    comments: String
  }],
  
  // Contract Modifications
  modifications: [{
    type: {
      type: String,
      enum: ['Variation Order', 'Extension of Time', 'Change in Scope', 'Price Adjustment']
    },
    description: String,
    amount: Number,
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    approvedAt: Date,
    documentUrl: String
  }],
  
  // Payments
  payments: [{
    paymentNumber: String,
    milestone: String,
    amount: Number,
    percentage: Number,
    requestedDate: Date,
    approvedDate: Date,
    paidDate: Date,
    status: {
      type: String,
      enum: ['Requested', 'Approved', 'Paid', 'Rejected'],
      default: 'Requested'
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    paymentMethod: String,
    referenceNumber: String,
    comments: String
  }],
  
  // Performance Monitoring and Implementation Tracking
  performance: {
    // Project Progress
    progressReports: [{
      reportingPeriod: {
        startDate: Date,
        endDate: Date
      },
      physicalProgress: Number,  // Percentage
      financialProgress: Number, // Percentage
      keyActivities: [{
        activity: String,
        status: String,
        completionPercentage: Number
      }],
      challenges: [{
        description: String,
        impact: String,
        mitigationMeasures: String
      }],
      submittedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      submittedDate: Date,
      reviewedBy: [{
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
        },
        comments: String,
        reviewDate: Date
      }]
    }],
    
    // Quality Assurance
    qualityChecks: [{
      inspectionDate: Date,
      inspector: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      category: String,
      findings: String,
      recommendations: String,
      complianceStatus: {
        type: String,
        enum: ['Compliant', 'Minor Non-Compliance', 'Major Non-Compliance']
      },
      followUpRequired: Boolean,
      followUpDate: Date,
      resolution: String
    }],
    
    // Performance Ratings
    ratings: [{
      period: {
        startDate: Date,
        endDate: Date
      },
      categories: {
        quality: {
          score: { type: Number, min: 1, max: 5 },
          comments: String
        },
        timeliness: {
          score: { type: Number, min: 1, max: 5 },
          comments: String
        },
        costControl: {
          score: { type: Number, min: 1, max: 5 },
          comments: String
        },
        communication: {
          score: { type: Number, min: 1, max: 5 },
          comments: String
        },
        documentation: {
          score: { type: Number, min: 1, max: 5 },
          comments: String
        }
      },
      overallScore: Number,
      assessedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      assessmentDate: Date,
      acknowledgement: {
        acknowledgedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
        },
        acknowledgedDate: Date,
        comments: String
      }
    }]
  },
  
  // Asset Disposal Information (if applicable)
  disposal: {
    isDisposable: {
      type: Boolean,
      default: false
    },
    disposalMethod: {
      type: String,
      enum: ['Sale', 'Transfer', 'Donation', 'Destruction', 'Auction']
    },
    disposalReason: String,
    estimatedValue: Number,
    disposalDate: Date,
    approvedBy: [{
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      approvalDate: Date,
      comments: String
    }],
    disposalStatus: {
      type: String,
      enum: ['Planned', 'Approved', 'In Progress', 'Completed', 'Cancelled'],
      default: 'Planned'
    },
    disposalDocuments: [{
      documentType: String,
      url: String,
      uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      uploadDate: Date
    }],
    proceedsAmount: Number,
    proceedsReceiptDate: Date,
    beneficiary: {
      name: String,
      organization: String,
      contactDetails: String
    }
  },
  
  // Contract Documents
  documents: [{
    name: String,
    type: {
      type: String,
      enum: [
        'Contract Agreement',
        'Performance Bond',
        'Advance Payment Bond',
        'Insurance Certificate',
        'Variation Orders',
        'Progress Reports',
        'Completion Certificate',
        'Other'
      ]
    },
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  
  // Signatures
  signatures: {
    contractor: {
      signedBy: String,
      signedAt: Date,
      signatureUrl: String
    },
    government: {
      signedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      signedAt: Date,
      signatureUrl: String
    }
  },
  
  // Approval Chain
  approvals: [{
    level: {
      type: String,
      enum: ['HOD', 'Director', 'Permanent Secretary', 'Commissioner', 'Executive Governor']
    },
    approver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending'
    },
    comments: String,
    approvedAt: Date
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
    newStatus: String
  }]
}, {
  timestamps: true
});

// Indexes for better query performance
contractSchema.index({ contractNumber: 1 });
contractSchema.index({ procurement: 1 });
contractSchema.index({ contractor: 1 });
contractSchema.index({ status: 1 });
contractSchema.index({ contractStartDate: 1, contractEndDate: 1 });

// Pre-save middleware to generate contract number
contractSchema.pre('save', function(next) {
  if (this.isNew && !this.contractNumber) {
    const year = new Date().getFullYear();
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this.contractNumber = `CON-${year}-${timestamp}-${random}`;
  }
  next();
});

// Virtual for contract duration
contractSchema.virtual('duration').get(function() {
  if (this.contractStartDate && this.contractEndDate) {
    const diffTime = Math.abs(this.contractEndDate - this.contractStartDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }
  return 0;
});

// Virtual for formatted contract value
contractSchema.virtual('formattedContractValue').get(function() {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: this.currency || 'NGN'
  }).format(this.contractValue);
});

// Virtual for progress percentage
contractSchema.virtual('progressPercentage').get(function() {
  if (!this.milestones || this.milestones.length === 0) return 0;
  const completedMilestones = this.milestones.filter(m => m.status === 'Completed');
  return (completedMilestones.length / this.milestones.length) * 100;
});

module.exports = mongoose.model('Contract', contractSchema);