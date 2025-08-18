const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/authMiddleware');

// Mock data for dashboard statistics
const getDashboardStats = (role) => {
  const stats = {
    government: [
      { label: 'Active Tenders', value: '23', icon: '📄', change: '+12%', color: '#3b82f6' },
      { label: 'Pending Reviews', value: '8', icon: '✅', change: '-5%', color: '#10b981' },
      { label: 'This Month\'s Budget', value: '₦45.2M', icon: '💰', change: '+8%', color: '#f59e0b' },
      { label: 'Completed This Month', value: '12', icon: '🏆', change: '+15%', color: '#8b5cf6' }
    ],
    evaluator: [
      { label: 'Assigned Evaluations', value: '15', icon: '📋', change: '+3%', color: '#3b82f6' },
      { label: 'Completed Reviews', value: '8', icon: '✅', change: '+20%', color: '#10b981' },
      { label: 'Pending Evaluations', value: '7', icon: '⏳', change: '-2%', color: '#f59e0b' },
      { label: 'Average Score', value: '8.5/10', icon: '📊', change: '+0.3', color: '#8b5cf6' }
    ],
    supplier: [
      { label: 'Active Bids', value: '12', icon: '📄', change: '+5%', color: '#3b82f6' },
      { label: 'Won Contracts', value: '3', icon: '🏆', change: '+1', color: '#10b981' },
      { label: 'Total Revenue', value: '₦12.5M', icon: '💰', change: '+15%', color: '#f59e0b' },
      { label: 'Pending Reviews', value: '4', icon: '⏳', change: '-1', color: '#8b5cf6' }
    ]
  };
  
  return stats[role] || stats.government;
};

// Mock data for recent activities
const getRecentActivities = (role) => {
  const activities = {
    government: [
      { id: 1, type: 'tender', title: 'Road Construction Project', status: 'Published', time: '2 hours ago', icon: '📄' },
      { id: 2, type: 'bid', title: 'Office Equipment Supply', status: 'Under Review', time: '4 hours ago', icon: '📋' },
      { id: 3, type: 'contract', title: 'Water Supply Project', status: 'Awarded', time: '1 day ago', icon: '🏆' },
      { id: 4, type: 'vendor', title: 'New Vendor Registration', status: 'Pending Approval', time: '2 days ago', icon: '👥' }
    ],
    evaluator: [
      { id: 1, project: 'Office Complex Construction', company: 'ABC Construction Ltd', date: '2024-01-10', score: '8.5/10', status: 'Completed' },
      { id: 2, project: 'IT Infrastructure Upgrade', company: 'Tech Solutions Inc', date: '2024-01-08', score: 'Pending', status: 'In Progress' },
      { id: 3, project: 'Agricultural Equipment Supply', company: 'FarmTech Ltd', date: '2024-01-05', score: '7.8/10', status: 'Completed' },
      { id: 4, project: 'School Renovation Project', company: 'BuildRight Construction', date: '2024-01-03', score: '9.2/10', status: 'Completed' }
    ],
    supplier: [
      { id: 1, type: 'bid', title: 'Office Equipment Supply', status: 'Submitted', time: '2 hours ago', icon: '📄' },
      { id: 2, type: 'contract', title: 'Road Construction Project', status: 'Won', time: '1 day ago', icon: '🏆' },
      { id: 3, type: 'evaluation', title: 'IT Infrastructure Bid', status: 'Under Review', time: '3 days ago', icon: '📋' },
      { id: 4, type: 'payment', title: 'Equipment Supply Payment', status: 'Received', time: '1 week ago', icon: '💰' }
    ]
  };
  
  return activities[role] || activities.government;
};

// Mock data for upcoming deadlines
const getUpcomingDeadlines = (role) => {
  const deadlines = {
    government: [
      { id: 1, title: 'Bid Submission Deadline', project: 'School Renovation', date: '2024-01-15', type: 'urgent' },
      { id: 2, title: 'Contract Review', project: 'Hospital Equipment', date: '2024-01-18', type: 'normal' },
      { id: 3, title: 'Vendor Evaluation', project: 'Road Maintenance', date: '2024-01-20', type: 'normal' }
    ],
    evaluator: [
      { id: 1, project: 'Office Complex Construction', deadline: '2024-01-15', priority: 'High' },
      { id: 2, project: 'IT Infrastructure Upgrade', deadline: '2024-01-18', priority: 'Medium' },
      { id: 3, project: 'Agricultural Equipment Supply', deadline: '2024-01-20', priority: 'Low' }
    ],
    supplier: [
      { id: 1, title: 'Bid Submission', project: 'School Renovation', date: '2024-01-15', type: 'urgent' },
      { id: 2, title: 'Document Submission', project: 'IT Infrastructure', date: '2024-01-18', type: 'normal' },
      { id: 3, title: 'Contract Signing', project: 'Road Construction', date: '2024-01-20', type: 'normal' }
    ]
  };
  
  return deadlines[role] || deadlines.government;
};

// Get dashboard statistics
router.get('/stats', authenticateToken, (req, res) => {
  try {
    console.log('Dashboard stats request received');
    console.log('User:', req.user);
    console.log('Query params:', req.query);
    
    const { role } = req.query;
    const userRole = role || req.user.role || 'government';
    console.log('User role:', userRole);
    
    const stats = getDashboardStats(userRole);
    console.log('Stats to return:', stats);
    
    res.json(stats);
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard statistics' });
  }
});

// Get recent activities
router.get('/activities', authenticateToken, (req, res) => {
  try {
    const { role } = req.query;
    const userRole = role || req.user.role || 'government';
    const activities = getRecentActivities(userRole);
    
    res.json(activities);
  } catch (error) {
    console.error('Error fetching recent activities:', error);
    res.status(500).json({ error: 'Failed to fetch recent activities' });
  }
});

// Get upcoming deadlines
router.get('/deadlines', authenticateToken, (req, res) => {
  try {
    const { role } = req.query;
    const userRole = role || req.user.role || 'government';
    const deadlines = getUpcomingDeadlines(userRole);
    
    res.json(deadlines);
  } catch (error) {
    console.error('Error fetching upcoming deadlines:', error);
    res.status(500).json({ error: 'Failed to fetch upcoming deadlines' });
  }
});

// Test endpoint (no auth required)
router.get('/test', (req, res) => {
  res.json({ message: 'Dashboard API is working!', timestamp: new Date().toISOString() });
});

module.exports = router;
