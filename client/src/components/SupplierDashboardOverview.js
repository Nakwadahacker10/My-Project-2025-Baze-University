import React from 'react';
import {
  Briefcase, Award, AlertCircle, Clock,
  DollarSign, Calendar, BarChart2, Bell
} from 'lucide-react';

export default function SupplierDashboardOverview({ data, onActionClick }) {
  // Mock data for demonstration
  const mockData = {
    stats: {
      activeBids: 5,
      awardedContracts: 3,
      pendingApprovals: 2,
      upcomingDeadlines: 4
    },
    recentActivity: [
      {
        title: "Bid submitted for Road Construction Project",
        time: "2 hours ago",
        status: "pending"
      },
      {
        title: "Contract awarded for Bridge Maintenance",
        time: "1 day ago",
        status: "awarded"
      },
      {
        title: "Bid rejected for Office Renovation",
        time: "3 days ago",
        status: "rejected"
      },
      {
        title: "New tender opportunity: School Building",
        time: "5 days ago",
        status: "pending"
      }
    ],
    notifications: [
      {
        message: "New tender opportunity available for your category",
        time: "1 hour ago"
      },
      {
        message: "Your bid for Road Project is under review",
        time: "3 hours ago"
      },
      {
        message: "Deadline reminder: Bridge Maintenance bid closes tomorrow",
        time: "1 day ago"
      },
      {
        message: "Contract payment processed for Project XYZ",
        time: "2 days ago"
      }
    ],
    upcomingDeadlines: [
      {
        title: "Bridge Maintenance Bid",
        description: "Infrastructure maintenance tender",
        date: "Tomorrow",
        timeLeft: "24 hours left"
      },
      {
        title: "School Building Project",
        description: "Educational facility construction",
        date: "Dec 15, 2024",
        timeLeft: "3 days left"
      },
      {
        title: "Office Renovation Tender",
        description: "Government office refurbishment",
        date: "Dec 20, 2024",
        timeLeft: "8 days left"
      }
    ]
  };

  // Use provided data or fallback to mock data
  const {
    stats = mockData.stats,
    recentActivity = mockData.recentActivity,
    notifications = mockData.notifications,
    upcomingDeadlines = mockData.upcomingDeadlines
  } = data || {};

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      {/* Stats Overview */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '24px'
      }}>
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          padding: '24px',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <div style={{
              padding: '12px',
              borderRadius: '8px',
              backgroundColor: '#dbeafe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Briefcase size={24} color="#1d4ed8" />
            </div>
            <div>
              <h3 style={{
                fontSize: '14px',
                fontWeight: '500',
                color: '#64748b',
                marginBottom: '4px'
              }}>Active Bids</h3>
              <p style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#1d4ed8'
              }}>{stats.activeBids}</p>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          padding: '24px',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <div style={{
              padding: '12px',
              borderRadius: '8px',
              backgroundColor: '#dcfce7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Award size={24} color="#16a34a" />
            </div>
            <div>
              <h3 style={{
                fontSize: '14px',
                fontWeight: '500',
                color: '#64748b',
                marginBottom: '4px'
              }}>Awarded Contracts</h3>
              <p style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#16a34a'
              }}>{stats.awardedContracts}</p>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          padding: '24px',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <div style={{
              padding: '12px',
              borderRadius: '8px',
              backgroundColor: '#fef3c7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <AlertCircle size={24} color="#d97706" />
            </div>
            <div>
              <h3 style={{
                fontSize: '14px',
                fontWeight: '500',
                color: '#64748b',
                marginBottom: '4px'
              }}>Pending Approvals</h3>
              <p style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#d97706'
              }}>{stats.pendingApprovals}</p>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          padding: '24px',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <div style={{
              padding: '12px',
              borderRadius: '8px',
              backgroundColor: '#fee2e2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Clock size={24} color="#dc2626" />
            </div>
            <div>
              <h3 style={{
                fontSize: '14px',
                fontWeight: '500',
                color: '#64748b',
                marginBottom: '4px'
              }}>Upcoming Deadlines</h3>
              <p style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#dc2626'
              }}>{stats.upcomingDeadlines}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #f1f5f9'
      }}>
        <div style={{
          padding: '24px 24px 16px',
          borderBottom: '1px solid #f1f5f9'
        }}>
          <h2 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#1e293b'
          }}>Quick Actions</h2>
        </div>
        <div style={{
          padding: '24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px'
        }}>
          <button
            onClick={() => onActionClick('tenders')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px',
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            <div style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: '#dbeafe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Briefcase size={20} color="#1d4ed8" />
            </div>
            <span style={{
              fontSize: '14px',
              fontWeight: '500',
              color: '#1e293b'
            }}>Browse Tenders</span>
          </button>

          <button
            onClick={() => onActionClick('submit-bid')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px',
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            <div style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: '#dcfce7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <DollarSign size={20} color="#16a34a" />
            </div>
            <span style={{
              fontSize: '14px',
              fontWeight: '500',
              color: '#1e293b'
            }}>Submit Bid</span>
          </button>

          <button
            onClick={() => onActionClick('deadlines')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px',
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            <div style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: '#e0e7ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Calendar size={20} color="#6366f1" />
            </div>
            <span style={{
              fontSize: '14px',
              fontWeight: '500',
              color: '#1e293b'
            }}>View Deadlines</span>
          </button>

          <button
            onClick={() => onActionClick('performance')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px',
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            <div style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: '#f3e8ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <BarChart2 size={20} color="#9333ea" />
            </div>
            <span style={{
              fontSize: '14px',
              fontWeight: '500',
              color: '#1e293b'
            }}>Performance</span>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #f1f5f9'
      }}>
        <div style={{
          padding: '24px 24px 16px',
          borderBottom: '1px solid #f1f5f9'
        }}>
          <h2 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#1e293b'
          }}>Recent Activity</h2>
        </div>
        <div style={{ padding: '24px' }}>
          {recentActivity.map((activity, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '12px 0',
              borderBottom: index < recentActivity.length - 1 ? '1px solid #f1f5f9' : 'none'
            }}>
              <div style={{
                padding: '8px',
                borderRadius: '8px',
                backgroundColor: '#dbeafe',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Briefcase size={20} color="#1d4ed8" />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#1e293b',
                  marginBottom: '4px'
                }}>{activity.title}</p>
                <p style={{
                  fontSize: '12px',
                  color: '#64748b'
                }}>{activity.time}</p>
              </div>
              <span style={{
                padding: '4px 8px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: '500',
                backgroundColor: activity.status === 'awarded' ? '#dcfce7' : 
                             activity.status === 'rejected' ? '#fee2e2' : '#fef3c7',
                color: activity.status === 'awarded' ? '#16a34a' : 
                      activity.status === 'rejected' ? '#dc2626' : '#d97706'
              }}>
                {activity.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 