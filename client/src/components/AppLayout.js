import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

export default function AppLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New tender available', message: 'Healthcare construction project', time: '2 min ago', unread: true },
    { id: 2, title: 'Bid status updated', message: 'Your bid is under review', time: '1 hour ago', unread: true },
    { id: 3, title: 'System maintenance', message: 'Scheduled for tonight', time: '3 hours ago', unread: false }
  ]);
  const [notificationDropdownOpen, setNotificationDropdownOpen] = useState(false);

  const currentRole = user?.role || 'admin';
  const currentName = user?.firstName || 'Guest User';

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setUserMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
    }
  };

  const handleClickOutside = (event) => {
    if (userMenuOpen && !event.target.closest('.user-menu')) {
      setUserMenuOpen(false);
    }
    if (mobileMenuOpen && !event.target.closest('.mobile-menu-button') && !event.target.closest('.mobile-menu')) {
      setMobileMenuOpen(false);
    }
    if (notificationDropdownOpen && !event.target.closest('.notifications-container')) {
      setNotificationDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [userMenuOpen, mobileMenuOpen, notificationDropdownOpen]);

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Announcement Bar */}
      <div style={{
        background: 'linear-gradient(135deg, #1e40af, #3b82f6)',
        color: 'white',
        textAlign: 'center',
        padding: '8px 16px',
        fontWeight: '600',
        fontSize: '14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px'
      }}>
        <span>⚡</span>
        <span>Welcome to Zamfara State APMS - Streamlining Procurement for Better Governance</span>
        <span>⚡</span>
      </div>

      {/* Header */}
      <header style={{
        background: 'white',
        borderBottom: '1px solid #e5e7eb',
        padding: '16px 24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #1e40af, #3b82f6)',
              color: 'white',
              padding: '8px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '20px' }}>🛡️</span>
            </div>
            <div>
              <h1 style={{
                margin: 0,
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#1f2937',
                lineHeight: '1'
              }}>
                APMS
              </h1>
              <p style={{
                margin: 0,
                fontSize: '12px',
                color: '#6b7280',
                fontWeight: '500'
              }}>
                Zamfara State
              </p>
            </div>
          </div>

          {/* User Info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #3b82f6, #1e40af)',
              color: 'white',
              padding: '8px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '16px' }}>👤</span>
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>
                {user?.firstName} {user?.lastName}
              </div>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>
                {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ padding: '24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {children}
        </div>
      </main>
    </div>
  );
} 