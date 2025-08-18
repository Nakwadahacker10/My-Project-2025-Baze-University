const mongoose = require('mongoose');

const procurementSchema = new mongoose.Schema({
  // Basic Information
  title: { 
    type: String, 
    required: true,
    trim: true
  },
  description: { 
    type: String, 
    required: true 
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Works', 'Goods', 'Services', 'Consultancy', 
      'Healthcare', 'Infrastructure', 'Agriculture', 
      'Energy', 'Education', 'Water & Sanitation', 
      'Transportation', 'Security', 'Information Technology', 
      'Environmental Services'
    ]
  },
  procurementType: {
    type: String,
    required: true,
    enum: ['Open Competitive Bidding', 'Selective Bidding', 'Direct Procurement', 'Emergency Procurement', 'Restricted Bidding']
  },
  
  // Financial Information
  estimatedBudget: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'NGN'
  },
  bidSecurity: {
    type: Number,
    required: true
  },
  bidSecurityPercentage: {
    type: Number,
    default: 2.5 // 2.5% of estimated budget
  },
  
  // Location and Timeline
  projectLocation: {
    type: String,
    required: true
  },
  localGovernmentArea: {
    type: String,
    required: true
  },
  publicationDate: {
    type: Date,
    default: Date.now
  },
  preBidMeetingDate: {
    type: Date
  },
  bidSubmissionDeadline: {
    type: Date,
    required: true
  },
  bidOpeningDate: {
    type: Date,
    required: true
  },
  evaluationStartDate: {
    type: Date
  },
  evaluationEndDate: {
    type: Date
  },
  contractAwardDate: {
    type: Date
  },
  contractStartDate: {
    type: Date
  },
  contractEndDate: {
    type: Date
  },
  
  // Procurement Process Status
  status: {
    type: String,
    required: true,
    enum: [
      'Draft',
      'Submitted for Approval',
      'Approved for Publication',
      'Published',
      'Pre-Bid Meeting Scheduled',
      'Bid Submission Open',
      'Bid Submission Closed',
      'Bid Opening Scheduled',
      'Bid Opening Completed',
      'Technical Evaluation',
      'Financial Evaluation',
      'Evaluation Completed',
      'Submitted for Award Approval',
      'Award Approved',
      'Contract Awarded',
      'Contract Signed',
      'Contract in Progress',
      'Contract Completed',
      'Cancelled',
      'Suspended'
    ],
    default: 'Draft'
  },
  
  // Contract Category and Thresholds based on Zamfara State Guidelines
  contractCategory: {
    type: String,
    required: true,
    enum: [
      'Category One - Up to N500,000',
      'Category Two - Up to N1,000,000',
      'Category Three - Up to N5,000,000',
      'Category Four - Up to N20,000,000',
      'Category Five - Up to N100,000,000',
      'Category Six - Above N100,000,000',
      'Category Seven - Special Projects'
    ]
  },
  
  // BPP Compliance Review
  complianceReview: {
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Compliant', 'Non-Compliant'],
      default: 'Pending'
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reviewDate: Date,
    findings: [{
      category: {
        type: String,
        enum: ['Process', 'Winner Selection', 'Cost', 'Documentation']
      },
      description: String,
      severity: {
        type: String,
        enum: ['Low', 'Medium', 'High']
      },
      recommendation: String,
      status: {
        type: String,
        enum: ['Open', 'Resolved', 'Waived'],
        default: 'Open'
      }
    }],
    certificateNumber: String,
    certificateIssuedDate: Date,
    certificateValidUntil: Date
  },
  
  // Right of Reply
  rightOfReply: [{
    issue: String,
    raisedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    raisedDate: Date,
    response: String,
    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    responseDate: Date,
    status: {
      type: String,
      enum: ['Open', 'Responded', 'Resolved', 'Escalated'],
      default: 'Open'
    },
    resolution: String,
    resolutionDate: Date
  }],
  
  // Transparency and Publication
  publicationDetails: {
    isPublished: {
      type: Boolean,
      default: false
    },
    publishedDate: Date,
    publishedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    publicationChannels: [{
      channel: String,  // e.g., 'State Website', 'National Newspaper', 'Local Newspaper'
      publicationDate: Date,
      referenceNumber: String,
      url: String
    }]
  },
  
  // Approval Chain based on Zamfara State structure
  approvals: [{
    level: {
      type: String,
      enum: ['HOD', 'Director', 'Permanent Secretary', 'Commissioner', 'Executive Governor', 'SEC', 'FGPC']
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
    approvedAt: Date,
    required: {
      type: Boolean,
      default: true
    }
  }],
  
  // Evaluation Committee
  evaluationCommittee: [{
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    role: {
      type: String,
      enum: ['Chairman', 'Secretary', 'Technical Member', 'Financial Member', 'Legal Member']
    },
    assignedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Required Documents as per Zamfara State requirements
  requiredDocuments: [{
    name: String,
    mandatory: {
      type: Boolean,
      default: true
    },
    description: String
  }],
  
  // Technical Specifications
  technicalSpecifications: {
    type: String
  },
  
  // Evaluation Criteria
  evaluationCriteria: {
    technicalWeight: {
      type: Number,
      default: 70
    },
    financialWeight: {
      type: Number,
      default: 30
    },
    technicalCriteria: [{
      criterion: String,
      weight: Number,
      description: String
    }]
  },
  
  // Bids
  bids: [{
    bidder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    bidAmount: Number,
    technicalScore: Number,
    financialScore: Number,
    totalScore: Number,
    status: {
      type: String,
      enum: ['Submitted', 'Under Evaluation', 'Technically Qualified', 'Technically Disqualified', 'Financially Qualified', 'Financially Disqualified', 'Awarded', 'Rejected'],
      default: 'Submitted'
    },
    submittedAt: {
      type: Date,
      default: Date.now
    },
    documents: [{
      name: String,
      url: String,
      uploadedAt: Date
    }],
    evaluationComments: String,
    // Bid bond information as required by Zamfara State
    bidBond: {
      amount: Number,
      bank: String,
      bondNumber: String,
      expiryDate: Date,
      submitted: {
        type: Boolean,
        default: false
      }
    }
  }],
  
  // Award Information
  awardedBid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bid'
  },
  awardedAmount: Number,
  awardedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  // Contract Information
  contractNumber: String,
  contractValue: Number,
  contractTerms: String,
  performanceBond: Number,
  advancePayment: Number,
  
  // Created and Updated
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  department: {
    type: String,
    required: true
  },
  ministry: {
    type: String,
    default: 'Ministry of Works, Zamfara State'
  },
  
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
procurementSchema.index({ status: 1, publicationDate: -1 });
procurementSchema.index({ category: 1, status: 1 });
procurementSchema.index({ 'bids.bidder': 1 });
procurementSchema.index({ awardedTo: 1 });

module.exports = mongoose.model('Procurement', procurementSchema);