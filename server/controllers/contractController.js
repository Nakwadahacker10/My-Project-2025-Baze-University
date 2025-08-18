const Procurement = require('../models/Procurement');
const Contract = require('../models/Contract');

// Create new procurement
exports.createProcurement = async (req, res) => {
  try {
    const procurementData = {
      ...req.body,
      createdBy: req.user._id,
      status: 'Draft'
    };

    const procurement = new Procurement(procurementData);
    await procurement.save();

    res.status(201).json({
      success: true,
      message: 'Procurement created successfully',
      procurement
    });
  } catch (err) {
    console.error('Error creating procurement:', err);
    res.status(500).json({ 
      success: false,
      message: 'Failed to create procurement',
      error: err.message 
    });
  }
};

// Get all procurements (with role-based filtering)
exports.getAllProcurements = async (req, res) => {
  try {
    let query = {};
    
    // If user is a supplier, only show published procurements
    if (['supplier', 'contractor', 'consultant'].includes(req.user.role)) {
      query.status = { $in: ['Published', 'Bid Submission Open', 'Bid Submission Closed'] };
    }
    
    // If user is government official, show all procurements they have access to
    if (['procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor'].includes(req.user.role)) {
      // Show all procurements for government officials
    }

    const procurements = await Procurement.find(query)
      .populate('createdBy', 'name email')
      .populate('awardedTo', 'name company.name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      procurements
    });
  } catch (err) {
    console.error('Error fetching procurements:', err);
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch procurements',
      error: err.message 
    });
  }
};

// Get procurement by ID
exports.getProcurementById = async (req, res) => {
  try {
    const procurement = await Procurement.findById(req.params.id)
      .populate('createdBy', 'name email department')
      .populate('awardedTo', 'name company.name')
      .populate('bids.bidder', 'name company.name');

    if (!procurement) {
      return res.status(404).json({
        success: false,
        message: 'Procurement not found'
      });
    }

    res.json({
      success: true,
      procurement
    });
  } catch (err) {
    console.error('Error fetching procurement:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch procurement',
      error: err.message
    });
  }
};

// Update procurement status
exports.updateProcurementStatus = async (req, res) => {
  try {
    const { status, comments } = req.body;
    
    const procurement = await Procurement.findByIdAndUpdate(
      req.params.id,
      {
        status,
        $push: {
          auditTrail: {
            action: `Status changed to ${status}`,
            performedBy: req.user._id,
            details: comments || `Status updated to ${status}`,
            previousStatus: procurement?.status,
            newStatus: status
          }
        }
      },
      { new: true }
    );

    if (!procurement) {
      return res.status(404).json({
        success: false,
        message: 'Procurement not found'
      });
    }

    res.json({
      success: true,
      message: 'Procurement status updated successfully',
      procurement
    });
  } catch (err) {
    console.error('Error updating procurement status:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to update procurement status',
      error: err.message
    });
  }
};

// Get all contracts
exports.getAllContracts = async (req, res) => {
  try {
    let query = {};
    
    // If user is a supplier, only show their own contracts
    if (['supplier', 'contractor', 'consultant'].includes(req.user.role)) {
      query.contractor = req.user._id;
    }

    const contracts = await Contract.find(query)
      .populate('contractor', 'name company.name')
      .populate('procurement', 'title')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      contracts
    });
  } catch (err) {
    console.error('Error fetching contracts:', err);
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch contracts',
      error: err.message 
    });
  }
};

// Create new contract
exports.createContract = async (req, res) => {
  try {
    const contractData = {
      ...req.body,
      contractor: req.body.contractor || req.user._id
    };

    const contract = new Contract(contractData);
    await contract.save();

    res.status(201).json({
      success: true,
      message: 'Contract created successfully',
      contract
    });
  } catch (err) {
    console.error('Error creating contract:', err);
    res.status(500).json({ 
      success: false,
      message: 'Failed to create contract',
      error: err.message 
    });
  }
}; 