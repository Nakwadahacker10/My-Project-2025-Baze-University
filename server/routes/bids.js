const express = require('express');
const router = express.Router();

// Sample bid data - in production this would come from a database
let bids = [
  {
    id: 'BID001',
    tenderId: 'TEN001',
    tenderTitle: 'Rehabilitation of Gusau-Kaura Namoda Road (Phase 1)',
    vendorId: 'VEN001',
    vendorName: 'Zamfara Roads Ltd',
    vendorRegistrationNo: 'RC12345',
    contactEmail: 'contact@zamfararoads.com',
    proposedAmount: 238000000,
    status: 'Under Review',
    submissionDate: '2025-05-12',
    tenderSecurityId: 'TSID-2025-001A',
    bidValidity: '90 Days',
    complianceVerified: false,
    documents: [
      { name: 'Technical Proposal.pdf', url: '/documents/tech-proposal-001.pdf' },
      { name: 'Financial Proposal.pdf', url: '/documents/fin-proposal-001.pdf' },
      { name: 'Company Profile.pdf', url: '/documents/profile-001.pdf' }
    ],
    evaluationScore: null,
    evaluationNotes: '',
    awardedDate: null,
    rejectionReason: null
  },
  {
    id: 'BID002',
    tenderId: 'TEN002',
    tenderTitle: 'Construction of New Secretariat Annex Building',
    vendorId: 'VEN002',
    vendorName: 'Gold State Builders',
    vendorRegistrationNo: 'RC67890',
    contactEmail: 'info@goldstate.com',
    proposedAmount: 82500000,
    status: 'Recommended',
    submissionDate: '2025-05-10',
    tenderSecurityId: 'TSID-2025-002B',
    bidValidity: '60 Days',
    complianceVerified: true,
    documents: [
      { name: 'Technical Proposal.pdf', url: '/documents/tech-proposal-002.pdf' },
      { name: 'Financial Proposal.pdf', url: '/documents/fin-proposal-002.pdf' },
      { name: 'Company Profile.pdf', url: '/documents/profile-002.pdf' }
    ],
    evaluationScore: 85,
    evaluationNotes: 'Strong technical proposal and competitive pricing',
    awardedDate: null,
    rejectionReason: null
  },
  {
    id: 'BID003',
    tenderId: 'TEN003',
    tenderTitle: 'Supply of Road Maintenance Equipment',
    vendorId: 'VEN003',
    vendorName: 'Fasaha Equipment & Tools',
    vendorRegistrationNo: 'RC11223',
    contactEmail: 'sales@fasahatools.net',
    proposedAmount: 118750000,
    status: 'Rejected',
    submissionDate: '2025-05-08',
    tenderSecurityId: 'TSID-2025-003C',
    bidValidity: '120 Days',
    complianceVerified: false,
    documents: [
      { name: 'Technical Proposal.pdf', url: '/documents/tech-proposal-003.pdf' },
      { name: 'Financial Proposal.pdf', url: '/documents/fin-proposal-003.pdf' }
    ],
    evaluationScore: 45,
    evaluationNotes: 'Incomplete documentation and non-compliance with technical specifications',
    awardedDate: null,
    rejectionReason: 'Incomplete documentation and non-compliance with technical specifications'
  },
  {
    id: 'BID004',
    tenderId: 'TEN004',
    tenderTitle: 'Design & Supervision of New General Hospital',
    vendorId: 'VEN004',
    vendorName: 'Royal Architects & Eng.',
    vendorRegistrationNo: 'RC44556',
    contactEmail: 'admin@royalarch.com',
    proposedAmount: 31200000,
    status: 'Awarded',
    submissionDate: '2025-05-05',
    tenderSecurityId: 'TSID-2025-004D',
    bidValidity: '90 Days',
    complianceVerified: true,
    documents: [
      { name: 'Technical Proposal.pdf', url: '/documents/tech-proposal-004.pdf' },
      { name: 'Financial Proposal.pdf', url: '/documents/fin-proposal-004.pdf' },
      { name: 'Company Profile.pdf', url: '/documents/profile-004.pdf' }
    ],
    evaluationScore: 92,
    evaluationNotes: 'Excellent technical proposal with proven track record',
    awardedDate: '2025-05-15',
    rejectionReason: null
  }
];

// Get all bids
router.get('/', (req, res) => {
  try {
    const { status, tenderId, vendorId } = req.query;
    
    let filteredBids = [...bids];
    
    if (status) {
      filteredBids = filteredBids.filter(bid => bid.status === status);
    }
    
    if (tenderId) {
      filteredBids = filteredBids.filter(bid => bid.tenderId === tenderId);
    }
    
    if (vendorId) {
      filteredBids = filteredBids.filter(bid => bid.vendorId === vendorId);
    }
    
    res.json({
      success: true,
      data: filteredBids,
      total: filteredBids.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch bids'
    });
  }
});

// Get bid by ID
router.get('/:id', (req, res) => {
  try {
    const bid = bids.find(b => b.id === req.params.id);
    
    if (!bid) {
      return res.status(404).json({
        success: false,
        error: 'Bid not found'
      });
    }
    
    res.json({
      success: true,
      data: bid
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch bid'
    });
  }
});

// Review bid (validate and evaluate)
router.post('/:id/review', (req, res) => {
  try {
    const { evaluationScore, evaluationNotes, isValid } = req.body;
    const bidIndex = bids.findIndex(b => b.id === req.params.id);
    
    if (bidIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Bid not found'
      });
    }
    
    const bid = bids[bidIndex];
    
    // Update bid status based on validation
    if (isValid) {
      bid.status = 'Recommended';
      bid.evaluationScore = evaluationScore;
      bid.evaluationNotes = evaluationNotes;
      bid.complianceVerified = true;
    } else {
      bid.status = 'Rejected';
      bid.rejectionReason = evaluationNotes;
      bid.complianceVerified = false;
    }
    
    bids[bidIndex] = bid;
    
    res.json({
      success: true,
      data: bid,
      message: `Bid ${isValid ? 'recommended' : 'rejected'} successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to review bid'
    });
  }
});

// Award contract
router.post('/:id/award', (req, res) => {
  try {
    const bidIndex = bids.findIndex(b => b.id === req.params.id);
    
    if (bidIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Bid not found'
      });
    }
    
    const bid = bids[bidIndex];
    
    if (bid.status !== 'Recommended') {
      return res.status(400).json({
        success: false,
        error: 'Only recommended bids can be awarded'
      });
    }
    
    // Award the contract
    bid.status = 'Awarded';
    bid.awardedDate = new Date().toISOString().split('T')[0];
    
    bids[bidIndex] = bid;
    
    res.json({
      success: true,
      data: bid,
      message: 'Contract awarded successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to award contract'
    });
  }
});

// Reject bid
router.post('/:id/reject', (req, res) => {
  try {
    const { rejectionReason } = req.body;
    const bidIndex = bids.findIndex(b => b.id === req.params.id);
    
    if (bidIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Bid not found'
      });
    }
    
    const bid = bids[bidIndex];
    bid.status = 'Rejected';
    bid.rejectionReason = rejectionReason;
    
    bids[bidIndex] = bid;
    
    res.json({
      success: true,
      data: bid,
      message: 'Bid rejected successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to reject bid'
    });
  }
});

// Notify supplier
router.post('/:id/notify', (req, res) => {
  try {
    const { notificationType, message } = req.body;
    const bid = bids.find(b => b.id === req.params.id);
    
    if (!bid) {
      return res.status(404).json({
        success: false,
        error: 'Bid not found'
      });
    }
    
    // In a real application, this would send an email/SMS notification
    const notification = {
      bidId: bid.id,
      vendorId: bid.vendorId,
      vendorEmail: bid.contactEmail,
      type: notificationType, // 'award', 'rejection', 'review'
      message: message,
      sentAt: new Date().toISOString(),
      status: 'sent'
    };
    
    res.json({
      success: true,
      data: notification,
      message: 'Notification sent successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to send notification'
    });
  }
});

// Get bid statistics
router.get('/stats/overview', (req, res) => {
  try {
    const totalBids = bids.length;
    const underReview = bids.filter(b => b.status === 'Under Review').length;
    const recommended = bids.filter(b => b.status === 'Recommended').length;
    const awarded = bids.filter(b => b.status === 'Awarded').length;
    const rejected = bids.filter(b => b.status === 'Rejected').length;
    
    const totalValue = bids.reduce((sum, bid) => sum + bid.proposedAmount, 0);
    const awardedValue = bids
      .filter(b => b.status === 'Awarded')
      .reduce((sum, bid) => sum + bid.proposedAmount, 0);
    
    res.json({
      success: true,
      data: {
        totalBids,
        underReview,
        recommended,
        awarded,
        rejected,
        totalValue,
        awardedValue,
        averageBidValue: totalBids > 0 ? totalValue / totalBids : 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch bid statistics'
    });
  }
});

// AI Insights Generation
const generateAIInsights = () => {
    setAiInsights({
        riskScore: Math.floor(Math.random() * 100),
        complianceScore: Math.floor(Math.random() * 100),
        marketComparison: 'Above market average',
        recommendations: [
            'Consider additional due diligence',
            'Request clarification on technical specifications',
            'Verify financial capacity'
        ]
    });
};

module.exports = router; 