import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import {
  BarChart2, CheckSquare, FileText, TrendingUp, Settings, LogOut, Search, Bell,
  AlertCircle, Clock, Star, Award, Users, Calendar
} from 'lucide-react';
import ZamfaraLogo from '../components/ZamfaraLogo';
import { dashboardService } from '../services/api';

const EvaluatorDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardStats, setDashboardStats] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [upcomingEvaluations, setUpcomingEvaluations] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [stats, activities, deadlines] = await Promise.all([
        dashboardService.getStats('evaluator'),
        dashboardService.getRecentActivities('evaluator'),
        dashboardService.getUpcomingDeadlines('evaluator')
      ]);
      
      setDashboardStats(stats);
      setRecentActivities(activities);
      setUpcomingEvaluations(deadlines);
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

  const getNavItems = () => {
    return [
      { label: 'Dashboard', icon: <BarChart2 size={20} />, path: '/evaluator' },
      { label: 'Bid Evaluation', icon: <CheckSquare size={20} />, path: '/bids' },
      { label: 'Review Bids', icon: <FileText size={20} />, path: '/review-bids' },
      { label: 'Reports', icon: <TrendingUp size={20} />, path: '/reports' },
      { label: 'Settings', icon: <Settings size={20} />, path: '/settings' }
    ];
  };

  // Helper function to get icon component
  const getIconComponent = (iconName) => {
    const iconMap = {
      '📋': <CheckSquare style={{ color: '#3b82f6' }} />,
      '✅': <CheckSquare style={{ color: '#10b981' }} />,
      '⏳': <Clock style={{ color: '#f59e0b' }} />,
      '📊': <BarChart2 style={{ color: '#8b5cf6' }} />
    };
    return iconMap[iconName] || <CheckSquare style={{ color: '#3b82f6' }} />;
  };

  // Helper function to get priority color
  const getPriorityColor = (priority) => {
    const colors = {
      'High': '#ef4444',
      'Medium': '#f59e0b',
      'Low': '#10b981'
    };
    return colors[priority] || '#6b7280';
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f3f4f6' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', marginBottom: '16px' }}>🔄</div>
          <p style={{ fontSize: '18px', color: '#6b7280' }}>Loading evaluator dashboard...</p>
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
            {sidebarOpen ? <span>✕</span> : <span>☰</span>}
          </button>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827' }}>Evaluator Dashboard</h1>
            <p style={{ fontSize: '14px', color: '#6b7280' }}>Welcome back, {user?.firstName} {user?.lastName} - Bid Evaluator</p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <Search style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: '#9ca3af' }} size={20} />
            <input
              type="text"
              placeholder="Search evaluations..."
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
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', marginBottom: '20px' }}>Evaluation Overview</h2>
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

          {/* Recent Evaluations and Upcoming Evaluations */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
            {/* Recent Evaluations */}
            <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', marginBottom: '20px' }}>Recent Evaluations</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {recentActivities.map((activity) => (
                  <div key={activity.id} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px', 
                    padding: '16px', 
                    borderRadius: '8px', 
                    background: '#f9fafb',
                    border: '1px solid #e5e7eb'
                  }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                      <CheckSquare size={20} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>{activity.project}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>{activity.company} • {activity.date}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '14px', fontWeight: '600', color: activity.score === 'Pending' ? '#f59e0b' : '#10b981' }}>
                        {activity.score}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>{activity.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Evaluations */}
            <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', marginBottom: '20px' }}>Upcoming Evaluations</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {upcomingEvaluations.map((evaluation) => (
                  <div key={evaluation.id} style={{ 
                    padding: '16px', 
                    borderRadius: '8px', 
                    background: '#f0f9ff',
                    border: '1px solid #bae6fd'
                  }}>
                    <div style={{ fontSize: '14px', fontWeight: '500', color: '#111827', marginBottom: '4px' }}>
                      {evaluation.project}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                      Deadline: {evaluation.deadline}
                    </div>
                    <div style={{ 
                      display: 'inline-block',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '500',
                      color: 'white',
                      background: getPriorityColor(evaluation.priority)
                    }}>
                      {evaluation.priority} Priority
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
                onClick={() => navigate('/bids')}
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
                <CheckSquare size={16} />
                Start Evaluation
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
                <FileText size={16} />
                Review Bids
              </button>
              <button
                onClick={() => navigate('/reports')}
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
                <TrendingUp size={16} />
                Generate Reports
              </button>
              <button
                onClick={() => navigate('/settings')}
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
                <Settings size={16} />
                Settings
              </button>
            </div>
          </div>

          {/* Evaluation Performance Summary */}
          <div style={{ marginTop: '32px', background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', marginBottom: '20px' }}>Performance Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              <div style={{ textAlign: 'center', padding: '20px', background: '#f0f9ff', borderRadius: '8px' }}>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#0284c7', marginBottom: '8px' }}>8.5</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Average Score</div>
              </div>
              <div style={{ textAlign: 'center', padding: '20px', background: '#f0fdf4', borderRadius: '8px' }}>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#16a34a', marginBottom: '8px' }}>87%</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Completion Rate</div>
              </div>
              <div style={{ textAlign: 'center', padding: '20px', background: '#fef3c7', borderRadius: '8px' }}>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#d97706', marginBottom: '8px' }}>2.3</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Avg Days per Evaluation</div>
              </div>
              <div style={{ textAlign: 'center', padding: '20px', background: '#f3e8ff', borderRadius: '8px' }}>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#9333ea', marginBottom: '8px' }}>15</div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Total Evaluations</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default EvaluatorDashboard;
