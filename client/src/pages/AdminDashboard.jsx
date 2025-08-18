import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalProcurements: 156,
    activeTenders: 23,
    pendingApprovals: 8,
    totalVendors: 89,
    completedContracts: 67,
    totalValue: '₦2.4B'
  });

  const [recentActivities, setRecentActivities] = useState([
    {
      id: 1,
      type: 'procurement',
      title: 'New tender published',
      description: 'Healthcare facility construction project',
      time: '2 hours ago',
      status: 'active'
    },
    {
      id: 2,
      type: 'approval',
      title: 'Vendor approval pending',
      description: 'ABC Construction Ltd registration',
      time: '4 hours ago',
      status: 'pending'
    },
    {
      id: 3,
      type: 'contract',
      title: 'Contract awarded',
      description: 'Road construction project to XYZ Ltd',
      time: '1 day ago',
      status: 'completed'
    },
    {
      id: 4,
      type: 'bid',
      title: 'Bid evaluation completed',
      description: 'School renovation project',
      time: '2 days ago',
      status: 'completed'
    }
  ]);

  const [quickActions] = useState([
    {
      id: 1,
      title: 'Create Tender',
      description: 'Publish new procurement opportunity',
      icon: '📋',
      color: '#10b981',
      path: '/create-tender'
    },
    {
      id: 2,
      title: 'Review Bids',
      description: 'Evaluate submitted proposals',
      icon: '📊',
      color: '#3b82f6',
      path: '/review-bids'
    },
    {
      id: 3,
      title: 'Vendor Management',
      description: 'Manage supplier registrations',
      icon: '👥',
      color: '#8b5cf6',
      path: '/vendor-management'
    },
    {
      id: 4,
      title: 'Account Management',
      description: 'Manage all user accounts',
      icon: '🔐',
      color: '#ef4444',
      path: '/account-management'
    },
    {
      id: 5,
      title: 'Generate Report',
      description: 'Create procurement analytics',
      icon: '📈',
      color: '#f59e0b',
      path: '/generate-report'
    }
  ]);

  const handleQuickAction = (action) => {
    navigate(action.path);
  };

  const StatCard = ({ title, value, icon, color, change }) => (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e7eb',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.target.style.transform = 'translateY(-4px)';
      e.target.style.boxShadow = '0 10px 25px -3px rgba(0, 0, 0, 0.1)';
    }}
    onMouseLeave={(e) => {
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px'
        }}>
          {icon}
        </div>
        {change && (
          <div style={{
            fontSize: '14px',
            color: change > 0 ? '#10b981' : '#ef4444',
            fontWeight: '600'
          }}>
            {change > 0 ? '+' : ''}{change}%
          </div>
        )}
      </div>
      <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
        {value}
      </div>
      <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>
        {title}
      </div>
    </div>
  );

  const ActivityCard = ({ activity }) => {
    const getStatusColor = (status) => {
      switch (status) {
        case 'active': return '#10b981';
        case 'pending': return '#f59e0b';
        case 'completed': return '#3b82f6';
        default: return '#6b7280';
      }
    };

    const getTypeIcon = (type) => {
      switch (type) {
        case 'procurement': return '📋';
        case 'approval': return '✅';
        case 'contract': return '📄';
        case 'bid': return '📊';
        default: return '📌';
      }
    };

    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        padding: '16px',
        background: 'white',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        marginBottom: '12px',
        transition: 'all 0.2s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateX(4px)';
        e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateX(0)';
        e.target.style.boxShadow = 'none';
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          background: '#f3f4f6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px'
        }}>
          {getTypeIcon(activity.type)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '4px' }}>
            {activity.title}
          </div>
          <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '4px' }}>
            {activity.description}
          </div>
          <div style={{ fontSize: '12px', color: '#9ca3af' }}>
            {activity.time}
          </div>
        </div>
        <div style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: getStatusColor(activity.status)
        }}></div>
      </div>
    );
  };

  const QuickActionCard = ({ action }) => (
    <div 
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        border: '1px solid #e5e7eb',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        textAlign: 'center'
      }}
      onClick={() => handleQuickAction(action)}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-4px)';
        e.target.style.boxShadow = '0 10px 25px -3px rgba(0, 0, 0, 0.1)';
        e.target.style.borderColor = action.color;
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = 'none';
        e.target.style.borderColor = '#e5e7eb';
      }}
    >
      <div style={{
        width: '64px',
        height: '64px',
        borderRadius: '16px',
        background: action.color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '32px',
        margin: '0 auto 16px auto'
      }}>
        {action.icon}
      </div>
      <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
        {action.title}
      </div>
      <div style={{ fontSize: '14px', color: '#6b7280' }}>
        {action.description}
      </div>
    </div>
  );

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#1f2937',
          margin: '0 0 8px 0'
        }}>
          Welcome back, {user?.firstName}!
        </h1>
        <p style={{
          fontSize: '16px',
          color: '#6b7280',
          margin: 0
        }}>
          Here's what's happening in your procurement system today.
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
      }}>
        <StatCard
          title="Total Procurements"
          value={stats.totalProcurements}
          icon="📋"
          color="#3b82f6"
          change={12}
        />
        <StatCard
          title="Active Tenders"
          value={stats.activeTenders}
          icon="🔄"
          color="#10b981"
          change={-5}
        />
        <StatCard
          title="Pending Approvals"
          value={stats.pendingApprovals}
          icon="⏳"
          color="#f59e0b"
          change={8}
        />
        <StatCard
          title="Total Vendors"
          value={stats.totalVendors}
          icon="👥"
          color="#8b5cf6"
          change={15}
        />
        <StatCard
          title="Completed Contracts"
          value={stats.completedContracts}
          icon="✅"
          color="#10b981"
          change={23}
        />
        <StatCard
          title="Total Value"
          value={stats.totalValue}
          icon="💰"
          color="#f59e0b"
          change={18}
        />
      </div>

      {/* Main Content Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '32px'
      }}>
        {/* Left Column */}
        <div>
          {/* Quick Actions */}
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#1f2937',
              margin: '0 0 16px 0'
            }}>
              Quick Actions
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px'
            }}>
              {quickActions.map(action => (
                <QuickActionCard key={action.id} action={action} />
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div>
            <h2 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#1f2937',
              margin: '0 0 16px 0'
            }}>
              Recent Activities
            </h2>
            <div>
              {recentActivities.map(activity => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          {/* System Status */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e5e7eb',
            marginBottom: '24px'
          }}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#1f2937',
              margin: '0 0 16px 0'
            }}>
              System Status
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>Database</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#10b981'
                  }}></div>
                  <span style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>Online</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>API Services</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#10b981'
                  }}></div>
                  <span style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>Online</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>Email Service</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#10b981'
                  }}></div>
                  <span style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>Online</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>File Storage</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#10b981'
                  }}></div>
                  <span style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>Online</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#1f2937',
              margin: '0 0 16px 0'
            }}>
              This Month
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>23</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>New Tenders</div>
              </div>
              <div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>156</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Bids Received</div>
              </div>
              <div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>₦450M</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Total Value</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;