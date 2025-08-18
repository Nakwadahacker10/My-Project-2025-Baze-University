import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Filter, Calendar, DollarSign, Building,
  Clock, Eye, FileText, MapPin, Users, AlertCircle
} from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../Context/AuthContext';

function SupplierTenders() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock tender data
  const tenders = [
    {
      id: 1,
      title: "Construction of Primary Healthcare Centers",
      description: "Construction of 5 modern healthcare centers across Zamfara State",
      category: "Healthcare",
      budget: "₦150,000,000",
      deadline: "2024-12-20",
      status: "Open",
      location: "Gusau, Zamfara State",
      requirements: "ISO 9001, 5+ years experience in healthcare construction",
      bids: 12,
      daysLeft: 15
    },
    {
      id: 2,
      title: "Road Rehabilitation Project - Phase 2",
      description: "Complete rehabilitation of major roads connecting Zamfara State cities",
      category: "Infrastructure",
      budget: "₦320,000,000",
      deadline: "2024-12-15",
      status: "Open",
      location: "Kaura Namoda, Zamfara State",
      requirements: "Class A contractor license, road construction experience",
      bids: 8,
      daysLeft: 10
    },
    {
      id: 3,
      title: "Agricultural Equipment Supply",
      description: "Supply and installation of modern farming equipment for Zamfara farmers",
      category: "Agriculture",
      budget: "₦85,000,000",
      deadline: "2024-12-25",
      status: "Open",
      location: "Talata Mafara, Zamfara State",
      requirements: "Agricultural equipment certification, local presence",
      bids: 15,
      daysLeft: 20
    },
    {
      id: 4,
      title: "Solar Power Installation",
      description: "Installation of solar power systems in government buildings",
      category: "Energy",
      budget: "₦200,000,000",
      deadline: "2024-12-10",
      status: "Open",
      location: "Anka, Zamfara State",
      requirements: "Solar installation certification, renewable energy experience",
      bids: 6,
      daysLeft: 5
    },
    {
      id: 5,
      title: "Educational Infrastructure Development",
      description: "Building and equipping 10 modern classrooms in rural areas",
      category: "Education",
      budget: "₦120,000,000",
      deadline: "2024-12-30",
      status: "Open",
      location: "Bakura, Zamfara State",
      requirements: "Education sector experience, community engagement",
      bids: 9,
      daysLeft: 25
    },
    {
      id: 6,
      title: "Water Supply System Upgrade",
      description: "Upgrading water supply infrastructure in Zamfara State capital",
      category: "Water & Sanitation",
      budget: "₦180,000,000",
      deadline: "2024-12-18",
      status: "Open",
      location: "Gusau, Zamfara State",
      requirements: "Water engineering certification, infrastructure experience",
      bids: 7,
      daysLeft: 13
    }
  ];

  const categories = ['all', 'Healthcare', 'Infrastructure', 'Agriculture', 'Energy', 'Education', 'Water & Sanitation'];

  const filteredTenders = tenders.filter(tender => {
    const matchesSearch = tender.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tender.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tender.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return { bg: '#dcfce7', text: '#16a34a' };
      case 'Closed': return { bg: '#fee2e2', text: '#dc2626' };
      case 'Awarded': return { bg: '#dbeafe', text: '#1d4ed8' };
      default: return { bg: '#f3f4f6', text: '#6b7280' };
    }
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
          Available Tenders
        </h1>
        <p style={{
          fontSize: '16px',
          color: '#64748b'
        }}>
          Browse and bid on available procurement opportunities
        </p>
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
            placeholder="Search tenders..."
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
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: '12px 16px',
            border: '1px solid #d1d5db',
            borderRadius: '8px',
            fontSize: '14px',
            backgroundColor: 'white',
            minWidth: '150px'
          }}
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category === 'all' ? 'All Categories' : category}
            </option>
          ))}
        </select>
      </div>

      {/* Tenders Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
        gap: '24px'
      }}>
        {filteredTenders.map(tender => (
          <div key={tender.id} style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: '1px solid #f1f5f9',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
            e.target.style.transform = 'translateY(0)';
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
                  {tender.title}
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#64748b',
                  lineHeight: '1.5'
                }}>
                  {tender.description}
                </p>
              </div>
              <span style={{
                padding: '4px 12px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: '500',
                backgroundColor: getStatusColor(tender.status).bg,
                color: getStatusColor(tender.status).text
              }}>
                {tender.status}
              </span>
            </div>

            {/* Details */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
              marginBottom: '20px'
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
                  <strong>Budget:</strong> {tender.budget}
                </span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Calendar size={16} color="#dc2626" />
                <span style={{
                  fontSize: '14px',
                  color: '#374151'
                }}>
                  <strong>Deadline:</strong> {tender.deadline}
                </span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <MapPin size={16} color="#3b82f6" />
                <span style={{
                  fontSize: '14px',
                  color: '#374151'
                }}>
                  <strong>Location:</strong> {tender.location}
                </span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Users size={16} color="#8b5cf6" />
                <span style={{
                  fontSize: '14px',
                  color: '#374151'
                }}>
                  <strong>Bids:</strong> {tender.bids}
                </span>
              </div>
            </div>

            {/* Requirements */}
            <div style={{
              marginBottom: '20px'
            }}>
              <h4 style={{
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '8px'
              }}>
                Requirements:
              </h4>
              <p style={{
                fontSize: '13px',
                color: '#6b7280',
                lineHeight: '1.4'
              }}>
                {tender.requirements}
              </p>
            </div>

            {/* Actions */}
            <div style={{
              display: 'flex',
              gap: '12px'
            }}>
              <button
                onClick={() => navigate(`/supplier/tender/${tender.id}`)}
                style={{
                  flex: 1,
                  padding: '12px 16px',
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
              <button
                onClick={() => navigate(`/supplier/submit-bid/${tender.id}`)}
                style={{
                  flex: 1,
                  padding: '12px 16px',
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
                <FileText size={16} style={{ marginRight: '8px' }} />
                Submit Bid
              </button>
            </div>

            {/* Days Left */}
            <div style={{
              marginTop: '16px',
              padding: '12px',
              backgroundColor: '#fef3c7',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Clock size={16} color="#d97706" />
              <span style={{
                fontSize: '14px',
                color: '#d97706',
                fontWeight: '500'
              }}>
                {tender.daysLeft} days left to submit bid
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTenders.length === 0 && (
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
            No tenders found
          </h3>
          <p style={{
            fontSize: '16px',
            color: '#6b7280'
          }}>
            Try adjusting your search criteria or check back later for new opportunities.
          </p>
        </div>
      )}
    </div>
  );
}

export default SupplierTenders; 