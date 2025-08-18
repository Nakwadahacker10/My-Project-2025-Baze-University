import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, Filter, Plus, X, Eye, Edit, Trash2, 
  Calendar, DollarSign, Shield, CheckCircle, 
  Clock, AlertCircle, Award, FileText, ArrowLeft,
  Download, Share2, MoreVertical
} from 'lucide-react';

export default function Procurements() {
  const navigate = useNavigate();
  
  const [procurements, setProcurements] = useState([
    { 
      id: 'ZMS/MOW/2025/00101', 
      title: 'Rehabilitation of Gusau-Kaura Namoda Road (Phase 1)', 
      department: 'Highways Department', 
      method: 'Open Competitive Bidding', 
      status: 'Active', 
      value: '₦850,000,000', 
      deadline: '25 Jul 2025', 
      bidSecurity: '₦8,500,000', 
      compliance: 'Verified',
      bids: 12,
      location: 'Gusau - Kaura Namoda',
      category: 'Infrastructure'
    },
    { 
      id: 'ZMS/MOW/2025/00100', 
      title: 'Construction of New Secretariat Annex Building', 
      department: 'Building Department', 
      method: 'Restricted Bidding', 
      status: 'Evaluation', 
      value: '₦120,000,000', 
      deadline: '20 Jul 2025', 
      bidSecurity: '₦1,200,000', 
      compliance: 'Pending',
      bids: 8,
      location: 'Gusau',
      category: 'Construction'
    },
    { 
      id: 'ZMS/MOW/2025/00099', 
      title: 'Supply of Road Maintenance Equipment (Graders & Rollers)', 
      department: 'Mechanical Department', 
      method: 'Direct Procurement', 
      status: 'Awarded', 
      value: '₦310,000,000', 
      deadline: '10 Jul 2025', 
      bidSecurity: 'N/A', 
      compliance: 'Verified',
      bids: 5,
      location: 'Statewide',
      category: 'Equipment'
    },
    { 
      id: 'ZMS/MOW/2025/00098', 
      title: 'Design & Supervision of New General Hospital', 
      department: 'Architectural Department', 
      method: 'Request for Proposal', 
      status: 'Completed', 
      value: '₦45,000,000', 
      deadline: '30 Jun 2025', 
      bidSecurity: 'N/A', 
      compliance: 'Verified',
      bids: 6,
      location: 'Talata Mafara',
      category: 'Healthcare'
    },
    { 
      id: 'ZMS/MOW/2025/00097', 
      title: 'Construction of Culverts & Drainage in Bungudu LGA', 
      department: 'Highways Department', 
      method: 'Open Competitive Bidding', 
      status: 'Active', 
      value: '₦95,000,000', 
      deadline: '05 Aug 2025', 
      bidSecurity: '₦950,000', 
      compliance: 'Verified',
      bids: 15,
      location: 'Bungudu LGA',
      category: 'Infrastructure'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProcurement, setSelectedProcurement] = useState(null);

  const [newProcurementData, setNewProcurementData] = useState({
    title: '',
    department: '',
    method: 'Open Competitive Bidding',
    status: 'Active',
    value: '',
    deadline: '',
    bidSecurity: '',
    compliance: 'Pending',
    location: '',
    category: ''
  });

  const statusOptions = ['All', 'Active', 'Evaluation', 'Awarded', 'Completed', 'Cancelled'];
  const departmentOptions = ['All', 'Highways Department', 'Building Department', 'Mechanical Department', 'Architectural Department'];
  const methodOptions = ['Open Competitive Bidding', 'Restricted Bidding', 'Direct Procurement', 'Request for Proposal', 'Emergency Procurement'];
  const categoryOptions = ['Infrastructure', 'Construction', 'Equipment', 'Healthcare', 'Education', 'Agriculture', 'Transportation'];

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProcurement(null);
    setNewProcurementData({
      title: '',
      department: '',
      method: 'Open Competitive Bidding',
      status: 'Active',
      value: '',
      deadline: '',
      bidSecurity: '',
      compliance: 'Pending',
      location: '',
      category: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProcurementData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleAddProcurement = (e) => {
    e.preventDefault();

    if (!newProcurementData.title || !newProcurementData.department || !newProcurementData.value || !newProcurementData.deadline) {
      alert('Please fill in all required fields: Title, Department, Value, and Deadline.');
      return;
    }

    const currentYear = new Date().getFullYear();
    const latestId = procurements.length > 0
      ? parseInt(procurements[0].id.split('/')[3])
      : 100;
    const newNum = String(latestId + 1).padStart(5, '0');
    const newId = `ZMS/MOW/${currentYear}/${newNum}`;

    const newProcurement = {
      id: newId,
      title: newProcurementData.title,
      department: newProcurementData.department,
      method: newProcurementData.method,
      status: newProcurementData.status,
      value: `₦${parseFloat(newProcurementData.value).toLocaleString('en-US')}`,
      deadline: new Date(newProcurementData.deadline).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      bidSecurity: newProcurementData.bidSecurity ? `₦${parseFloat(newProcurementData.bidSecurity).toLocaleString('en-US')}` : 'N/A',
      compliance: newProcurementData.compliance,
      bids: 0,
      location: newProcurementData.location,
      category: newProcurementData.category
    };

    setProcurements(prevProcurements => [newProcurement, ...prevProcurements]);
    handleCloseModal();
  };

  const handleViewDetails = (procurement) => {
    setSelectedProcurement(procurement);
    setIsModalOpen(true);
  };

  const handleDeleteProcurement = (id) => {
    if (window.confirm('Are you sure you want to delete this procurement?')) {
      setProcurements(prev => prev.filter(p => p.id !== id));
    }
  };

  const filteredProcurements = procurements.filter(procurement => {
    const matchesSearch = procurement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         procurement.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         procurement.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || procurement.status === statusFilter;
    const matchesDepartment = departmentFilter === 'All' || procurement.department === departmentFilter;
    
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return '#10b981';
      case 'Evaluation': return '#f59e0b';
      case 'Awarded': return '#3b82f6';
      case 'Completed': return '#8b5cf6';
      case 'Cancelled': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Active': return <Clock size={16} />;
      case 'Evaluation': return <AlertCircle size={16} />;
      case 'Awarded': return <Award size={16} />;
      case 'Completed': return <CheckCircle size={16} />;
      case 'Cancelled': return <X size={16} />;
      default: return <Clock size={16} />;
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
                Procurement Management
              </h1>
              <p style={{ fontSize: '16px', color: '#6b7280', margin: 0 }}>
                Manage and track all procurement activities
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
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
              <button
                onClick={handleOpenModal}
                style={{
                  padding: '12px 24px',
                  border: 'none',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 15px -3px rgba(0, 0, 0, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                }}
              >
                <Plus size={16} />
                New Procurement
              </button>
            </div>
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
                placeholder="Search procurements..."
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
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px',
                background: 'white'
              }}
            >
              {departmentOptions.map(option => (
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
            { title: 'Total Procurements', value: procurements.length, icon: FileText, color: '#3b82f6' },
            { title: 'Active Tenders', value: procurements.filter(p => p.status === 'Active').length, icon: Clock, color: '#10b981' },
            { title: 'Under Evaluation', value: procurements.filter(p => p.status === 'Evaluation').length, icon: AlertCircle, color: '#f59e0b' },
            { title: 'Awarded', value: procurements.filter(p => p.status === 'Awarded').length, icon: Award, color: '#8b5cf6' }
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

        {/* Procurements Table */}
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
              Procurement List ({filteredProcurements.length})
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
                    Procurement ID
                  </th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Title
                  </th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Department
                  </th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Value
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
                    Deadline
                  </th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Bids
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
                {filteredProcurements.map((procurement, index) => (
                  <tr key={procurement.id} style={{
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
                      {procurement.id}
                    </td>
                    <td style={{
                      padding: '16px 24px',
                      fontSize: '14px',
                      color: '#1f2937'
                    }}>
                      <div>
                        <div style={{ fontWeight: '500', marginBottom: '4px' }}>
                          {procurement.title}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {procurement.method}
                        </div>
                      </div>
                    </td>
                    <td style={{
                      padding: '16px 24px',
                      fontSize: '14px',
                      color: '#1f2937'
                    }}>
                      {procurement.department}
                    </td>
                    <td style={{
                      padding: '16px 24px',
                      fontSize: '14px',
                      color: '#1f2937',
                      fontWeight: '500'
                    }}>
                      {procurement.value}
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
                        background: `${getStatusColor(procurement.status)}15`,
                        color: getStatusColor(procurement.status)
                      }}>
                        {getStatusIcon(procurement.status)}
                        {procurement.status}
                      </span>
                    </td>
                    <td style={{
                      padding: '16px 24px',
                      fontSize: '14px',
                      color: '#1f2937'
                    }}>
                      {procurement.deadline}
                    </td>
                    <td style={{
                      padding: '16px 24px',
                      fontSize: '14px',
                      color: '#1f2937',
                      fontWeight: '500'
                    }}>
                      {procurement.bids}
                    </td>
                    <td style={{
                      padding: '16px 24px',
                      textAlign: 'center'
                    }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button
                          onClick={() => handleViewDetails(procurement)}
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
                        <button
                          onClick={() => handleDeleteProcurement(procurement.id)}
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
        {isModalOpen && (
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
              maxWidth: '600px',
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
                  {selectedProcurement ? 'Procurement Details' : 'New Procurement'}
                </h2>
                <button
                  onClick={handleCloseModal}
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

              {selectedProcurement ? (
                <div style={{ display: 'grid', gap: '20px' }}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '16px'
                  }}>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Procurement ID
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937', fontWeight: '500' }}>
                        {selectedProcurement.id}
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
                        background: `${getStatusColor(selectedProcurement.status)}15`,
                        color: getStatusColor(selectedProcurement.status)
                      }}>
                        {getStatusIcon(selectedProcurement.status)}
                        {selectedProcurement.status}
                      </span>
                    </div>
                  </div>
                  
                  <div>
                    <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                      Title
                    </label>
                    <div style={{ fontSize: '14px', color: '#1f2937' }}>
                      {selectedProcurement.title}
                    </div>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '16px'
                  }}>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Department
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937' }}>
                        {selectedProcurement.department}
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Value
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937', fontWeight: '500' }}>
                        {selectedProcurement.value}
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Deadline
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937' }}>
                        {selectedProcurement.deadline}
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                        Bids Received
                      </label>
                      <div style={{ fontSize: '14px', color: '#1f2937', fontWeight: '500' }}>
                        {selectedProcurement.bids}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAddProcurement} style={{ display: 'grid', gap: '20px' }}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '16px'
                  }}>
                    <div>
                      <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px', display: 'block' }}>
                        Title *
                      </label>
                      <input
                        type="text"
                        name="title"
                        value={newProcurementData.title}
                        onChange={handleInputChange}
                        placeholder="Enter procurement title"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          border: '1px solid #d1d5db',
                          borderRadius: '8px',
                          fontSize: '14px'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px', display: 'block' }}>
                        Department *
                      </label>
                      <select
                        name="department"
                        value={newProcurementData.department}
                        onChange={handleInputChange}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          border: '1px solid #d1d5db',
                          borderRadius: '8px',
                          fontSize: '14px',
                          background: 'white'
                        }}
                      >
                        <option value="">Select Department</option>
                        {departmentOptions.slice(1).map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '16px'
                  }}>
                    <div>
                      <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px', display: 'block' }}>
                        Value (₦) *
                      </label>
                      <input
                        type="number"
                        name="value"
                        value={newProcurementData.value}
                        onChange={handleInputChange}
                        placeholder="Enter value"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          border: '1px solid #d1d5db',
                          borderRadius: '8px',
                          fontSize: '14px'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px', display: 'block' }}>
                        Deadline *
                      </label>
                      <input
                        type="date"
                        name="deadline"
                        value={newProcurementData.deadline}
                        onChange={handleInputChange}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          border: '1px solid #d1d5db',
                          borderRadius: '8px',
                          fontSize: '14px'
                        }}
                      />
                    </div>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '16px'
                  }}>
                    <div>
                      <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px', display: 'block' }}>
                        Method
                      </label>
                      <select
                        name="method"
                        value={newProcurementData.method}
                        onChange={handleInputChange}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          border: '1px solid #d1d5db',
                          borderRadius: '8px',
                          fontSize: '14px',
                          background: 'white'
                        }}
                      >
                        {methodOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px', display: 'block' }}>
                        Bid Security (₦)
                      </label>
                      <input
                        type="number"
                        name="bidSecurity"
                        value={newProcurementData.bidSecurity}
                        onChange={handleInputChange}
                        placeholder="Optional"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          border: '1px solid #d1d5db',
                          borderRadius: '8px',
                          fontSize: '14px'
                        }}
                      />
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    gap: '12px',
                    justifyContent: 'flex-end',
                    marginTop: '24px'
                  }}>
                    <button
                      type="button"
                      onClick={handleCloseModal}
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
                      Cancel
                    </button>
                    <button
                      type="submit"
                      style={{
                        padding: '12px 24px',
                        border: 'none',
                        borderRadius: '8px',
                        background: '#3b82f6',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer'
                      }}
                    >
                      Add Procurement
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}