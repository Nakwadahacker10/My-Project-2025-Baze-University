import React, { useState, useEffect } from 'react';
import { UserCheck, UserX, Clock, AlertTriangle, CheckCircle, Users } from 'lucide-react';

export default function VendorApproval() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processingVendorId, setProcessingVendorId] = useState(null);
  const [message, setMessage] = useState(null);

  // Mock data for demonstration
  const mockVendors = [
    {
      _id: '1',
      company: 'ABC Construction Ltd',
      name: 'ABC Construction Ltd',
      email: 'info@abcconstruction.com',
      phone: '+234 803 123 4567',
      address: '123 Main Street, Gusau, Zamfara State',
      category: 'Construction',
      registrationDate: '2024-01-15'
    },
    {
      _id: '2',
      company: 'XYZ Medical Supplies',
      name: 'XYZ Medical Supplies',
      email: 'contact@xyzmedical.com',
      phone: '+234 803 234 5678',
      address: '456 Health Avenue, Gusau, Zamfara State',
      category: 'Medical',
      registrationDate: '2024-01-10'
    },
    {
      _id: '3',
      company: 'GreenTech Solutions',
      name: 'GreenTech Solutions',
      email: 'hello@greentech.com',
      phone: '+234 803 345 6789',
      address: '789 Tech Road, Gusau, Zamfara State',
      category: 'Technology',
      registrationDate: '2024-01-05'
    }
  ];

  // Simulate API call
  const fetchPendingVendors = async () => {
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setVendors(mockVendors);
    } catch (err) {
      console.error('Error fetching pending vendors:', err);
      setError('Failed to fetch pending vendor requests. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingVendors();
  }, []);

  const handleApprove = async (vendorId) => {
    setProcessingVendorId(vendorId);
    setMessage(null);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Remove the approved vendor from the list
      setVendors(vendors.filter((vendor) => vendor._id !== vendorId));
      setMessage({ type: 'success', text: 'Vendor approved successfully!' });
    } catch (err) {
      console.error('Error approving vendor:', err);
      setMessage({
        type: 'error',
        text: 'Failed to approve vendor. Please try again.',
      });
    } finally {
      setProcessingVendorId(null);
    }
    setTimeout(() => setMessage(null), 5000);
  };

  const handleReject = async (vendorId) => {
    setProcessingVendorId(vendorId);
    setMessage(null);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Remove the rejected vendor from the list
      setVendors(vendors.filter((vendor) => vendor._id !== vendorId));
      setMessage({ type: 'success', text: 'Vendor rejected successfully!' });
    } catch (err) {
      console.error('Error rejecting vendor:', err);
      setMessage({
        type: 'error',
        text: 'Failed to reject vendor. Please try again.',
      });
    } finally {
      setProcessingVendorId(null);
    }
    setTimeout(() => setMessage(null), 5000);
  };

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
          Vendor Approval
        </h1>
        <p style={{
          fontSize: '16px',
          color: '#6b7280',
          margin: 0
        }}>
          Review and approve pending vendor registration requests.
        </p>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: '#f59e0b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white'
            }}>
              <Clock size={24} />
            </div>
            <div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937' }}>
                {vendors.length}
              </div>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>
                Pending Approvals
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div style={{
          padding: '16px',
          marginBottom: '24px',
          borderRadius: '12px',
          backgroundColor: message.type === 'success' ? '#d1fae5' : '#fee2e2',
          color: message.type === 'success' ? '#065f46' : '#991b1b',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          {message.type === 'success' ? <CheckCircle size={20} /> : <AlertTriangle size={20} />}
          {message.text}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '48px',
          color: '#6b7280',
          fontSize: '16px'
        }}>
          Loading vendor requests...
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '48px',
          color: '#ef4444',
          fontSize: '16px',
          fontWeight: '600'
        }}>
          {error}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && vendors.length === 0 && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '48px',
          color: '#6b7280',
          textAlign: 'center'
        }}>
          <Users size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
          <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
            No Pending Requests
          </div>
          <div style={{ fontSize: '14px' }}>
            All vendor applications have been processed.
          </div>
        </div>
      )}

      {/* Vendor List */}
      {!loading && !error && vendors.length > 0 && (
        <div style={{
          display: 'grid',
          gap: '16px'
        }}>
          {vendors.map((vendor) => (
            <div
              key={vendor._id}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '24px',
                border: '1px solid #e5e7eb',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px -3px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: '#f3f4f6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#6b7280'
                    }}>
                      <Users size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '4px' }}>
                        {vendor.company || vendor.name}
                      </div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>
                        {vendor.category} • Registered: {new Date(vendor.registrationDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Email</div>
                      <div style={{ fontSize: '14px', color: '#1f2937' }}>{vendor.email}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Phone</div>
                      <div style={{ fontSize: '14px', color: '#1f2937' }}>{vendor.phone}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Address</div>
                      <div style={{ fontSize: '14px', color: '#1f2937' }}>{vendor.address}</div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginLeft: '24px' }}>
                  <button
                    onClick={() => handleApprove(vendor._id)}
                    disabled={processingVendorId === vendor._id}
                    style={{
                      background: '#10b981',
                      border: 'none',
                      padding: '12px 24px',
                      borderRadius: '8px',
                      color: 'white',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      opacity: processingVendorId === vendor._id ? 0.7 : 1,
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (processingVendorId !== vendor._id) {
                        e.target.style.background = '#059669';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (processingVendorId !== vendor._id) {
                        e.target.style.background = '#10b981';
                      }
                    }}
                  >
                    <UserCheck size={16} />
                    {processingVendorId === vendor._id ? 'Approving...' : 'Approve'}
                  </button>
                  <button
                    onClick={() => handleReject(vendor._id)}
                    disabled={processingVendorId === vendor._id}
                    style={{
                      background: '#ef4444',
                      border: 'none',
                      padding: '12px 24px',
                      borderRadius: '8px',
                      color: 'white',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      opacity: processingVendorId === vendor._id ? 0.7 : 1,
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (processingVendorId !== vendor._id) {
                        e.target.style.background = '#dc2626';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (processingVendorId !== vendor._id) {
                        e.target.style.background = '#ef4444';
                      }
                    }}
                  >
                    <UserX size={16} />
                    {processingVendorId === vendor._id ? 'Rejecting...' : 'Reject'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}