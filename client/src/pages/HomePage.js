import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import {
  FileText, Users, Award, BarChart2, Settings, 
  Shield, Eye, CheckCircle, Gavel,
  TrendingUp, CheckSquare, LogOut, Calendar
} from 'lucide-react';
import ZamfaraLogo from '../components/ZamfaraLogo';
import { dashboardService } from '../services/api';

function HomePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    // eslint-disable-next-line
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const statsData = await dashboardService.getStats(user.role);
      const activitiesData = await dashboardService.getRecentActivities(user.role);
      setStats(statsData);
      setActivities(activitiesData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Role-based navigation cards
  const getNavigationCards = () => {
    const baseCards = [
      {
        title: 'Profile & Settings',
        description: 'Manage your account settings and preferences',
        icon: <Settings style={{ color: '#6b7280' }} />,
        path: '/settings',
        color: '#f3f4f6'
      }
    ];

    if (user.role === 'admin') {
      return [
        {
          title: 'Admin Dashboard',
          description: 'Full system administration and oversight',
          icon: <Shield style={{ color: '#ef4444' }} />,
          path: '/admin',
          color: '#fef2f2'
        },
        {
          title: 'Procurement Management',
          description: 'Manage all procurement processes and tenders',
          icon: <FileText style={{ color: '#3b82f6' }} />,
          path: '/procurement-management',
          color: '#eff6ff'
        },
        {
          title: 'Vendor Management',
          description: 'Manage supplier registrations and approvals',
          icon: <Users style={{ color: '#10b981' }} />,
          path: '/vendor-management',
          color: '#f0fdf4'
        },
        {
          title: 'Contract Management',
          description: 'Oversee contract lifecycle and compliance',
          icon: <Gavel style={{ color: '#f59e0b' }} />,
          path: '/contract-management',
          color: '#fffbeb'
        },
        {
          title: 'Analytics & Reports',
          description: 'View system analytics and generate reports',
          icon: <BarChart2 style={{ color: '#8b5cf6' }} />,
          path: '/analytics',
          color: '#faf5ff'
        },
        {
          title: 'Account Management',
          description: 'Manage user accounts and permissions',
          icon: <Users style={{ color: '#ec4899' }} />,
          path: '/account-management',
          color: '#fdf2f8'
        },
        ...baseCards
      ];
    }

    if (['procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor'].includes(user.role)) {
      return [
        {
          title: 'Government Dashboard',
          description: 'Procurement oversight and management',
          icon: <Shield style={{ color: '#3b82f6' }} />,
          path: '/government',
          color: '#eff6ff'
        },
        {
          title: 'Create Tender',
          description: 'Create new procurement opportunities',
          icon: <FileText style={{ color: '#10b981' }} />,
          path: '/create-tender',
          color: '#f0fdf4'
        },
        {
          title: 'Review Bids',
          description: 'Evaluate and review submitted bids',
          icon: <CheckCircle style={{ color: '#f59e0b' }} />,
          path: '/review-bids',
          color: '#fffbeb'
        },
        {
          title: 'Procurement Management',
          description: 'Manage ongoing procurement processes',
          icon: <BarChart2 style={{ color: '#8b5cf6' }} />,
          path: '/procurement-management',
          color: '#faf5ff'
        },
        {
          title: 'Analytics',
          description: 'View procurement analytics and insights',
          icon: <TrendingUp style={{ color: '#ec4899' }} />,
          path: '/analytics',
          color: '#fdf2f8'
        },
        ...baseCards
      ];
    }

    if (user.role === 'supplier') {
      return [
        {
          title: 'Supplier Dashboard',
          description: 'View your supplier overview and statistics',
          icon: <Shield style={{ color: '#10b981' }} />,
          path: '/supplier',
          color: '#f0fdf4'
        },
        {
          title: 'Available Tenders',
          description: 'Browse and apply for procurement opportunities',
          icon: <Eye style={{ color: '#3b82f6' }} />,
          path: '/supplier/tenders',
          color: '#eff6ff'
        },
        {
          title: 'My Bids',
          description: 'Track your submitted bids and their status',
          icon: <CheckSquare style={{ color: '#f59e0b' }} />,
          path: '/supplier/my-bids',
          color: '#fffbeb'
        },
        {
          title: 'Awards & Contracts',
          description: 'View awarded contracts and agreements',
          icon: <Award style={{ color: '#8b5cf6' }} />,
          path: '/supplier/award',
          color: '#faf5ff'
        },
        ...baseCards
      ];
    }

    if (user.role === 'evaluator') {
      return [
        {
          title: 'Evaluator Dashboard',
          description: 'Bid evaluation and assessment tools',
          icon: <Shield style={{ color: '#8b5cf6' }} />,
          path: '/evaluator',
          color: '#faf5ff'
        },
        {
          title: 'Bid Evaluation',
          description: 'Evaluate submitted bids and proposals',
          icon: <CheckCircle style={{ color: '#10b981' }} />,
          path: '/bids',
          color: '#f0fdf4'
        },
        {
          title: 'Reports',
          description: 'Generate evaluation reports and assessments',
          icon: <FileText style={{ color: '#3b82f6' }} />,
          path: '/reports',
          color: '#eff6ff'
        },
        ...baseCards
      ];
    }

    return baseCards;
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navigationCards = getNavigationCards();

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#f8fafc', 
      padding: '2rem',
      fontFamily: 'Inter, sans-serif'
    }}>
      {/* Header with Logo */}
      <header style={{
        background: 'white',
        borderBottom: '1px solid #e5e7eb',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
      }}>
        <ZamfaraLogo size="medium" showText={true} />
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <span style={{
            color: '#6b7280',
            fontSize: '0.9rem'
          }}>
            {user.firstName} {user.lastName} ({user.role.replace('_', ' ')})
          </span>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              background: '#fee2e2',
              color: '#b91c1c',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: '500',
              transition: 'background 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.background = '#fecaca'}
            onMouseLeave={(e) => e.target.style.background = '#fee2e2'}
          >
            <LogOut style={{ width: '16px', height: '16px' }} />
            Logout
          </button>
        </div>
      </header>

      {/* Welcome Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '20px',
        padding: '3rem 2rem',
        color: 'white',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 'bold',
          marginBottom: '0.5rem'
        }}>
          Welcome back, {user.firstName}!
        </h1>
        <p style={{
          fontSize: '1.2rem',
          opacity: 0.9,
          marginBottom: '1rem'
        }}>
          {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Dashboard
        </p>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(255,255,255,0.2)',
          padding: '0.5rem 1rem',
          borderRadius: '25px',
          fontSize: '0.9rem'
        }}>
          <Calendar style={{ width: '16px', height: '16px' }} />
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>

      {/* Statistics Cards */}
      {stats.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {stats.map((stat, index) => (
            <div key={index} style={{
              background: 'white',
              borderRadius: '15px',
              padding: '1.5rem',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
              border: '1px solid #e5e7eb'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.5rem'
              }}>
                <span style={{
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  color: '#1f2937'
                }}>
                  {stat.value}
                </span>
                {stat.icon}
              </div>
              <p style={{
                color: '#6b7280',
                fontSize: '0.9rem',
                margin: 0
              }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Navigation Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem'
      }}>
        {navigationCards.map((card, index) => (
          <div
            key={index}
            onClick={() => navigate(card.path)}
            style={{
              background: card.color,
              borderRadius: '15px',
              padding: '2rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              border: '1px solid #e5e7eb',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px)';
              e.target.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                background: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '1rem',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
              }}>
                {card.icon}
              </div>
              <h3 style={{
                margin: 0,
                fontSize: '1.25rem',
                fontWeight: '600',
                color: '#1f2937'
              }}>
                {card.title}
              </h3>
            </div>
            <p style={{
              color: '#6b7280',
              fontSize: '0.95rem',
              lineHeight: '1.5',
              margin: 0
            }}>
              {card.description}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{
        marginTop: '3rem',
        background: 'white',
        borderRadius: '15px',
        padding: '2rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
        border: '1px solid #e5e7eb'
      }}>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          color: '#1f2937',
          marginBottom: '1rem'
        }}>
          Quick Actions
        </h3>
        <div style={{
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => navigate('/settings')}
            style={{
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '0.75rem 1.5rem',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: '500',
              transition: 'background 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.background = '#2563eb'}
            onMouseLeave={(e) => e.target.style.background = '#3b82f6'}
          >
            Update Profile
          </button>
          <button
            onClick={() => window.open('/help', '_blank')}
            style={{
              background: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '0.75rem 1.5rem',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: '500',
              transition: 'background 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.background = '#059669'}
            onMouseLeave={(e) => e.target.style.background = '#10b981'}
          >
            Get Help
          </button>
          <button
            onClick={() => navigate('/reports')}
            style={{
              background: '#8b5cf6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '0.75rem 1.5rem',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: '500',
              transition: 'background 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.background = '#7c3aed'}
            onMouseLeave={(e) => e.target.style.background = '#8b5cf6'}
          >
            View Reports
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
