// Full GovernmentDashboard component with inline styling
// Note: This is a long file due to all inline styles being inlined
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import {
  Menu, X, LayoutDashboard, FileText, Briefcase, Award, Settings, Bell, Search,
  CheckSquare, LogOut, Users, BarChart2, TrendingUp, DollarSign, AlertCircle
} from 'lucide-react';
import ZamfaraLogo from '../components/ZamfaraLogo';
import { dashboardService } from '../services/api';

function GovernmentDashboard() {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardStats, setDashboardStats] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [upcomingDeadlines, setUpcomingDeadlines] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [stats, activities, deadlines] = await Promise.all([
        dashboardService.getStats('government'),
        dashboardService.getRecentActivities('government'),
        dashboardService.getUpcomingDeadlines('government')
      ]);
      
      setDashboardStats(stats);
      setRecentActivities(activities);
      setUpcomingDeadlines(deadlines);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getRoleDisplayName = (role) => {
    const roleNames = {
      'procurement_officer': 'Procurement Officer',
      'head_of_department': 'Head of Department',
      'director': 'Director',
      'permanent_secretary': 'Permanent Secretary',
      'commissioner': 'Commissioner',
      'governor': 'Executive Governor',
      'evaluator': 'Evaluator',
      'auditor': 'Auditor',
      'legal_officer': 'Legal Officer'
    };
    return roleNames[role] || role;
  };

  const getNavItems = () => {
    return [
      { label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/government' },
      { label: 'Create Tender', icon: <FileText size={20} />, path: '/create-tender' },
      { label: 'Bids', icon: <Briefcase size={20} />, path: '/bids' },
      { label: 'Review Bids', icon: <CheckSquare size={20} />, path: '/review-bids' },
      { label: 'Procurement Management', icon: <BarChart2 size={20} />, path: '/procurement-management' },
      { label: 'Vendor Management', icon: <Users size={20} />, path: '/vendor-management' },
      { label: 'Analytics', icon: <TrendingUp size={20} />, path: '/analytics' },
      { label: 'Settings', icon: <Settings size={20} />, path: '/settings' }
    ];
  };

  // Helper function to get icon component
  const getIconComponent = (iconName) => {
    const iconMap = {
      '📄': <FileText style={{ color: '#3b82f6' }} />,
      '✅': <CheckSquare style={{ color: '#10b981' }} />,
      '💰': <DollarSign style={{ color: '#f59e0b' }} />,
      '🏆': <Award style={{ color: '#8b5cf6' }} />,
      '📋': <Briefcase style={{ color: '#10b981' }} />,
      '👥': <Users style={{ color: '#8b5cf6' }} />
    };
    return iconMap[iconName] || <FileText style={{ color: '#3b82f6' }} />;
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f3f4f6' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', marginBottom: '16px' }}>🔄</div>
          <p style={{ fontSize: '18px', color: '#6b7280' }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f3f4f6' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px', padding: '24px' }}>
          <AlertCircle style={{ fontSize: '48px', color: '#ef4444', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827', marginBottom: '12px' }}>Error Loading Dashboard</h3>
          <p style={{ fontSize: '16px', color: '#6b7280', marginBottom: '20px' }}>{error}</p>
          <button 
            onClick={fetchDashboardData}
            style={{ 
              padding: '12px 24px', 
              background: '#3b82f6', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#f9fafb' }}>
      <header style={{ background: '#ffffff', borderBottom: '1px solid #e5e7eb', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ padding: '8px', borderRadius: '8px', border: 'none', background: '#f3f4f6', cursor: 'pointer' }}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827' }}>Government Dashboard</h1>
            <p style={{ fontSize: '14px', color: '#6b7280' }}>Welcome back, {getRoleDisplayName(user.role)}</p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <Search style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: '#9ca3af' }} size={20} />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ padding: '8px 12px 8px 36px', border: '1px solid #e5e7eb', borderRadius: '8px', width: '200px' }}
            />
          </div>
          <button style={{ padding: '8px', borderRadius: '8px', background: '#f3f4f6', border: 'none', cursor: 'pointer' }}>
            <Bell size={20} />
          </button>
          <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: '#fee2e2', color: '#b91c1c', borderRadius: '8px', border: 'none', cursor: 'pointer' }}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1 }}>
        <aside style={{ width: sidebarOpen ? '240px' : '64px', background: '#1e3a8a', color: '#ffffff', transition: 'width 0.3s', minHeight: '100vh', padding: '16px' }}>
          <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ZamfaraLogo size="small" showText={sidebarOpen} variant="white" />
          </div>
          <nav>
            {getNavItems().map((item) => (
              <button 
                key={item.label} 
                onClick={() => navigate(item.path)} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px', 
                  width: '100%', 
                  background: 'none', 
                  color: '#ffffff', 
                  padding: '12px 16px', 
                  border: 'none', 
                  textAlign: 'left', 
                  borderRadius: '8px', 
                  marginBottom: '8px',
                  cursor: 'pointer',
                  transition: 'background 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
                onMouseLeave={(e) => e.target.style.background = 'none'}
              >
                {item.icon}
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
        </aside>

        <main style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          {/* Dashboard Stats */}
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', marginBottom: '20px' }}>Dashboard Overview</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
              {dashboardStats.map((stat, index) => (
                <div key={index} style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '24px',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    {getIconComponent(stat.icon)}
                    <span style={{ fontSize: '14px', color: stat.change.startsWith('+') ? '#10b981' : '#ef4444' }}>
                      {stat.change}
                    </span>
                  </div>
                  <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#111827', marginBottom: '8px' }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities and Upcoming Deadlines */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
            {/* Recent Activities */}
            <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', marginBottom: '20px' }}>Recent Activities</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {recentActivities.map((activity) => (
                  <div key={activity.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '8px', background: '#f9fafb' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
                      {activity.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>{activity.title}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>{activity.type} • {activity.time}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '12px', fontWeight: '600', color: '#10b981' }}>
                        {activity.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Deadlines */}
            <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', marginBottom: '20px' }}>Upcoming Deadlines</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {upcomingDeadlines.map((deadline) => (
                  <div key={deadline.id} style={{ 
                    padding: '16px', 
                    borderRadius: '8px', 
                    background: deadline.type === 'urgent' ? '#fef2f2' : '#f0f9ff',
                    border: deadline.type === 'urgent' ? '1px solid #fecaca' : '1px solid #bae6fd'
                  }}>
                    <div style={{ fontSize: '14px', fontWeight: '500', color: '#111827', marginBottom: '4px' }}>
                      {deadline.title}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
                      {deadline.project}
                    </div>
                    <div style={{ fontSize: '12px', color: deadline.type === 'urgent' ? '#dc2626' : '#0284c7' }}>
                      {new Date(deadline.date).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ marginTop: '32px', background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', marginBottom: '20px' }}>Quick Actions</h3>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <button
                onClick={() => navigate('/create-tender')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 20px',
                  background: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                <FileText size={16} />
                Create New Tender
              </button>
              <button
                onClick={() => navigate('/review-bids')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 20px',
                  background: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                <CheckSquare size={16} />
                Review Bids
              </button>
              <button
                onClick={() => navigate('/vendor-management')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 20px',
                  background: '#8b5cf6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                <Users size={16} />
                Manage Vendors
              </button>
              <button
                onClick={() => navigate('/analytics')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 20px',
                  background: '#f59e0b',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                <BarChart2 size={16} />
                View Analytics
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default GovernmentDashboard;
