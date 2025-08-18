const mongoose = require('mongoose');

const procurementPlanSchema = new mongoose.Schema({
  // Basic Information
  year: {
    type: Number,
    required: true
  },
  quarter: {
    type: Number,
    required: true,
    min: 1,
    max: 4
  },
  department: {
    type: String,
    required: true
  },
  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Budget Information
  totalBudget: {
    type: Number,
    required: true
  },
  appropriationLawReference: {
    lawNumber: String,
    approvalDate: Date,
    documentUrl: String
  },
  
  // Planned Procurements
  plannedProcurements: [{
    title: {
      type: String,
      required: true
    },
    description: String,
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
    estimatedCost: {
      type: Number,
      required: true
    },
    procurementMethod: {
      type: String,
      required: true,
      enum: ['Open Competitive Bidding', 'Selective Bidding', 'Direct Procurement', 'Emergency Procurement', 'Restricted Bidding']
    },
    plannedStartDate: Date,
    expectedCompletionDate: Date,
    priority: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium'
    },
    status: {
      type: String,
      enum: ['Planned', 'In Progress', 'Completed', 'Cancelled', 'Deferred'],
      default: 'Planned'
    },
    budgetLineItem: String,
    justification: String
  }],
  
  // Approval Status
  status: {
    type: String,
    enum: ['Draft', 'Submitted', 'Under Review', 'Approved', 'Rejected', 'Revised'],
    default: 'Draft'
  },
  
  // Approval Chain
  approvals: [{
    level: {
      type: String,
      enum: ['Department Head', 'Finance', 'Planning', 'Executive'],
      required: true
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
    date: Date
  }],
  
  // Budget Performance Tracking
  performance: {
    actualSpent: {
      type: Number,
      default: 0
    },
    variance: {
      type: Number,
      default: 0
    },
    completedProcurements: {
      type: Number,
      default: 0
    },
    inProgressProcurements: {
      type: Number,
      default: 0
    },
    delayedProcurements: {
      type: Number,
      default: 0
    },
    savings: {
      type: Number,
      default: 0
    }
  },
  
  // Revision History
  revisions: [{
    revisedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    revisionDate: {
      type: Date,
      default: Date.now
    },
    changes: [{
      field: String,
      oldValue: mongoose.Schema.Types.Mixed,
      newValue: mongoose.Schema.Types.Mixed,
      reason: String
    }]
  }],
  
  // Supporting Documents
  documents: [{
    title: String,
    type: {
      type: String,
      enum: ['Budget Document', 'Approval Letter', 'Supporting Analysis', 'Other']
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
  }]
}, {
  timestamps: true
});

// Indexes for better query performance
procurementPlanSchema.index({ year: 1, quarter: 1, department: 1 }, { unique: true });
procurementPlanSchema.index({ status: 1 });
procurementPlanSchema.index({ 'plannedProcurements.category': 1 });

// Virtual for budget utilization percentage
procurementPlanSchema.virtual('budgetUtilization').get(function() {
  if (!this.totalBudget || this.totalBudget === 0) return 0;
  return (this.performance.actualSpent / this.totalBudget) * 100;
});

module.exports = mongoose.model('ProcurementPlan', procurementPlanSchema);