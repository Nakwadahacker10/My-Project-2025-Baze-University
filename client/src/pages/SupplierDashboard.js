import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import {
  Bell, Search, Filter, Eye, FileText, Award, Clock, 
  CheckCircle, XCircle, AlertCircle, TrendingUp, 
  DollarSign, Calendar, MapPin, Users, BarChart3,
  Plus, Download, Settings, LogOut
} from 'lucide-react';

const SupplierDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    activeBids: 8,
    submittedBids: 23,
    wonContracts: 5,
    totalRevenue: '₦45M',
    pendingTenders: 12,
    successRate: '78%',
    averageBidAmount: '₦12.5M',
    totalBidValue: '₦287M'
  });

  const [availableTenders, setAvailableTenders] = useState([
    {
      id: 1,
      title: 'Healthcare Facility Construction',
      department: 'Ministry of Health',
      budget: '₦250M',
      deadline: '2024-02-15',
      category: 'Construction',
      location: 'Gusau, Zamfara',
      status: 'active',
      description: 'Construction of modern healthcare facilities with state-of-the-art equipment',
      requirements: ['Valid CAC Certificate', 'Tax Clearance', 'Financial Statement'],
      documents: 8,
      bidders: 12
    },
    {
      id: 2,
      title: 'Road Rehabilitation Project',
      department: 'Ministry of Works',
      budget: '₦180M',
      deadline: '2024-02-20',
      category: 'Infrastructure',
      location: 'Kaura Namoda, Zamfara',
      status: 'active',
      description: 'Comprehensive road rehabilitation and maintenance project',
      requirements: ['Engineering License', 'Equipment Certificate', 'Insurance'],
      documents: 6,
      bidders: 8
    },
    {
      id: 3,
      title: 'School Equipment Supply',
      department: 'Ministry of Education',
      budget: '₦75M',
      deadline: '2024-02-10',
      category: 'Supply',
      location: 'Zamfara State',
      status: 'active',
      description: 'Supply of educational materials and equipment for schools',
      requirements: ['Business Registration', 'Quality Certificates', 'Delivery Plan'],
      documents: 4,
      bidders: 15
    },
    {
      id: 4,
      title: 'Agricultural Equipment Supply',
      department: 'Ministry of Agriculture',
      budget: '₦120M',
      deadline: '2024-02-25',
      category: 'Agriculture',
      location: 'Multiple LGAs',
      status: 'active',
      description: 'Supply of modern farming equipment and tools',
      requirements: ['Agricultural License', 'Equipment Warranty', 'Training Plan'],
      documents: 7,
      bidders: 6
    }
  ]);

  const [myBids, setMyBids] = useState([
    {
      id: 1,
      tenderTitle: 'Healthcare Facility Construction',
      bidAmount: '₦245M',
      submittedDate: '2024-01-20',
      status: 'under_review',
      evaluationScore: 85,
      technicalScore: 88,
      financialScore: 82,
      rank: 2,
      totalBidders: 12,
      deadline: '2024-02-15',
      department: 'Ministry of Health'
    },
    {
      id: 2,
      tenderTitle: 'School Equipment Supply',
      bidAmount: '₦72M',
      submittedDate: '2024-01-18',
      status: 'awarded',
      evaluationScore: 92,
      technicalScore: 95,
      financialScore: 89,
      rank: 1,
      totalBidders: 15,
      deadline: '2024-02-10',
      department: 'Ministry of Education'
    },
    {
      id: 3,
      tenderTitle: 'Office Furniture Supply',
      bidAmount: '₦15M',
      submittedDate: '2024-01-15',
      status: 'rejected',
      evaluationScore: 65,
      technicalScore: 70,
      financialScore: 60,
      rank: 8,
      totalBidders: 10,
      deadline: '2024-01-30',
      department: 'Ministry of Works'
    },
    {
      id: 4,
      tenderTitle: 'IT Equipment Supply',
      bidAmount: '₦28M',
      submittedDate: '2024-01-25',
      status: 'pending',
      evaluationScore: null,
      technicalScore: null,
      financialScore: null,
      rank: null,
      totalBidders: 8,
      deadline: '2024-02-05',
      department: 'Ministry of Information'
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'success',
      title: 'Bid Awarded',
      message: 'Your bid for School Equipment Supply has been awarded!',
      time: '2 hours ago',
      read: false
    },
    {
      id: 2,
      type: 'info',
      title: 'New Tender Available',
      message: 'New tender: Agricultural Equipment Supply - Deadline: Feb 25, 2024',
      time: '1 day ago',
      read: false
    },
    {
      id: 3,
      type: 'warning',
      title: 'Document Required',
      message: 'Additional documents required for Healthcare Facility Construction bid',
      time: '2 days ago',
      read: true
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showNotifications, setShowNotifications] = useState(false);

  const StatCard = ({ title, value, icon, color, change, subtitle }) => (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e7eb',
      transition: 'all 0.3s ease'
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
          fontSize: '24px',
          color: 'white'
        }}>
          {icon}
        </div>
        {change && (
          <div style={{
            fontSize: '14px',
            color: change > 0 ? '#10b981' : '#ef4444',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <TrendingUp size={16} />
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
      {subtitle && (
        <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>
          {subtitle}
        </div>
      )}
    </div>
  );

  const TenderCard = ({ tender }) => {
    const getCategoryColor = (category) => {
      switch (category) {
        case 'Construction': return '#3b82f6';
        case 'Infrastructure': return '#10b981';
        case 'Supply': return '#f59e0b';
        case 'Services': return '#8b5cf6';
        case 'Agriculture': return '#059669';
        default: return '#6b7280';
      }
    };

    const getDaysLeft = (deadline) => {
      const today = new Date();
      const deadlineDate = new Date(deadline);
      const diffTime = deadlineDate - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    };

    const daysLeft = getDaysLeft(tender.deadline);

    return (
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '20px',
        border: '1px solid #e5e7eb',
        marginBottom: '16px',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = '0 8px 25px -3px rgba(0, 0, 0, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = 'none';
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div style={{ flex: 1 }}>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#1f2937',
              margin: '0 0 8px 0'
            }}>
              {tender.title}
            </h3>
            <p style={{
              fontSize: '14px',
              color: '#6b7280',
              margin: '0 0 8px 0'
            }}>
              {tender.department}
            </p>
            <p style={{
              fontSize: '13px',
              color: '#4b5563',
              margin: '0 0 12px 0',
              lineHeight: '1.4'
            }}>
              {tender.description}
            </p>
          </div>
          <div style={{
            padding: '4px 12px',
            borderRadius: '20px',
            background: getCategoryColor(tender.category) + '20',
            color: getCategoryColor(tender.category),
            fontSize: '12px',
            fontWeight: '600'
          }}>
            {tender.category}
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '16px' }}>
          <div>
            <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Budget</div>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>{tender.budget}</div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Deadline</div>
            <div style={{ 
              fontSize: '16px', 
              fontWeight: '600', 
              color: daysLeft <= 3 ? '#ef4444' : daysLeft <= 7 ? '#f59e0b' : '#10b981'
            }}>
              {tender.deadline}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Location</div>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>{tender.location}</div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Bidders</div>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>{tender.bidders}</div>
          </div>
        </div>

        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          paddingTop: '12px',
          borderTop: '1px solid #f3f4f6'
        }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <span style={{
              padding: '4px 8px',
              background: '#f3f4f6',
              borderRadius: '4px',
              fontSize: '12px',
              color: '#374151'
            }}>
              {tender.documents} docs required
            </span>
            {daysLeft > 0 && (
              <span style={{
                padding: '4px 8px',
                background: daysLeft <= 3 ? '#fee2e2' : daysLeft <= 7 ? '#fef3c7' : '#d1fae5',
                color: daysLeft <= 3 ? '#dc2626' : daysLeft <= 7 ? '#d97706' : '#059669',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: '500'
              }}>
                {daysLeft} days left
              </span>
            )}
          </div>
          
          <button
            onClick={() => navigate(`/supplier/tender/${tender.id}`)}
            style={{
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#2563eb'}
            onMouseLeave={(e) => e.target.style.background = '#3b82f6'}
          >
            View Details
          </button>
        </div>
      </div>
    );
  };

  const BidCard = ({ bid }) => {
    const getStatusColor = (status) => {
      switch (status) {
        case 'awarded': return '#10b981';
        case 'under_review': return '#f59e0b';
        case 'rejected': return '#ef4444';
        case 'pending': return '#6b7280';
        default: return '#6b7280';
      }
    };

    const getStatusText = (status) => {
      switch (status) {
        case 'awarded': return 'Awarded';
        case 'under_review': return 'Under Review';
        case 'rejected': return 'Rejected';
        case 'pending': return 'Pending';
        default: return status;
      }
    };

    const getStatusIcon = (status) => {
      switch (status) {
        case 'awarded': return <CheckCircle size={16} />;
        case 'under_review': return <Clock size={16} />;
        case 'rejected': return <XCircle size={16} />;
        case 'pending': return <AlertCircle size={16} />;
        default: return <AlertCircle size={16} />;
      }
    };

    return (
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '20px',
        border: '1px solid #e5e7eb',
        marginBottom: '16px',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = '0 8px 25px -3px rgba(0, 0, 0, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = 'none';
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <div style={{ flex: 1 }}>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#1f2937',
              margin: '0 0 8px 0'
            }}>
              {bid.tenderTitle}
            </h3>
            <p style={{
              fontSize: '14px',
              color: '#6b7280',
              margin: '0 0 8px 0'
            }}>
              {bid.department}
            </p>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            borderRadius: '20px',
            background: getStatusColor(bid.status) + '20',
            color: getStatusColor(bid.status),
            fontSize: '12px',
            fontWeight: '600'
          }}>
            {getStatusIcon(bid.status)}
            {getStatusText(bid.status)}
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '16px' }}>
          <div>
            <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Bid Amount</div>
            <div style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937' }}>{bid.bidAmount}</div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Submitted</div>
            <div style={{ fontSize: '14px', fontWeight: '500', color: '#1f2937' }}>{bid.submittedDate}</div>
          </div>
          {bid.evaluationScore && (
            <>
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Total Score</div>
                <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                  {bid.evaluationScore}/100
                </div>
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Rank</div>
                <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                  {bid.rank} of {bid.totalBidders}
                </div>
              </div>
            </>
          )}
        </div>

        {bid.evaluationScore && (
          <div style={{ 
            display: 'flex', 
            gap: '16px', 
            marginBottom: '16px',
            padding: '12px',
            background: '#f9fafb',
            borderRadius: '8px'
          }}>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Technical</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                {bid.technicalScore}/100
              </div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Financial</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                {bid.financialScore}/100
              </div>
            </div>
          </div>
        )}
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          paddingTop: '12px',
          borderTop: '1px solid #f3f4f6'
        }}>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            Deadline: {bid.deadline}
          </div>
          
          <button
            onClick={() => navigate(`/supplier/bid/${bid.id}`)}
            style={{
              background: '#f3f4f6',
              color: '#374151',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
            onMouseLeave={(e) => e.target.style.background = '#f3f4f6'}
          >
            View Details
          </button>
        </div>
      </div>
    );
  };

  const NotificationItem = ({ notification }) => {
    const getNotificationIcon = (type) => {
      switch (type) {
        case 'success': return <CheckCircle size={16} />;
        case 'warning': return <AlertCircle size={16} />;
        case 'info': return <Bell size={16} />;
        default: return <Bell size={16} />;
      }
    };

    const getNotificationColor = (type) => {
      switch (type) {
        case 'success': return '#10b981';
        case 'warning': return '#f59e0b';
        case 'info': return '#3b82f6';
        default: return '#6b7280';
      }
    };

    return (
      <div style={{
        padding: '12px',
        borderBottom: '1px solid #f3f4f6',
        cursor: 'pointer',
        background: notification.read ? 'white' : '#f0f9ff',
        transition: 'background 0.2s'
      }}
      onMouseEnter={(e) => e.target.style.background = '#f8fafc'}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          <div style={{
            color: getNotificationColor(notification.type),
            marginTop: '2px'
          }}>
            {getNotificationIcon(notification.type)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '4px' }}>
              {notification.title}
            </div>
            <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '4px' }}>
              {notification.message}
            </div>
            <div style={{ fontSize: '12px', color: '#9ca3af' }}>
              {notification.time}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const filteredTenders = availableTenders.filter(tender => {
    const matchesSearch = tender.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tender.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || tender.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const filteredBids = myBids.filter(bid => {
    const matchesSearch = bid.tenderTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || bid.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px'
      }}>
        <div>
          <h1 style={{
            fontSize: '28px',
            fontWeight: 'bold',
            color: '#1f2937',
            margin: '0 0 8px 0'
          }}>
            Welcome back, {user.firstName}!
          </h1>
          <p style={{
            fontSize: '16px',
            color: '#6b7280',
            margin: 0
          }}>
            Here's what's happening with your procurement activities
          </p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Notifications */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              style={{
                background: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '10px',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              <Bell size={20} />
              {notifications.filter(n => !n.read).length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: '#ef4444',
                  color: 'white',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  fontSize: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold'
                }}>
                  {notifications.filter(n => !n.read).length}
                </div>
              )}
            </button>
            
            {showNotifications && (
              <div style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                width: '320px',
                background: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                boxShadow: '0 10px 25px -3px rgba(0, 0, 0, 0.1)',
                zIndex: 1000,
                maxHeight: '400px',
                overflowY: 'auto'
              }}>
                <div style={{
                  padding: '16px',
                  borderBottom: '1px solid #e5e7eb',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', margin: 0 }}>Notifications</h3>
                  <button style={{
                    background: 'none',
                    border: 'none',
                    color: '#6b7280',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}>
                    Mark all read
                  </button>
                </div>
                {notifications.map(notification => (
                  <NotificationItem key={notification.id} notification={notification} />
                ))}
              </div>
            )}
          </div>

          {/* Search */}
          <div style={{ position: 'relative' }}>
            <Search style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af'
            }} size={20} />
            <input
              type="text"
              placeholder="Search tenders or bids..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: '10px 10px 10px 40px',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px',
                width: '250px'
              }}
            />
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '32px'
      }}>
        <StatCard
          title="Active Bids"
          value={stats.activeBids}
          icon={<FileText />}
          color="#3b82f6"
          change={12}
          subtitle="Under evaluation"
        />
        <StatCard
          title="Total Bids"
          value={stats.submittedBids}
          icon={<Award />}
          color="#10b981"
          change={8}
          subtitle="All time"
        />
        <StatCard
          title="Won Contracts"
          value={stats.wonContracts}
          icon={<CheckCircle />}
          color="#059669"
          change={15}
          subtitle="Success rate: 78%"
        />
        <StatCard
          title="Total Revenue"
          value={stats.totalRevenue}
          icon={<DollarSign />}
          color="#f59e0b"
          change={23}
          subtitle="From contracts"
        />
      </div>

      {/* Main Content */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Left Column - Available Tenders */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>
              Available Tenders
            </h2>
            <div style={{ display: 'flex', gap: '8px' }}>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                style={{
                  padding: '8px 12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '14px'
                }}
              >
                <option value="all">All Categories</option>
                <option value="Construction">Construction</option>
                <option value="Infrastructure">Infrastructure</option>
                <option value="Supply">Supply</option>
                <option value="Agriculture">Agriculture</option>
              </select>
            </div>
          </div>
          
          {filteredTenders.map(tender => (
            <TenderCard key={tender.id} tender={tender} />
          ))}
        </div>

        {/* Right Column - My Bids */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>
              My Bids
            </h2>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '1px solid #e5e7eb',
                borderRadius: '6px',
                fontSize: '14px'
              }}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="under_review">Under Review</option>
              <option value="awarded">Awarded</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          
          {filteredBids.map(bid => (
            <BidCard key={bid.id} bid={bid} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SupplierDashboard; 