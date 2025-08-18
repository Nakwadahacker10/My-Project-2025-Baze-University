import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, Filter, Plus, X, Eye, Edit, Trash2, 
  Calendar, DollarSign, Shield, CheckCircle, 
  Clock, AlertCircle, Award, FileText, ArrowLeft,
  Download, Share2, MoreVertical, Users, Building,
  Mail, Phone, MapPin, Star, TrendingUp
} from 'lucide-react';

export default function VendorManagement() {
  const navigate = useNavigate();
  
  const [vendors, setVendors] = useState([
    {
      id: 'VEN001',
      name: 'Zamfara Construction Ltd',
      email: 'info@zamfaraconstruction.com',
      phone: '+234 803 123 4567',
      address: '123 Gusau Road, Gusau, Zamfara State',
      category: 'Construction',
      status: 'Approved',
      rating: 4.5,
      projects: 15,
      totalValue: '₦2.5B',
      registrationDate: '2023-01-15',
      compliance: 'Verified',
      documents: ['CAC', 'Tax Clearance', 'Financial Statement']
    },
    {
      id: 'VEN002',
      name: 'Northern Engineering Services',
      email: 'contact@northerneng.com',
      phone: '+234 802 987 6543',
      address: '45 Kaura Namoda Street, Gusau',
      category: 'Engineering',
      status: 'Pending',
      rating: 4.2,
      projects: 8,
      totalValue: '₦850M',
      registrationDate: '2024-03-20',
      compliance: 'Pending',
      documents: ['CAC', 'Tax Clearance']
    },
    {
      id: 'VEN003',
      name: 'Gusau Infrastructure Co.',
      email: 'admin@gusauinfra.com',
      phone: '+234 805 456 7890',
      address: '78 Talata Mafara Road, Gusau',
      category: 'Infrastructure',
      status: 'Approved',
      rating: 4.8,
      projects: 22,
      totalValue: '₦3.2B',
      registrationDate: '2022-08-10',
      compliance: 'Verified',
      documents: ['CAC', 'Tax Clearance', 'Financial Statement', 'ISO Certificate']
    },
    {
      id: 'VEN004',
      name: 'Zamfara Medical Supplies',
      email: 'sales@zamfaramedical.com',
      phone: '+234 807 321 0987',
      address: '12 Hospital Road, Gusau',
      category: 'Healthcare',
      status: 'Suspended',
      rating: 3.9,
      projects: 5,
      totalValue: '₦320M',
      registrationDate: '2024-01-05',
      compliance: 'Failed',
      documents: ['CAC']
    },
    {
      id: 'VEN005',
      name: 'Green Agriculture Solutions',
      email: 'info@greenagri.com',
      phone: '+234 809 654 3210',
      address: '34 Farm Road, Anka',
      category: 'Agriculture',
      status: 'Approved',
      rating: 4.6,
      projects: 12,
      totalValue: '₦1.8B',
      registrationDate: '2023-06-12',
      compliance: 'Verified',
      documents: ['CAC', 'Tax Clearance', 'Financial Statement', 'Organic Certificate']
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);

  const statusOptions = ['All', 'Approved', 'Pending', 'Suspended', 'Rejected'];
  const categoryOptions = ['All', 'Construction', 'Engineering', 'Infrastructure', 'Healthcare', 'Agriculture', 'IT', 'Transportation'];

  const handleViewDetails = (vendor) => {
    setSelectedVendor(vendor);
    setIsModalOpen(true);
  };

  const handleApproveVendor = (id) => {
    setVendors(prev => prev.map(vendor => 
      vendor.id === id 
        ? { ...vendor, status: 'Approved', compliance: 'Verified' }
        : vendor
    ));
  };

  const handleSuspendVendor = (id) => {
    setVendors(prev => prev.map(vendor => 
      vendor.id === id 
        ? { ...vendor, status: 'Suspended' }
        : vendor
    ));
  };

  const handleDeleteVendor = (id) => {
    if (window.confirm('Are you sure you want to delete this vendor?')) {
      setVendors(prev => prev.filter(vendor => vendor.id !== id));
    }
  };

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || vendor.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || vendor.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return '#10b981';
      case 'Pending': return '#f59e0b';
      case 'Suspended': return '#ef4444';
      case 'Rejected': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Approved': return <CheckCircle size={16} />;
      case 'Pending': return <Clock size={16} />;
      case 'Suspended': return <AlertCircle size={16} />;
      case 'Rejected': return <X size={16} />;
      default: return <Clock size={16} />;
    }
  };

  const getComplianceColor = (compliance) => {
    switch (compliance) {
      case 'Verified': return '#10b981';
      case 'Pending': return '#f59e0b';
      case 'Failed': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '24px',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '32px',
          marginBottom: '24px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div>
              <h1 style={{
                fontSize: '32px',
                fontWeight: 'bold',
                color: '#1f2937',
                margin: '0 0 8px 0',
                background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Vendor Management
              </h1>
              <p style={{ fontSize: '16px', color: '#6b7280', margin: 0 }}>
                Manage vendor registrations, approvals, and compliance
              </p>
            </div>
            <button
              onClick={() => navigate('/government')}
              style={{
                padding: '8px 16px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                background: 'white',
                color: '#6b7280',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = '#3b82f6';
                e.target.style.color = '#3b82f6';
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = '#d1d5db';
                e.target.style.color = '#6b7280';
              }}
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </button>
          </div>
        </div>

        {/* Filters */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '24px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px'
          }}>
            <div style={{ position: 'relative' }}>
              <Search size={20} style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af'
              }} />
              <input
                type="text"
                placeholder="Search vendors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 44px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '14px',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px',
                background: 'white'
              }}
            >
              {statusOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px',
                background: 'white'
              }}
            >
              {categoryOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Statistics Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '24px'
        }}>
          {[
            { title: 'Total Vendors', value: vendors.length, icon: Users, color: '#3b82f6' },
            { title: 'Approved Vendors', value: vendors.filter(v => v.status === 'Approved').length, icon: CheckCircle, color: '#10b981' },
            { title: 'Pending Approval', value: vendors.filter(v => v.status === 'Pending').length, icon: Clock, color: '#f59e0b' },
            { title: 'Suspended', value: vendors.filter(v => v.status === 'Suspended').length, icon: AlertCircle, color: '#ef4444' }
          ].map((stat, index) => (
            <div key={index} style={{
              background: 'white',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f3f4f6'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 8px 0' }}>
                    {stat.title}
                  </p>
                  <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>
                    {stat.value}
                  </p>
                </div>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: `${stat.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <stat.icon size={24} color={stat.color} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Vendors Table */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{
            padding: '24px',
            borderBottom: '1px solid #e5e7eb'
          }}>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#1f2937',
              margin: 0
            }}>
              Vendor List ({filteredVendors.length})
            </h3>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead>
                <tr style={{
                  background: '#f9fafb',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Vendor ID
                  </th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Company Name
                  </th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Category
                  </th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Status
                  </th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Rating
                  </th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Projects
                  </th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'center',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredVendors.map((vendor, index) => (
                  <tr key={vendor.id} style={{
                    borderBottom: '1px solid #f3f4f6',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.parentElement.style.background = '#f9fafb'}
                  onMouseLeave={(e) => e.target.parentElement.style.background = 'white'}
                  >
                    <td style={{
                      padding: '16px 24px',
                      fontSize: '14px',
                      color: '#1f2937',
                      fontWeight: '500'
                    }}>
                      {vendor.id}
                    </td>
                    <td style={{
                      padding: '16px 24px',
                      fontSize: '14px',
                      color: '#1f2937'
                    }}>
                      <div>
                        <div style={{ fontWeight: '500', marginBottom: '4px' }}>
                          {vendor.name}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {vendor.email}
                        </div>
                      </div>
                    </td>
                    <td style={{
                      padding: '16px 24px',
                      fontSize: '14px',
                      color: '#1f2937'
                    }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: '#e0e7ff',
                        color: '#3730a3'
                      }}>
                        {vendor.category}
                      </span>
                    </td>
                    <td style={{
                      padding: '16px 24px'
                    }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: `${getStatusColor(vendor.status)}15`,
                        color: getStatusColor(vendor.status)
                      }}>
                        {getStatusIcon(vendor.status)}
                        {vendor.status}
                      </span>
                    </td>
                    <td style={{
                      padding: '16px 24px',
                      fontSize: '14px',
                      color: '#1f2937'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Star size={14} color="#f59e0b" fill="#f59e0b" />
                        <span style={{ fontWeight: '500' }}>{vendor.rating}</span>
                      </div>
                    </td>
                    <td style={{
                      padding: '16px 24px',
                      fontSize: '14px',
                      color: '#1f2937',
                      fontWeight: '500'
                    }}>
                      {vendor.projects}
                    </td>
                    <td style={{
                      padding: '16px 24px',
                      textAlign: 'center'
                    }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button
                          onClick={() => handleViewDetails(vendor)}
                          style={{
                            padding: '6px',
                            border: 'none',
                            borderRadius: '6px',
                            background: '#3b82f6',
                            color: 'white',
                            cursor: 'pointer',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => e.target.style.background = '#2563eb'}
                          onMouseLeave={(e) => e.target.style.background = '#3b82f6'}
                        >
                          <Eye size={14} />
                        </button>
                        {vendor.status === 'Pending' && (
                          <button
                            onClick={() => handleApproveVendor(vendor.id)}
                            style={{
                              padding: '6px',
                              border: 'none',
                              borderRadius: '6px',
                              background: '#10b981',
                              color: 'white',
                              cursor: 'pointer',
                              transition: 'background-color 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.background = '#059669'}
                            onMouseLeave={(e) => e.target.style.background = '#10b981'}
                          >
                            <CheckCircle size={14} />
                          </button>
                        )}
                        {vendor.status === 'Approved' && (
                          <button
                            onClick={() => handleSuspendVendor(vendor.id)}
                            style={{
                              padding: '6px',
                              border: 'none',
                              borderRadius: '6px',
                              background: '#f59e0b',
                              color: 'white',
                              cursor: 'pointer',
                              transition: 'background-color 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.background = '#d97706'}
                            onMouseLeave={(e) => e.target.style.background = '#f59e0b'}
                          >
                            <AlertCircle size={14} />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteVendor(vendor.id)}
                          style={{
                            padding: '6px',
                            border: 'none',
                            borderRadius: '6px',
                            background: '#ef4444',
                            color: 'white',
                            cursor: 'pointer',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => e.target.style.background = '#dc2626'}
                          onMouseLeave={(e) => e.target.style.background = '#ef4444'}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && selectedVendor && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '32px',
              maxWidth: '700px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '24px'
              }}>
                <h2 style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#1f2937',
                  margin: 0
                }}>
                  Vendor Details
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    padding: '8px',
                    border: 'none',
                    borderRadius: '8px',
                    background: '#f3f4f6',
                    color: '#6b7280',
                    cursor: 'pointer'
                  }}
                >
                  <X size={20} />
                </button>
              </div>

              <div style={{ display: 'grid', gap: '24px' }}>
                {/* Basic Information */}
                <div>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#1f2937',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <Building size={20} />
                    Basic Information
                  </h3>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '16px'
                  }}>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Vendor ID
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937', fontWeight: '500' }}>
                        {selectedVendor.id}
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Status
                      </label>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: `${getStatusColor(selectedVendor.status)}15`,
                        color: getStatusColor(selectedVendor.status)
                      }}>
                        {getStatusIcon(selectedVendor.status)}
                        {selectedVendor.status}
                      </span>
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Category
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937' }}>
                        {selectedVendor.category}
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Registration Date
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937' }}>
                        {new Date(selectedVendor.registrationDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#1f2937',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <Mail size={20} />
                    Contact Information
                  </h3>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '16px'
                  }}>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Company Name
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937', fontWeight: '500' }}>
                        {selectedVendor.name}
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Email
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937' }}>
                        {selectedVendor.email}
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Phone
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937' }}>
                        {selectedVendor.phone}
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Address
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937' }}>
                        {selectedVendor.address}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#1f2937',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <TrendingUp size={20} />
                    Performance Metrics
                  </h3>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '16px'
                  }}>
                    <div style={{
                      background: '#f9fafb',
                      borderRadius: '8px',
                      padding: '16px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
                        {selectedVendor.rating}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Rating</div>
                    </div>
                    <div style={{
                      background: '#f9fafb',
                      borderRadius: '8px',
                      padding: '16px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
                        {selectedVendor.projects}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Projects</div>
                    </div>
                    <div style={{
                      background: '#f9fafb',
                      borderRadius: '8px',
                      padding: '16px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
                        {selectedVendor.totalValue}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Total Value</div>
                    </div>
                  </div>
                </div>

                {/* Compliance & Documents */}
                <div>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#1f2937',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <Shield size={20} />
                    Compliance & Documents
                  </h3>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '16px'
                  }}>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Compliance Status
                      </label>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: `${getComplianceColor(selectedVendor.compliance)}15`,
                        color: getComplianceColor(selectedVendor.compliance)
                      }}>
                        {selectedVendor.compliance}
                      </span>
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Documents
                      </label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {selectedVendor.documents.map((doc, index) => (
                          <span key={index} style={{
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '11px',
                            background: '#e0e7ff',
                            color: '#3730a3'
                          }}>
                            {doc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{
                  display: 'flex',
                  gap: '12px',
                  justifyContent: 'flex-end',
                  marginTop: '24px',
                  paddingTop: '24px',
                  borderTop: '1px solid #e5e7eb'
                }}>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    style={{
                      padding: '12px 24px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      background: 'white',
                      color: '#6b7280',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}
                  >
                    Close
                  </button>
                  {selectedVendor.status === 'Pending' && (
                    <button
                      onClick={() => {
                        handleApproveVendor(selectedVendor.id);
                        setIsModalOpen(false);
                      }}
                      style={{
                        padding: '12px 24px',
                        border: 'none',
                        borderRadius: '8px',
                        background: '#10b981',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer'
                      }}
                    >
                      Approve Vendor
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 