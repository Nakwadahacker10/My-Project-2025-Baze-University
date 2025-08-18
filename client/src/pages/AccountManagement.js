import React, { useState, useEffect } from 'react';
import { Eye, UserX, UserCheck, RefreshCcw, Search, Users, Shield, Briefcase, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const mockAccounts = [
  {
    id: 'U-001',
    name: 'John Doe',
    email: 'john@abcconstruction.com',
    role: 'Vendor',
    status: 'Active',
    lastLogin: '2024-06-01 10:23',
  },
  {
    id: 'U-002',
    name: 'Mary Smith',
    email: 'mary@zamfara.gov.ng',
    role: 'Government',
    status: 'Suspended',
    lastLogin: '2024-05-30 14:10',
  },
  {
    id: 'U-003',
    name: 'Ahmed Musa',
    email: 'ahmed@evaluator.com',
    role: 'Evaluator',
    status: 'Active',
    lastLogin: '2024-06-02 09:00',
  },
  {
    id: 'U-004',
    name: 'Jane Vendor',
    email: 'jane@vendor.com',
    role: 'Vendor',
    status: 'Suspended',
    lastLogin: '2024-05-28 16:45',
  },
  {
    id: 'U-005',
    name: 'Admin User',
    email: 'admin@zamfara.gov.ng',
    role: 'Admin',
    status: 'Active',
    lastLogin: '2024-06-02 08:00',
  },
];

const roleIcons = {
  Vendor: <Briefcase size={18} color="#3b82f6" />,
  Government: <Shield size={18} color="#10b981" />,
  Evaluator: <Users size={18} color="#f59e0b" />,
  Admin: <Shield size={18} color="#8b5cf6" />,
};

const AccountManagement = () => {
  const [accounts, setAccounts] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setAccounts(mockAccounts);
      setLoading(false);
    }, 800);
  }, []);

  const handleAction = (id, action) => {
    setAccounts(prev => prev.map(acc => {
      if (acc.id === id) {
        if (action === 'suspend') return { ...acc, status: 'Suspended' };
        if (action === 'reactivate') return { ...acc, status: 'Active' };
      }
      return acc;
    }));
    setMessage({ type: 'success', text: `Account ${action === 'suspend' ? 'suspended' : 'reactivated'} successfully!` });
    setTimeout(() => setMessage(null), 2500);
  };

  const handleResetPassword = (id) => {
    setMessage({ type: 'success', text: 'Password reset link sent!' });
    setTimeout(() => setMessage(null), 2500);
  };

  const filteredAccounts = accounts.filter(acc => {
    const matchesSearch = acc.name.toLowerCase().includes(search.toLowerCase()) || acc.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = filter === 'All' || acc.role === filter;
    return matchesSearch && matchesRole;
  });

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
        <button
          onClick={() => navigate(-1)}
          style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <ArrowLeft size={20} /> Back
        </button>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1f2937', marginLeft: 16 }}>Account Management</h1>
      </div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: '100%', padding: '12px 40px 12px 16px', border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16 }}
          />
          <Search style={{ position: 'absolute', right: 12, top: 12, color: '#9ca3af' }} size={20} />
        </div>
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          style={{ padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: 8, fontSize: 16 }}
        >
          <option value="All">All Roles</option>
          <option value="Vendor">Vendor</option>
          <option value="Evaluator">Evaluator</option>
          <option value="Government">Government</option>
          <option value="Admin">Admin</option>
        </select>
      </div>
      {message && (
        <div style={{
          padding: 16,
          marginBottom: 16,
          borderRadius: 10,
          backgroundColor: message.type === 'success' ? '#d1fae5' : '#fee2e2',
          color: message.type === 'success' ? '#065f46' : '#991b1b',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 8
        }}>
          {message.text}
        </div>
      )}
      <div style={{ background: 'white', borderRadius: 16, border: '1px solid #e5e7eb', overflow: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#f3f4f6' }}>
            <tr>
              <th style={{ padding: 16, textAlign: 'left', fontWeight: 600, color: '#374151' }}>Name</th>
              <th style={{ padding: 16, textAlign: 'left', fontWeight: 600, color: '#374151' }}>Email</th>
              <th style={{ padding: 16, textAlign: 'left', fontWeight: 600, color: '#374151' }}>Role</th>
              <th style={{ padding: 16, textAlign: 'left', fontWeight: 600, color: '#374151' }}>Status</th>
              <th style={{ padding: 16, textAlign: 'left', fontWeight: 600, color: '#374151' }}>Last Login</th>
              <th style={{ padding: 16, textAlign: 'center', fontWeight: 600, color: '#374151' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 32, color: '#6b7280' }}>Loading accounts...</td></tr>
            ) : filteredAccounts.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 32, color: '#ef4444' }}>No accounts found</td></tr>
            ) : filteredAccounts.map(acc => (
              <tr key={acc.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: 16, fontWeight: 500, color: '#1f2937', display: 'flex', alignItems: 'center', gap: 8 }}>
                  {roleIcons[acc.role]} {acc.name}
                </td>
                <td style={{ padding: 16, color: '#374151' }}>{acc.email}</td>
                <td style={{ padding: 16, color: '#374151' }}>{acc.role}</td>
                <td style={{ padding: 16 }}>
                  <span style={{
                    padding: '4px 10px',
                    borderRadius: 6,
                    background: acc.status === 'Active' ? '#d1fae5' : '#fee2e2',
                    color: acc.status === 'Active' ? '#065f46' : '#991b1b',
                    fontWeight: 600,
                    fontSize: 13
                  }}>{acc.status}</span>
                </td>
                <td style={{ padding: 16, color: '#6b7280' }}>{acc.lastLogin}</td>
                <td style={{ padding: 16, textAlign: 'center' }}>
                  <button
                    onClick={() => {
                      if (acc.role === 'Vendor') {
                        navigate(`/vendors/${acc.id}`);
                      } else {
                        // For non-vendor accounts, show account details in a modal or alert
                        alert(`View details for ${acc.name} (${acc.role}) - This feature is under development`);
                      }
                    }}
                    style={{ background: '#3b82f6', color: 'white', border: 'none', borderRadius: 6, padding: '8px 12px', marginRight: 8, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    title="View Details"
                  >
                    <Eye size={16} />
                  </button>
                  {acc.status === 'Active' ? (
                    <button
                      onClick={() => handleAction(acc.id, 'suspend')}
                      style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: 6, padding: '8px 12px', marginRight: 8, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                      title="Suspend Account"
                    >
                      <UserX size={16} />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAction(acc.id, 'reactivate')}
                      style={{ background: '#10b981', color: 'white', border: 'none', borderRadius: 6, padding: '8px 12px', marginRight: 8, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                      title="Reactivate Account"
                    >
                      <UserCheck size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => handleResetPassword(acc.id)}
                    style={{ background: '#f59e0b', color: 'white', border: 'none', borderRadius: 6, padding: '8px 12px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    title="Reset Password"
                  >
                    <RefreshCcw size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AccountManagement; 