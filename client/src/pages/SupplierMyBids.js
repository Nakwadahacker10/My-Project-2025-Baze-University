import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Filter, Calendar, DollarSign, Building,
  Clock, Eye, FileText, MapPin, Award, XCircle, AlertCircle, Trophy, Download, CheckCircle
} from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../Context/AuthContext';

function SupplierMyBids() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Mock bid data
  const bids = [
    {
      id: 1,
      tenderTitle: "Construction of Primary Healthcare Centers",
      category: "Healthcare",
      bidAmount: "₦145,000,000",
      submittedDate: "2024-11-15",
      deadline: "2024-12-20",
      location: "Gusau, Zamfara State",
      status: "Under Review",
      evaluationScore: 85,
      notes: "Technical proposal submitted. Awaiting evaluation results."
    },
    {
      id: 2,
      tenderTitle: "Road Rehabilitation Project - Phase 2",
      category: "Infrastructure",
      bidAmount: "₦315,000,000",
      submittedDate: "2024-11-10",
      deadline: "2024-12-15",
      location: "Kaura Namoda, Zamfara State",
      status: "Awarded",
      evaluationScore: 92,
      notes: "Congratulations! Your bid has been awarded. Contract documents will be sent shortly."
    },
    {
      id: 3,
      tenderTitle: "Agricultural Equipment Supply",
      category: "Agriculture",
      bidAmount: "₦82,000,000",
      submittedDate: "2024-11-20",
      deadline: "2024-12-25",
      location: "Talata Mafara, Zamfara State",
      status: "Rejected",
      evaluationScore: 65,
      notes: "Bid was not competitive enough. Consider improving technical approach for future opportunities."
    },
    {
      id: 4,
      tenderTitle: "Solar Power Installation",
      category: "Energy",
      bidAmount: "₦195,000,000",
      submittedDate: "2024-11-12",
      deadline: "2024-12-10",
      location: "Anka, Zamfara State",
      status: "Under Review",
      evaluationScore: 78,
      notes: "Technical evaluation in progress. Financial evaluation pending."
    },
    {
      id: 5,
      tenderTitle: "Educational Infrastructure Development",
      category: "Education",
      bidAmount: "₦118,000,000",
      submittedDate: "2024-11-18",
      deadline: "2024-12-30",
      location: "Bakura, Zamfara State",
      status: "Under Review",
      evaluationScore: 88,
      notes: "Strong technical proposal. Awaiting final evaluation results."
    },
    {
      id: 6,
      tenderTitle: "Water Supply System Upgrade",
      category: "Water & Sanitation",
      bidAmount: "₦175,000,000",
      submittedDate: "2024-11-14",
      deadline: "2024-12-18",
      location: "Gusau, Zamfara State",
      status: "Awarded",
      evaluationScore: 95,
      notes: "Excellent proposal! Contract awarded. Project kickoff meeting scheduled for next week."
    }
  ];

  const statuses = ['all', 'Submitted', 'Under Review', 'Awarded', 'Rejected'];

  const filteredBids = bids.filter(bid => {
    const matchesSearch = bid.tenderTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || bid.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Awarded': return { bg: '#dcfce7', text: '#16a34a', icon: <Award size={16} /> };
      case 'Rejected': return { bg: '#fee2e2', text: '#dc2626', icon: <XCircle size={16} /> };
      case 'Under Review': return { bg: '#fef3c7', text: '#d97706', icon: <AlertCircle size={16} /> };
      case 'Submitted': return { bg: '#dbeafe', text: '#1d4ed8', icon: <FileText size={16} /> };
      default: return { bg: '#f3f4f6', text: '#6b7280', icon: <FileText size={16} /> };
    }
  };

  const getStatusCount = (status) => {
    return bids.filter(bid => status === 'all' ? true : bid.status === status).length;
  };

  return (
    <div style={{
      padding: '24px',
      backgroundColor: '#f8fafc',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <div style={{
        marginBottom: '24px'
      }}>
        <h1 style={{
          fontSize: '28px',
          fontWeight: '700',
          color: '#1e293b',
          marginBottom: '8px'
        }}>
          My Bids
        </h1>
        <p style={{
          fontSize: '16px',
          color: '#64748b'
        }}>
          Track the status of your submitted bids and proposals
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: '#dbeafe'
            }}>
              <FileText size={20} color="#1d4ed8" />
            </div>
            <div>
              <p style={{
                fontSize: '14px',
                color: '#64748b',
                marginBottom: '4px'
              }}>Total Bids</p>
              <p style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#1d4ed8'
              }}>{bids.length}</p>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: '#dcfce7'
            }}>
              <Award size={20} color="#16a34a" />
            </div>
            <div>
              <p style={{
                fontSize: '14px',
                color: '#64748b',
                marginBottom: '4px'
              }}>Awarded</p>
              <p style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#16a34a'
              }}>{getStatusCount('Awarded')}</p>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: '#fef3c7'
            }}>
              <AlertCircle size={20} color="#d97706" />
            </div>
            <div>
              <p style={{
                fontSize: '14px',
                color: '#64748b',
                marginBottom: '4px'
              }}>Under Review</p>
              <p style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#d97706'
              }}>{getStatusCount('Under Review')}</p>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: '#fee2e2'
            }}>
              <XCircle size={20} color="#dc2626" />
            </div>
            <div>
              <p style={{
                fontSize: '14px',
                color: '#64748b',
                marginBottom: '4px'
              }}>Rejected</p>
              <p style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#dc2626'
              }}>{getStatusCount('Rejected')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div style={{
        display: 'flex',
        gap: '16px',
        marginBottom: '24px',
        flexWrap: 'wrap'
      }}>
        <div style={{
          flex: 1,
          minWidth: '300px',
          position: 'relative'
        }}>
          <Search size={20} style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#9ca3af'
          }} />
          <input
            type="text"
            placeholder="Search bids..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 12px 12px 40px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '14px',
              backgroundColor: 'white'
            }}
          />
        </div>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          style={{
            padding: '12px 16px',
            border: '1px solid #d1d5db',
            borderRadius: '8px',
            fontSize: '14px',
            backgroundColor: 'white',
            minWidth: '150px'
          }}
        >
          {statuses.map(status => (
            <option key={status} value={status}>
              {status === 'all' ? 'All Status' : status}
            </option>
          ))}
        </select>
      </div>

      {/* Bids List */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        {filteredBids.map(bid => (
          <div key={bid.id} style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: '1px solid #f1f5f9',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
          }}>
            {/* Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '16px'
            }}>
              <div style={{ flex: 1 }}>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#1e293b',
                  marginBottom: '8px'
                }}>
                  {bid.tenderTitle}
                </h3>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  flexWrap: 'wrap'
                }}>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                    backgroundColor: getStatusColor(bid.status).bg,
                    color: getStatusColor(bid.status).text,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    {getStatusColor(bid.status).icon}
                    {bid.status}
                  </span>
                  <span style={{
                    fontSize: '14px',
                    color: '#6b7280'
                  }}>
                    Category: {bid.category}
                  </span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px',
              marginBottom: '16px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <DollarSign size={16} color="#059669" />
                <span style={{
                  fontSize: '14px',
                  color: '#374151'
                }}>
                  <strong>Bid Amount:</strong> {bid.bidAmount}
                </span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Calendar size={16} color="#3b82f6" />
                <span style={{
                  fontSize: '14px',
                  color: '#374151'
                }}>
                  <strong>Submitted:</strong> {bid.submittedDate}
                </span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Clock size={16} color="#dc2626" />
                <span style={{
                  fontSize: '14px',
                  color: '#374151'
                }}>
                  <strong>Deadline:</strong> {bid.deadline}
                </span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <MapPin size={16} color="#8b5cf6" />
                <span style={{
                  fontSize: '14px',
                  color: '#374151'
                }}>
                  <strong>Location:</strong> {bid.location}
                </span>
              </div>
            </div>

            {/* Evaluation Score */}
            {bid.evaluationScore && (
              <div style={{
                marginBottom: '16px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '8px'
                }}>
                  <span style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    Evaluation Score:
                  </span>
                  <span style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    color: bid.evaluationScore >= 80 ? '#16a34a' : 
                           bid.evaluationScore >= 60 ? '#d97706' : '#dc2626'
                  }}>
                    {bid.evaluationScore}/100
                  </span>
                </div>
                <div style={{
                  width: '100%',
                  height: '8px',
                  backgroundColor: '#e5e7eb',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${bid.evaluationScore}%`,
                    height: '100%',
                    backgroundColor: bid.evaluationScore >= 80 ? '#16a34a' : 
                                     bid.evaluationScore >= 60 ? '#d97706' : '#dc2626',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            )}

            {/* Notes */}
            <div style={{
              marginBottom: '16px'
            }}>
              <p style={{
                fontSize: '14px',
                color: '#6b7280',
                lineHeight: '1.5',
                fontStyle: 'italic'
              }}>
                {bid.notes}
              </p>
            </div>

            {/* Actions */}
            <div style={{
              display: 'flex',
              gap: '12px'
            }}>
              <button
                onClick={() => navigate(`/supplier/bid/${bid.id}/details`)}
                style={{
                  padding: '10px 16px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#2563eb';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#3b82f6';
                }}
              >
                <Eye size={16} style={{ marginRight: '8px' }} />
                View Details
              </button>
              {bid.status === 'Awarded' && (
                <button
                  onClick={() => navigate(`/supplier/view-award/${bid.id}`)}
                  style={{
                    padding: '10px 16px',
                    backgroundColor: '#059669',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#047857';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#059669';
                  }}
                >
                  <Trophy size={16} style={{ marginRight: '8px' }} />
                  View Award
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredBids.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px'
        }}>
          <FileText size={64} color="#9ca3af" style={{ marginBottom: '16px' }} />
          <h3 style={{
            fontSize: '20px',
            fontWeight: '600',
            color: '#374151',
            marginBottom: '8px'
          }}>
            No bids found
          </h3>
          <p style={{
            fontSize: '16px',
            color: '#6b7280'
          }}>
            {searchQuery || selectedStatus !== 'all' 
              ? 'Try adjusting your search criteria.' 
              : 'You haven\'t submitted any bids yet. Start by browsing available tenders.'}
          </p>
          {!searchQuery && selectedStatus === 'all' && (
            <button
              onClick={() => navigate('/supplier/tenders')}
              style={{
                marginTop: '16px',
                padding: '12px 24px',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#2563eb';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#3b82f6';
              }}
            >
              Browse Tenders
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default SupplierMyBids; 