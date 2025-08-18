const Procurement = require('../models/Procurement');
const User = require('../models/user');
const { hasPermission } = require('../middleware/authMiddleware');

// Get all procurements with filtering and pagination
const getAllProcurements = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      status, 
      category, 
      department,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const query = {};

    // Apply filters
    if (status) query.status = status;
    if (category) query.category = category;
    if (department) query.department = department;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { projectLocation: { $regex: search, $options: 'i' } }
      ];
    }

    // Check user permissions
    const user = req.user;
    if (user.role === 'supplier') {
      // Suppliers can only see published procurements
      query.status = { $in: ['Published', 'Bid Submission Open', 'Bid Submission Closed'] };
    } else if (user.role === 'evaluator') {
      // Evaluators can see procurements in evaluation stages
      query.status = { $in: ['Technical Evaluation', 'Financial Evaluation', 'Evaluation Completed'] };
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const procurements = await Procurement.find(query)
      .populate('createdBy', 'firstName lastName email')
      .populate('awardedTo', 'firstName lastName companyName')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Procurement.countDocuments(query);

    res.json({
      procurements,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Error fetching procurements:', error);
    res.status(500).json({ error: 'Failed to fetch procurements' });
  }
};

// Get single procurement by ID
const getProcurementById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    const procurement = await Procurement.findById(id)
      .populate('createdBy', 'firstName lastName email department')
      .populate('awardedTo', 'firstName lastName companyName')
      .populate('bids.bidder', 'firstName lastName companyName email')
      .populate('evaluationCommittee.member', 'firstName lastName email role')
      .populate('approvals.approver', 'firstName lastName email role');

    if (!procurement) {
      return res.status(404).json({ error: 'Procurement not found' });
    }

    // Check access permissions
    if (user.role === 'supplier' && !['Published', 'Bid Submission Open', 'Bid Submission Closed'].includes(procurement.status)) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json(procurement);
  } catch (error) {
    console.error('Error fetching procurement:', error);
    res.status(500).json({ error: 'Failed to fetch procurement' });
  }
};

// Create new procurement
const createProcurement = async (req, res) => {
  try {
    const user = req.user;
    
    // Check permissions
    if (!hasPermission(user, 'procurements', 'create')) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    const procurementData = {
      ...req.body,
      createdBy: user._id,
      department: user.department || req.body.department,
      status: 'Draft'
    };

    // Determine contract category based on budget as per Zamfara State guidelines
    const estimatedBudget = procurementData.estimatedBudget;
    procurementData.contractCategory = determineContractCategory(estimatedBudget);
    
    // Set up approval chain based on contract category
    procurementData.approvals = setupApprovalChain(procurementData.contractCategory);

    // Calculate bid security (2.5% of estimated budget as per guidelines)
    procurementData.bidSecurity = (estimatedBudget * procurementData.bidSecurityPercentage) / 100;

    // Set required documents based on Zamfara State requirements
    procurementData.requiredDocuments = getRequiredDocuments(procurementData.category, estimatedBudget);

    const procurement = new Procurement(procurementData);
    await procurement.save();

    // Add to audit trail
    procurement.auditTrail.push({
      action: 'Procurement Created',
      performedBy: user._id,
      details: 'New procurement created',
      newStatus: 'Draft'
    });
    await procurement.save();

    res.status(201).json(procurement);
  } catch (error) {
    console.error('Error creating procurement:', error);
    res.status(500).json({ error: 'Failed to create procurement' });
  }
};

// Update procurement
const updateProcurement = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;
    const updateData = req.body;

    const procurement = await Procurement.findById(id);
    if (!procurement) {
      return res.status(404).json({ error: 'Procurement not found' });
    }

    // Check permissions
    if (!hasPermission(user, 'procurements', 'update') && procurement.createdBy.toString() !== user._id.toString()) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    // Only allow updates if procurement is in draft or submitted for approval
    if (!['Draft', 'Submitted for Approval'].includes(procurement.status)) {
      return res.status(400).json({ error: 'Cannot update procurement in current status' });
    }

    const previousStatus = procurement.status;
    
    // Update procurement
    Object.assign(procurement, updateData);
    await procurement.save();

    // Add to audit trail
    procurement.auditTrail.push({
      action: 'Procurement Updated',
      performedBy: user._id,
      details: 'Procurement details updated',
      previousStatus,
      newStatus: procurement.status
    });
    await procurement.save();

    res.json(procurement);
  } catch (error) {
    console.error('Error updating procurement:', error);
    res.status(500).json({ error: 'Failed to update procurement' });
  }
};

// Submit procurement for approval
const submitForApproval = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    const procurement = await Procurement.findById(id);
    if (!procurement) {
      return res.status(404).json({ error: 'Procurement not found' });
    }

    // Check permissions
    if (!hasPermission(user, 'procurements', 'submit') && procurement.createdBy.toString() !== user._id.toString()) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    if (procurement.status !== 'Draft') {
      return res.status(400).json({ error: 'Only draft procurements can be submitted for approval' });
    }

    procurement.status = 'Submitted for Approval';
    
    // Add to audit trail
    procurement.auditTrail.push({
      action: 'Submitted for Approval',
      performedBy: user._id,
      details: 'Procurement submitted for approval',
      previousStatus: 'Draft',
      newStatus: 'Submitted for Approval'
    });

    await procurement.save();
    res.json(procurement);
  } catch (error) {
    console.error('Error submitting procurement:', error);
    res.status(500).json({ error: 'Failed to submit procurement' });
  }
};

// Approve procurement
const approveProcurement = async (req, res) => {
  try {
    const { id } = req.params;
    const { approvalLevel, comments, action } = req.body;
    const user = req.user;

    const procurement = await Procurement.findById(id);
    if (!procurement) {
      return res.status(404).json({ error: 'Procurement not found' });
    }

    // Check if user can approve at this level
    const userApprovalLevel = getUserApprovalLevel(user.role);
    if (userApprovalLevel !== approvalLevel) {
      return res.status(403).json({ error: 'You can only approve at your level' });
    }

    // Find the approval in the chain
    const approval = procurement.approvals.find(a => a.level === approvalLevel);
    if (!approval) {
      return res.status(400).json({ error: 'Invalid approval level' });
    }

    if (approval.status !== 'Pending') {
      return res.status(400).json({ error: 'Approval already processed' });
    }

    if (action === 'reject') {
      approval.status = 'Rejected';
      approval.comments = comments;
      approval.approvedAt = new Date();
      approval.approver = user._id;
      
      procurement.status = 'Rejected';
      
      procurement.auditTrail.push({
        action: 'Procurement Rejected',
        performedBy: user._id,
        details: `Rejected at ${approvalLevel} level: ${comments}`,
        previousStatus: 'Submitted for Approval',
        newStatus: 'Rejected'
      });
    } else {
      approval.status = 'Approved';
      approval.comments = comments;
      approval.approvedAt = new Date();
      approval.approver = user._id;

      // Check if all required approvals are complete
      const allApproved = procurement.approvals.every(a => a.status === 'Approved');
      
      if (allApproved) {
        procurement.status = 'Approved for Publication';
        procurement.auditTrail.push({
          action: 'All Approvals Complete',
          performedBy: user._id,
          details: 'All required approvals completed',
          previousStatus: 'Submitted for Approval',
          newStatus: 'Approved for Publication'
        });
      } else {
        procurement.auditTrail.push({
          action: 'Approval Granted',
          performedBy: user._id,
          details: `Approved at ${approvalLevel} level: ${comments}`,
          previousStatus: 'Submitted for Approval',
          newStatus: 'Submitted for Approval'
        });
      }
    }

    await procurement.save();
    res.json(procurement);
  } catch (error) {
    console.error('Error approving procurement:', error);
    res.status(500).json({ error: 'Failed to approve procurement' });
  }
};

// Publish procurement
const publishProcurement = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    const procurement = await Procurement.findById(id);
    if (!procurement) {
      return res.status(404).json({ error: 'Procurement not found' });
    }

    // Check permissions
    if (!hasPermission(user, 'procurements', 'publish')) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    if (procurement.status !== 'Approved for Publication') {
      return res.status(400).json({ error: 'Only approved procurements can be published' });
    }

    procurement.status = 'Published';
    procurement.publicationDate = new Date();
    
    procurement.auditTrail.push({
      action: 'Procurement Published',
      performedBy: user._id,
      details: 'Procurement published for public viewing',
      previousStatus: 'Approved for Publication',
      newStatus: 'Published'
    });

    await procurement.save();
    res.json(procurement);
  } catch (error) {
    console.error('Error publishing procurement:', error);
    res.status(500).json({ error: 'Failed to publish procurement' });
  }
};

// Get procurements pending approval
const getPendingApprovals = async (req, res) => {
  try {
    const user = req.user;
    const userApprovalLevel = getUserApprovalLevel(user.role);

    if (!userApprovalLevel) {
      return res.status(403).json({ error: 'No approval permissions' });
    }

    const procurements = await Procurement.find({
      status: 'Submitted for Approval',
      'approvals.level': userApprovalLevel,
      'approvals.status': 'Pending'
    })
    .populate('createdBy', 'firstName lastName email department')
    .populate('approvals.approver', 'firstName lastName email')
    .sort({ createdAt: -1 });

    res.json(procurements);
  } catch (error) {
    console.error('Error fetching pending approvals:', error);
    res.status(500).json({ error: 'Failed to fetch pending approvals' });
  }
};

// Get procurement statistics
const getProcurementStats = async (req, res) => {
  try {
    const user = req.user;
    const query = {};

    // Filter based on user role
    if (user.role === 'supplier') {
      query.status = { $in: ['Published', 'Bid Submission Open', 'Bid Submission Closed'] };
    }

    const stats = await Procurement.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalValue: { $sum: '$estimatedBudget' }
        }
      }
    ]);

    const totalProcurements = await Procurement.countDocuments(query);
    const totalValue = await Procurement.aggregate([
      { $match: query },
      { $group: { _id: null, total: { $sum: '$estimatedBudget' } } }
    ]);

    res.json({
      stats,
      totalProcurements,
      totalValue: totalValue[0]?.total || 0
    });
  } catch (error) {
    console.error('Error fetching procurement stats:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};

// Helper function to determine contract category based on budget
const determineContractCategory = (budget) => {
  if (budget <= 5000000) return 'Category One - Chief Executive of Parastatals';
  if (budget <= 10000000) return 'Category Two - Board of a Parastatal/Corporation';
  if (budget <= 50000000) return 'Category Three - Permanent Secretary';
  if (budget <= 100000000) return 'Category Four - SSG/HOS/Commissioner/Head of EMDs';
  if (budget <= 200000000) return 'Category Five - Ministerial Tender Board';
  if (budget <= 500000000) return 'Category Six - Finance and General Purpose Committee (FGPC)';
  return 'Category Seven - State Executive Council (SEC)';
};

// Helper function to setup approval chain based on contract category
const setupApprovalChain = (contractCategory) => {
  const approvals = [];
  
  switch (contractCategory) {
    case 'Category One - Chief Executive of Parastatals':
      approvals.push({ level: 'HOD', required: true });
      break;
    case 'Category Two - Board of a Parastatal/Corporation':
      approvals.push({ level: 'HOD', required: true });
      approvals.push({ level: 'Director', required: true });
      break;
    case 'Category Three - Permanent Secretary':
      approvals.push({ level: 'HOD', required: true });
      approvals.push({ level: 'Director', required: true });
      approvals.push({ level: 'Permanent Secretary', required: true });
      break;
    case 'Category Four - SSG/HOS/Commissioner/Head of EMDs':
      approvals.push({ level: 'HOD', required: true });
      approvals.push({ level: 'Director', required: true });
      approvals.push({ level: 'Permanent Secretary', required: true });
      approvals.push({ level: 'Commissioner', required: true });
      break;
    case 'Category Five - Ministerial Tender Board':
      approvals.push({ level: 'HOD', required: true });
      approvals.push({ level: 'Director', required: true });
      approvals.push({ level: 'Permanent Secretary', required: true });
      approvals.push({ level: 'Commissioner', required: true });
      break;
    case 'Category Six - Finance and General Purpose Committee (FGPC)':
      approvals.push({ level: 'HOD', required: true });
      approvals.push({ level: 'Director', required: true });
      approvals.push({ level: 'Permanent Secretary', required: true });
      approvals.push({ level: 'Commissioner', required: true });
      approvals.push({ level: 'FGPC', required: true });
      break;
    case 'Category Seven - State Executive Council (SEC)':
      approvals.push({ level: 'HOD', required: true });
      approvals.push({ level: 'Director', required: true });
      approvals.push({ level: 'Permanent Secretary', required: true });
      approvals.push({ level: 'Commissioner', required: true });
      approvals.push({ level: 'FGPC', required: true });
      approvals.push({ level: 'SEC', required: true });
      break;
  }
  
  return approvals;
};

// Helper function to get required documents based on category and budget
const getRequiredDocuments = (category, budget) => {
  const baseDocuments = [
    { name: 'Valid CAC Certificate', mandatory: true, description: 'Certificate of Incorporation' },
    { name: 'Tax Clearance Certificate', mandatory: true, description: 'Current year tax clearance' },
    { name: 'Financial Statement', mandatory: true, description: 'Audited financial statements for last 3 years' },
    { name: 'Bank Reference Letter', mandatory: true, description: 'Letter from bank confirming financial capability' }
  ];

  // Add category-specific documents
  if (category === 'Works' || category === 'Infrastructure') {
    baseDocuments.push(
      { name: 'Engineering License', mandatory: true, description: 'Valid engineering license' },
      { name: 'Equipment Certificate', mandatory: true, description: 'Certificate of equipment ownership' },
      { name: 'Insurance Certificate', mandatory: true, description: 'Comprehensive insurance coverage' }
    );
  }

  if (category === 'Services' || category === 'Consultancy') {
    baseDocuments.push(
      { name: 'Professional License', mandatory: true, description: 'Relevant professional license' },
      { name: 'Experience Certificate', mandatory: true, description: 'Certificate of relevant experience' }
    );
  }

  // Add budget-specific requirements (for contracts above 100M as per guidelines)
  if (budget > 100000000) {
    baseDocuments.push(
      { name: 'Affidavit of Disclosure', mandatory: true, description: 'Affidavit disclosing any conflicts of interest' },
      { name: 'Performance Bond', mandatory: true, description: 'Performance bond from recognized bank' }
    );
  }

  return baseDocuments;
};

// Helper function to get user's approval level
const getUserApprovalLevel = (role) => {
  const approvalLevels = {
    'head_of_department': 'HOD',
    'director': 'Director',
    'permanent_secretary': 'Permanent Secretary',
    'commissioner': 'Commissioner',
    'governor': 'Executive Governor',
    'fgpc_member': 'FGPC',
    'sec_member': 'SEC'
  };
  return approvalLevels[role];
};

module.exports = {
  getAllProcurements,
  getProcurementById,
  createProcurement,
  updateProcurement,
  submitForApproval,
  approveProcurement,
  publishProcurement,
  getPendingApprovals,
  getProcurementStats
}; 