const getStats = async (req, res) => {
  try {
    // Mock data for supplier dashboard stats
    const stats = {
      activeBids: 5,
      awardedContracts: 3,
      pendingApprovals: 2,
      upcomingDeadlines: 4
    };
    
    res.json(stats);
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};

const getActivity = async (req, res) => {
  try {
    // Mock data for recent activity
    const activity = [
      {
        id: 1,
        title: "Bid submitted for Road Construction Project",
        time: "2 hours ago",
        status: "pending",
        type: "bid_submitted"
      },
      {
        id: 2,
        title: "Contract awarded for Bridge Maintenance",
        time: "1 day ago",
        status: "awarded",
        type: "contract_awarded"
      },
      {
        id: 3,
        title: "Bid rejected for Office Renovation",
        time: "3 days ago",
        status: "rejected",
        type: "bid_rejected"
      },
      {
        id: 4,
        title: "New tender opportunity: School Building",
        time: "5 days ago",
        status: "pending",
        type: "new_tender"
      }
    ];
    
    res.json(activity);
  } catch (error) {
    console.error('Error fetching activity:', error);
    res.status(500).json({ error: 'Failed to fetch activity' });
  }
};

const getNotifications = async (req, res) => {
  try {
    // Mock data for notifications
    const notifications = [
      {
        id: 1,
        message: "New tender opportunity available for your category",
        time: "1 hour ago",
        type: "info",
        read: false
      },
      {
        id: 2,
        message: "Your bid for Road Project is under review",
        time: "3 hours ago",
        type: "warning",
        read: false
      },
      {
        id: 3,
        message: "Deadline reminder: Bridge Maintenance bid closes tomorrow",
        time: "1 day ago",
        type: "urgent",
        read: true
      },
      {
        id: 4,
        message: "Contract payment processed for Project XYZ",
        time: "2 days ago",
        type: "success",
        read: true
      }
    ];
    
    res.json(notifications);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
};

const getDeadlines = async (req, res) => {
  try {
    // Mock data for upcoming deadlines
    const deadlines = [
      {
        id: 1,
        title: "Bridge Maintenance Bid",
        description: "Infrastructure maintenance tender",
        date: "2024-12-15",
        timeLeft: "24 hours left",
        priority: "high"
      },
      {
        id: 2,
        title: "School Building Project",
        description: "Educational facility construction",
        date: "2024-12-18",
        timeLeft: "3 days left",
        priority: "medium"
      },
      {
        id: 3,
        title: "Office Renovation Tender",
        description: "Government office refurbishment",
        date: "2024-12-23",
        timeLeft: "8 days left",
        priority: "low"
      }
    ];
    
    res.json(deadlines);
  } catch (error) {
    console.error('Error fetching deadlines:', error);
    res.status(500).json({ error: 'Failed to fetch deadlines' });
  }
};

module.exports = {
  getStats,
  getActivity,
  getNotifications,
  getDeadlines
}; 