import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import { useTheme } from '../Context/ThemeContext';
import ZamfaraLogo from './ZamfaraLogo';
import RoleSwitcher from './RoleSwitcher';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardPath = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'admin': return '/admin';
      case 'government': return '/government';
      case 'supplier': return '/supplier';
      case 'evaluator': return '/evaluator';
      default: return '/';
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return '#ef4444';
      case 'government': return '#3b82f6';
      case 'supplier': return '#10b981';
      case 'evaluator': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  if (!user) return null;

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: 'white',
      borderBottom: '1px solid #e5e7eb',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '70px'
      }}>
        {/* Logo and Brand */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <ZamfaraLogo />
            <div style={{ marginLeft: '12px' }}>
              <h1 style={{
                margin: 0,
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#1f2937'
              }}>
                APMS
              </h1>
              <p style={{
                margin: 0,
                fontSize: '0.75rem',
                color: '#6b7280',
                fontWeight: '500'
              }}>
                Zamfara State
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link to={getDashboardPath()} style={{
            textDecoration: 'none',
            color: '#374151',
            fontWeight: '500',
            padding: '0.5rem 1rem',
            borderRadius: '0.5rem',
            transition: 'all 0.2s'
          }} onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}>
            Dashboard
          </Link>

          {/* Role-specific navigation */}
          {user.role === 'admin' && (
            <>
              <Link to="/procurement-management" style={{
                textDecoration: 'none',
                color: '#374151',
                fontWeight: '500',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                transition: 'all 0.2s'
              }} onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}>
                Procurement
              </Link>
              <Link to="/vendor-management" style={{
                textDecoration: 'none',
                color: '#374151',
                fontWeight: '500',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                transition: 'all 0.2s'
              }} onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}>
                Vendors
              </Link>
            </>
          )}

          {user.role === 'government' && (
            <>
              <Link to="/create-tender" style={{
                textDecoration: 'none',
                color: '#374151',
                fontWeight: '500',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                transition: 'all 0.2s'
              }} onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}>
                Create Tender
              </Link>
              <Link to="/bids" style={{
                textDecoration: 'none',
                color: '#374151',
                fontWeight: '500',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                transition: 'all 0.2s'
              }} onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}>
                Bids
              </Link>
            </>
          )}

          {user.role === 'supplier' && (
            <>
              <Link to="/supplier/tenders" style={{
                textDecoration: 'none',
                color: '#374151',
                fontWeight: '500',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                transition: 'all 0.2s'
              }} onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}>
                Tenders
              </Link>
              <Link to="/supplier/my-bids" style={{
                textDecoration: 'none',
                color: '#374151',
                fontWeight: '500',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                transition: 'all 0.2s'
              }} onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}>
                My Bids
              </Link>
            </>
          )}

          {user.role === 'evaluator' && (
            <Link to="/review-bids" style={{
              textDecoration: 'none',
              color: '#374151',
              fontWeight: '500',
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              transition: 'all 0.2s'
            }} onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}>
              Review Bids
            </Link>
          )}

          {/* Common Links */}
          <Link to="/reports" style={{
            textDecoration: 'none',
            color: '#374151',
            fontWeight: '500',
            padding: '0.5rem 1rem',
            borderRadius: '0.5rem',
            transition: 'all 0.2s'
          }} onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}>
            Reports
          </Link>
        </div>

        {/* User Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Role Switcher */}
          <RoleSwitcher />

          {/* User Info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: getRoleColor(user.role),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '0.875rem',
              fontWeight: 'bold'
            }}>
              {user.firstName.charAt(0)}{user.lastName.charAt(0)}
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: '500', color: '#374151' }}>
                {user.firstName} {user.lastName}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                {user.email}
              </div>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            style={{
              background: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              padding: '0.5rem 1rem',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: '500',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#dc2626'}
            onMouseLeave={(e) => e.target.style.background = '#ef4444'}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          fontSize: '1.5rem',
          cursor: 'pointer',
          padding: '0.5rem'
        }}
      >
        ☰
      </button>
    </nav>
  );
};

export default Navbar;