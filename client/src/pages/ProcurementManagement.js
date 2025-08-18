import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import {
  Plus, Search, Filter, Eye, Edit, CheckCircle, XCircle, 
  Calendar, DollarSign, MapPin, Users, FileText, BarChart3,
  ArrowUpDown, MoreHorizontal, Download, Upload, Settings,
  Clock, AlertCircle, TrendingUp
} from 'lucide-react';

const ProcurementManagement = () => {
  const { user, hasPermission } = useAuth();
  const navigate = useNavigate();
  const [procurements, setProcurements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data for demonstration
  const mockProcurements = [
    {
      id: 1,
      title: "Construction of Primary Healthcare Centers",
      description: "Construction of 5 primary healthcare centers across Zamfara State",
      category: "Healthcare",
      status: "Published",
      estimatedBudget: 150000000,
      projectLocation: "Gusau, Zamfara State",
      localGovernmentArea: "Gusau",
      publicationDate: "2024-01-15",
      bidSubmissionDeadline: "2024-02-15",
      bidOpeningDate: "2024-02-20",
      department: "Ministry of Health",
      createdBy: {
        firstName: "Ahmed",
        lastName: "Bello",
        email: "ahmed.bello@zamfara.gov.ng"
      },
      bids: [
        { bidder: "ABC Construction", bidAmount: 145000000, status: "Submitted" },
        { bidder: "XYZ Builders", bidAmount: 148000000, status: "Submitted" }
      ]
    },
    {
      id: 2,
      title: "Road Rehabilitation Project - Phase 2",
      description: "Rehabilitation of major roads in Kaura Namoda and surrounding areas",
      category: "Infrastructure",
      status: "Submitted for Approval",
      estimatedBudget: 320000000,
      projectLocation: "Kaura Namoda, Zamfara State",
      localGovernmentArea: "Kaura Namoda",
      publicationDate: null,
      bidSubmissionDeadline: null,
      bidOpeningDate: null,
      department: "Ministry of Works",
      createdBy: {
        firstName: "Fatima",
        lastName: "Usman",
        email: "fatima.usman@zamfara.gov.ng"
      },
      bids: []
    },
    {
      id: 3,
      title: "Agricultural Equipment Supply",
      description: "Supply of modern farming equipment for agricultural development",
      category: "Agriculture",
      status: "Technical Evaluation",
      estimatedBudget: 75000000,
      projectLocation: "Zamfara State",
      localGovernmentArea: "Multiple LGAs",
      publicationDate: "2024-01-10",
      bidSubmissionDeadline: "2024-02-10",
      bidOpeningDate: "2024-02-15",
      department: "Ministry of Agriculture",
      createdBy: {
        firstName: "Ibrahim",
        lastName: "Suleiman",
        email: "ibrahim.suleiman@zamfara.gov.ng"
      },
      bids: [
        { bidder: "AgroTech Ltd", bidAmount: 72000000, status: "Under Evaluation" },
        { bidder: "FarmEquip Co", bidAmount: 73500000, status: "Under Evaluation" },
        { bidder: "GreenFields", bidAmount: 71000000, status: "Under Evaluation" }
      ]
    }
  ];

  useEffect(() => {
    fetchProcurements();
  }, [statusFilter, categoryFilter, sortBy, sortOrder]);

  const fetchProcurements = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let filteredData = [...mockProcurements];
      
      // Apply filters
      if (statusFilter !== 'all') {
        filteredData = filteredData.filter(p => p.status === statusFilter);
      }
      if (categoryFilter !== 'all') {
        filteredData = filteredData.filter(p => p.category === categoryFilter);
      }
      if (searchTerm) {
        filteredData = filteredData.filter(p => 
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.projectLocation.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      
      // Apply sorting
      filteredData.sort((a, b) => {
        let aValue = a[sortBy];
        let bValue = b[sortBy];
        
        if (sortBy === 'estimatedBudget') {
          aValue = a.estimatedBudget;
          bValue = b.estimatedBudget;
        }
        
        if (sortOrder === 'asc') {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
      
      setProcurements(filteredData);
    } catch (error) {
      console.error('Error fetching procurements:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Draft': '#6b7280',
      'Submitted for Approval': '#f59e0b',
      'Approved for Publication': '#3b82f6',
      'Published': '#10b981',
      'Technical Evaluation': '#8b5cf6',
      'Financial Evaluation': '#8b5cf6',
      'Evaluation Completed': '#059669',
      'Award Approved': '#059669',
      'Contract Awarded': '#059669',
      'Contract in Progress': '#3b82f6',
      'Contract Completed': '#10b981',
      'Cancelled': '#ef4444',
      'Suspended': '#f59e0b'
    };
    return colors[status] || '#6b7280';
  };

  const getStatusBadge = (status) => {
    return (
      <span style={{
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        color: 'white',
        background: getStatusColor(status)
      }}>
        {status}
      </span>
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleDateString('en-NG');
  };

  const handleAction = (action, procurement) => {
    switch (action) {
      case 'view':
        navigate(`/procurement/${procurement.id}`);
        break;
      case 'edit':
        navigate(`/procurement/${procurement.id}/edit`);
        break;
      case 'approve':
        console.log('Approving procurement:', procurement.id);
        break;
      case 'publish':
        console.log('Publishing procurement:', procurement.id);
        break;
      default:
        break;
    }
  };

  const getActionButtons = (procurement) => {
    const buttons = [];
    
    // View button - always available
    buttons.push(
      <button
        key="view"
        onClick={() => handleAction('view', procurement)}
        style={{
          padding: '6px 12px',
          background: '#f3f4f6',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}
      >
        <Eye size={14} />
        View
      </button>
    );

    // Edit button - only for draft or submitted procurements
    if (['Draft', 'Submitted for Approval'].includes(procurement.status) && 
        hasPermission('procurements', 'update')) {
      buttons.push(
        <button
          key="edit"
          onClick={() => handleAction('edit', procurement)}
          style={{
            padding: '6px 12px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <Edit size={14} />
          Edit
        </button>
      );
    }

    // Approve button - for submitted procurements
    if (procurement.status === 'Submitted for Approval' && 
        hasPermission('approvals', 'approve')) {
      buttons.push(
        <button
          key="approve"
          onClick={() => handleAction('approve', procurement)}
          style={{
            padding: '6px 12px',
            background: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <CheckCircle size={14} />
          Approve
        </button>
      );
    }

    // Publish button - for approved procurements
    if (procurement.status === 'Approved for Publication' && 
        hasPermission('procurements', 'publish')) {
      buttons.push(
        <button
          key="publish"
          onClick={() => handleAction('publish', procurement)}
          style={{
            padding: '6px 12px',
            background: '#8b5cf6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <Upload size={14} />
          Publish
        </button>
      );
    }

    return buttons;
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '400px',
        fontSize: '18px',
        color: '#6b7280'
      }}>
        Loading procurements...
      </div>
    );
  }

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
            Procurement Management
          </h1>
          <p style={{
            fontSize: '16px',
            color: '#6b7280',
            margin: 0
          }}>
            Manage and track all procurement processes
          </p>
        </div>
        
        {hasPermission('procurements', 'create') && (
          <button
            onClick={() => navigate('/create-tender')}
            style={{
              background: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#059669'}
            onMouseLeave={(e) => e.target.style.background = '#10b981'}
          >
            <Plus size={20} />
            Create Procurement
          </button>
        )}
      </div>

      {/* Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '20px',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              background: '#3b82f6',
              color: 'white',
              padding: '8px',
              borderRadius: '8px'
            }}>
              <FileText size={20} />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
                {procurements.length}
              </div>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>Total Procurements</div>
            </div>
          </div>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '20px',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              background: '#f59e0b',
              color: 'white',
              padding: '8px',
              borderRadius: '8px'
            }}>
              <Clock size={20} />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
                {procurements.filter(p => p.status === 'Submitted for Approval').length}
              </div>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>Pending Approval</div>
            </div>
          </div>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '20px',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              background: '#10b981',
              color: 'white',
              padding: '8px',
              borderRadius: '8px'
            }}>
              <DollarSign size={20} />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
                {formatCurrency(procurements.reduce((sum, p) => sum + p.estimatedBudget, 0))}
              </div>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>Total Budget</div>
            </div>
          </div>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '20px',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              background: '#8b5cf6',
              color: 'white',
              padding: '8px',
              borderRadius: '8px'
            }}>
              <Users size={20} />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
                {procurements.reduce((sum, p) => sum + p.bids.length, 0)}
              </div>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>Total Bids</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '24px',
        border: '1px solid #e5e7eb'
      }}>
        <div style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: 1 }}>
            <Search style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af'
            }} size={20} />
            <input
              type="text"
              placeholder="Search procurements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 12px 12px 44px',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px'
              }}
            />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              padding: '12px',
              background: '#f3f4f6',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Filter size={20} />
            Filters
          </button>

          {/* Sort */}
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('-');
              setSortBy(field);
              setSortOrder(order);
            }}
            style={{
              padding: '12px',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px'
            }}
          >
            <option value="createdAt-desc">Newest First</option>
            <option value="createdAt-asc">Oldest First</option>
            <option value="estimatedBudget-desc">Budget: High to Low</option>
            <option value="estimatedBudget-asc">Budget: Low to High</option>
            <option value="title-asc">Title: A-Z</option>
            <option value="title-desc">Title: Z-A</option>
          </select>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            paddingTop: '16px',
            borderTop: '1px solid #e5e7eb'
          }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '14px'
                }}
              >
                <option value="all">All Statuses</option>
                <option value="Draft">Draft</option>
                <option value="Submitted for Approval">Submitted for Approval</option>
                <option value="Approved for Publication">Approved for Publication</option>
                <option value="Published">Published</option>
                <option value="Technical Evaluation">Technical Evaluation</option>
                <option value="Financial Evaluation">Financial Evaluation</option>
                <option value="Evaluation Completed">Evaluation Completed</option>
                <option value="Award Approved">Award Approved</option>
                <option value="Contract Awarded">Contract Awarded</option>
                <option value="Contract in Progress">Contract in Progress</option>
                <option value="Contract Completed">Contract Completed</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                Category
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '14px'
                }}
              >
                <option value="all">All Categories</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Infrastructure">Infrastructure</option>
                <option value="Agriculture">Agriculture</option>
                <option value="Education">Education</option>
                <option value="Works">Works</option>
                <option value="Goods">Goods</option>
                <option value="Services">Services</option>
                <option value="Consultancy">Consultancy</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Procurements Table */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        overflow: 'hidden'
      }}>
        <div style={{
          padding: '20px',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>Procurements</h2>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{
              padding: '8px 12px',
              background: '#f3f4f6',
              border: '1px solid #e5e7eb',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <Download size={14} />
              Export
            </button>
          </div>
        </div>

        {procurements.length === 0 ? (
          <div style={{
            padding: '40px',
            textAlign: 'center',
            color: '#6b7280'
          }}>
            <FileText size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
            <p>No procurements found</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f9fafb' }}>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                    Title
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                    Category
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                    Status
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                    Budget
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                    Location
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                    Bids
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                    Deadline
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {procurements.map((procurement) => (
                  <tr key={procurement.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '16px' }}>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '4px' }}>
                          {procurement.title}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {procurement.department}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        padding: '4px 8px',
                        background: '#f3f4f6',
                        borderRadius: '4px',
                        fontSize: '12px',
                        color: '#374151'
                      }}>
                        {procurement.category}
                      </span>
                    </td>
                    <td style={{ padding: '16px' }}>
                      {getStatusBadge(procurement.status)}
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px', fontWeight: '600' }}>
                      {formatCurrency(procurement.estimatedBudget)}
                    </td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ fontSize: '14px', color: '#374151' }}>
                        {procurement.projectLocation}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {procurement.localGovernmentArea}
                      </div>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '600' }}>
                        {procurement.bids.length}
                      </span>
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px' }}>
                      {formatDate(procurement.bidSubmissionDeadline)}
                    </td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {getActionButtons(procurement)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProcurementManagement; 