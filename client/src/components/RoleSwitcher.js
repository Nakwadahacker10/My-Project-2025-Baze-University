import React, { useState } from 'react';
import { useAuth } from '../Context/AuthContext';

const RoleSwitcher = () => {
  const { user, switchUserRole, mockUsers } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return '#ef4444';
      case 'government': return '#3b82f6';
      case 'supplier': return '#10b981';
      case 'evaluator': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const handleRoleSwitch = (role) => {
    switchUserRole(role);
    setIsOpen(false);
  };

  if (!user) return null;

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: 'white',
          border: '1px solid #d1d5db',
          borderRadius: '0.5rem',
          padding: '0.5rem 1rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.875rem',
          color: '#374151',
          minWidth: '120px',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: getRoleColor(user.role)
          }}></div>
          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
        </div>
        <span style={{ fontSize: '0.75rem' }}>▼</span>
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: 0,
          background: 'white',
          border: '1px solid #e5e7eb',
          borderRadius: '0.5rem',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          minWidth: '200px',
          zIndex: 1000,
          marginTop: '0.5rem'
        }}>
          <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #f3f4f6' }}>
            <p style={{ margin: 0, fontSize: '0.75rem', color: '#6b7280', fontWeight: '500' }}>
              Switch Role
            </p>
          </div>
          {Object.entries(mockUsers).map(([role, mockUser]) => (
            <button
              key={role}
              onClick={() => handleRoleSwitch(role)}
              style={{
                width: '100%',
                textAlign: 'left',
                background: 'none',
                border: 'none',
                padding: '0.75rem 1rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontSize: '0.875rem',
                color: '#374151',
                transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.background = '#f9fafb'}
              onMouseLeave={(e) => e.target.style.background = 'transparent'}
            >
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: getRoleColor(role)
              }}></div>
              <div>
                <div style={{ fontWeight: '500' }}>
                  {mockUser.firstName} {mockUser.lastName}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default RoleSwitcher; 