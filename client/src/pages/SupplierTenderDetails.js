import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, FileText, DollarSign, Calendar, MapPin,
  Building, Clock, AlertCircle, Download, Eye,
  CheckCircle, Users, Award
} from 'lucide-react';
import { useAuth } from '../Context/AuthContext';

function SupplierTenderDetails() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { tenderId } = useParams();
  
  const [isLoading, setIsLoading] = useState(true);
  const [tender, setTender] = useState(null);
  const [error, setError] = useState(null);

  // Mock tender data based on tenderId
  const mockTenders = {
    '1': {
      id: 1,
      title: "Construction of Primary Healthcare Centers",
      category: "Healthcare",
      budget: "₦150,000,000",
      location: "Gusau, Zamfara State",
      deadline: "2024-12-20",
      status: "Open",
      description: "Construction of 5 modern healthcare centers across Zamfara State with modern medical facilities, waiting areas, and staff quarters. The project aims to improve healthcare access in rural communities.",
      requirements: "ISO 9001 certification, minimum 5 years experience in healthcare construction, Class A contractor license, local presence in Zamfara State",
      specifications: "5 healthcare centers, each with 20-bed capacity, modern medical equipment, solar power backup, water supply system, waste management facilities",
      documents: [
        "Technical specifications.pdf",
        "Site survey report.pdf",
        "Environmental impact assessment.pdf",
        "Contract terms and conditions.pdf",
        "Zamfara State building codes.pdf"
      ],
      contactPerson: "Alhaji Ibrahim Suleiman",
      contactEmail: "procurement@zamfara.gov.ng",
      contactPhone: "+234 803 123 4567",
      submissionDeadline: "2024-12-20 17:00 WAT",
      preBidMeeting: "2024-12-10 10:00 WAT",
      siteVisit: "2024-12-12 09:00 WAT"
    },
    '2': {
      id: 2,
      title: "Road Rehabilitation Project - Phase 2",
      category: "Infrastructure",
      budget: "₦320,000,000",
      location: "Kaura Namoda, Zamfara State",
      deadline: "2024-12-25",
      status: "Open",
      description: "Rehabilitation of major roads connecting Kaura Namoda to surrounding communities. The project includes road widening, drainage systems, and street lighting installation.",
      requirements: "Minimum 10 years experience in road construction, Class A contractor license, heavy equipment availability, local workforce capacity",
      specifications: "15km road rehabilitation, drainage systems, street lighting, road markings, safety barriers",
      documents: [
        "Road design specifications.pdf",
        "Traffic impact assessment.pdf",
        "Environmental clearance.pdf",
        "Contract terms.pdf",
        "Safety guidelines.pdf"
      ],
      contactPerson: "Engr. Mohammed Bello",
      contactEmail: "infrastructure@zamfara.gov.ng",
      contactPhone: "+234 803 234 5678",
      submissionDeadline: "2024-12-25 17:00 WAT",
      preBidMeeting: "2024-12-15 10:00 WAT",
      siteVisit: "2024-12-17 09:00 WAT"
    },
    '3': {
      id: 3,
      title: "Agricultural Equipment Supply",
      category: "Agriculture",
      budget: "₦85,000,000",
      location: "Talata Mafara, Zamfara State",
      deadline: "2024-12-15",
      status: "Open",
      description: "Supply of modern agricultural equipment for state farming initiatives. Equipment includes tractors, harvesters, irrigation systems, and storage facilities.",
      requirements: "Authorized dealer/distributor, warranty coverage, after-sales service, training provision, spare parts availability",
      specifications: "10 tractors, 5 harvesters, irrigation systems, storage silos, maintenance tools",
      documents: [
        "Equipment specifications.pdf",
        "Warranty terms.pdf",
        "Maintenance schedule.pdf",
        "Training requirements.pdf",
        "Delivery timeline.pdf"
      ],
      contactPerson: "Dr. Fatima Usman",
      contactEmail: "agriculture@zamfara.gov.ng",
      contactPhone: "+234 803 345 6789",
      submissionDeadline: "2024-12-15 17:00 WAT",
      preBidMeeting: "2024-12-05 10:00 WAT",
      siteVisit: "2024-12-07 09:00 WAT"
    },
    '4': {
      id: 4,
      title: "School Building Construction",
      category: "Education",
      budget: "₦200,000,000",
      location: "Anka, Zamfara State",
      deadline: "2024-12-30",
      status: "Open",
      description: "Construction of 3 new primary schools in Anka local government area. Each school will have 12 classrooms, administrative offices, library, and playground.",
      requirements: "Minimum 8 years experience in educational facility construction, Class A contractor license, child safety compliance, local community engagement",
      specifications: "3 schools, 12 classrooms each, administrative blocks, libraries, playgrounds, security fencing",
      documents: [
        "School design specifications.pdf",
        "Safety standards.pdf",
        "Community consultation report.pdf",
        "Contract terms.pdf",
        "Quality assurance plan.pdf"
      ],
      contactPerson: "Hajiya Aisha Mohammed",
      contactEmail: "education@zamfara.gov.ng",
      contactPhone: "+234 803 456 7890",
      submissionDeadline: "2024-12-30 17:00 WAT",
      preBidMeeting: "2024-12-20 10:00 WAT",
      siteVisit: "2024-12-22 09:00 WAT"
    }
  };

  useEffect(() => {
    // Simulate API call to fetch tender details
    setIsLoading(true);
    setTimeout(() => {
      const tenderData = mockTenders[tenderId];
      if (tenderData) {
        setTender(tenderData);
      } else {
        setError('Tender not found');
      }
      setIsLoading(false);
    }, 1000);
  }, [tenderId]);

  if (isLoading) {
    return (
      <div style={{
        padding: '24px',
        backgroundColor: '#f8fafc',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          textAlign: 'center'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #e5e7eb',
            borderTop: '4px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }}></div>
          <p style={{
            fontSize: '16px',
            color: '#6b7280'
          }}>
            Loading tender details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !tender) {
    return (
      <div style={{
        padding: '24px',
        backgroundColor: '#f8fafc',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          textAlign: 'center',
          backgroundColor: 'white',
          padding: '32px',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #f1f5f9'
        }}>
          <AlertCircle size={48} color="#ef4444" style={{ marginBottom: '16px' }} />
          <h2 style={{
            fontSize: '20px',
            fontWeight: '600',
            color: '#1e293b',
            marginBottom: '8px'
          }}>
            Tender Not Found
          </h2>
          <p style={{
            fontSize: '14px',
            color: '#6b7280',
            marginBottom: '24px'
          }}>
            The tender you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => navigate('/supplier/dashboard')}
            style={{
              padding: '10px 20px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      padding: '24px',
      backgroundColor: '#f8fafc',
      minHeight: '100vh'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '24px'
        }}>
          <button
            onClick={() => navigate('/supplier/dashboard')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              backgroundColor: 'transparent',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              color: '#374151'
            }}
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </button>
          <h1 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#1e293b'
          }}>
            Tender Details
          </h1>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '32px'
        }}>
          {/* Main Content */}
          <div>
            {/* Tender Overview */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '32px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9',
              marginBottom: '24px'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '24px'
              }}>
                <div>
                  <h2 style={{
                    fontSize: '24px',
                    fontWeight: '700',
                    color: '#1e293b',
                    marginBottom: '8px'
                  }}>
                    {tender.title}
                  </h2>
                  <p style={{
                    fontSize: '16px',
                    color: '#64748b',
                    marginBottom: '16px'
                  }}>
                    {tender.description}
                  </p>
                </div>
                <span style={{
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '600',
                  backgroundColor: '#dcfce7',
                  color: '#16a34a'
                }}>
                  {tender.status}
                </span>
              </div>

              {/* Key Information Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
                marginBottom: '24px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <Building size={20} color="#3b82f6" />
                  <div>
                    <p style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      margin: '0 0 4px 0'
                    }}>Category</p>
                    <p style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#1e293b',
                      margin: '0'
                    }}>{tender.category}</p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <MapPin size={20} color="#10b981" />
                  <div>
                    <p style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      margin: '0 0 4px 0'
                    }}>Location</p>
                    <p style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#1e293b',
                      margin: '0'
                    }}>{tender.location}</p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <DollarSign size={20} color="#f59e0b" />
                  <div>
                    <p style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      margin: '0 0 4px 0'
                    }}>Budget</p>
                    <p style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#1e293b',
                      margin: '0'
                    }}>{tender.budget}</p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <Calendar size={20} color="#3b82f6" />
                  <div>
                    <p style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      margin: '0 0 4px 0'
                    }}>Deadline</p>
                    <p style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#1e293b',
                      margin: '0'
                    }}>{tender.deadline}</p>
                  </div>
                </div>
              </div>

              {/* Requirements & Specifications */}
              <div style={{
                display: 'flex',
                gap: '32px',
                marginBottom: '24px'
              }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#1e293b',
                    marginBottom: '8px'
                  }}>Requirements</h3>
                  <p style={{ fontSize: '14px', color: '#64748b' }}>{tender.requirements}</p>
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#1e293b',
                    marginBottom: '8px'
                  }}>Specifications</h3>
                  <p style={{ fontSize: '14px', color: '#64748b' }}>{tender.specifications}</p>
                </div>
              </div>

              {/* Documents */}
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#1e293b',
                  marginBottom: '12px'
                }}>Documents</h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {tender.documents.map((doc, idx) => (
                    <li key={idx} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '8px'
                    }}>
                      <FileText size={16} color="#3b82f6" />
                      <span style={{ fontSize: '14px', color: '#374151' }}>{doc}</span>
                      <button style={{
                        marginLeft: 'auto',
                        background: 'none',
                        border: 'none',
                        color: '#3b82f6',
                        cursor: 'pointer',
                        fontSize: '13px',
                        textDecoration: 'underline'
                      }}>
                        <Download size={14} style={{ marginRight: '4px' }} /> Download
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Status */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9',
              marginBottom: '24px'
            }}>
              <h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#1e293b',
                marginBottom: '20px'
              }}>
                Status
              </h3>
              <span style={{
                padding: '6px 12px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '600',
                backgroundColor: '#dcfce7',
                color: '#16a34a'
              }}>
                {tender.status}
              </span>
              <button
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  backgroundColor: 'transparent',
                  color: '#6b7280',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#f9fafb';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                }}
              >
                Share Tender
              </button>
            </div>

            {/* Important Dates */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9',
              marginBottom: '24px'
            }}>
              <h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#1e293b',
                marginBottom: '20px'
              }}>
                Important Dates
              </h3>
              
              <div style={{
                display: 'grid',
                gap: '16px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  backgroundColor: '#fef3c7',
                  borderRadius: '8px'
                }}>
                  <Calendar size={16} color="#d97706" />
                  <div>
                    <p style={{
                      fontSize: '12px',
                      color: '#92400e',
                      margin: '0 0 2px 0'
                    }}>Pre-Bid Meeting</p>
                    <p style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#92400e',
                      margin: '0'
                    }}>{tender.preBidMeeting}</p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  backgroundColor: '#dbeafe',
                  borderRadius: '8px'
                }}>
                  <Eye size={16} color="#1d4ed8" />
                  <div>
                    <p style={{
                      fontSize: '12px',
                      color: '#1e40af',
                      margin: '0 0 2px 0'
                    }}>Site Visit</p>
                    <p style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#1e40af',
                      margin: '0'
                    }}>{tender.siteVisit}</p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  backgroundColor: '#fee2e2',
                  borderRadius: '8px'
                }}>
                  <AlertCircle size={16} color="#dc2626" />
                  <div>
                    <p style={{
                      fontSize: '12px',
                      color: '#991b1b',
                      margin: '0 0 2px 0'
                    }}>Submission Deadline</p>
                    <p style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#991b1b',
                      margin: '0'
                    }}>{tender.submissionDeadline}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9'
            }}>
              <h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#1e293b',
                marginBottom: '20px'
              }}>
                Contact Information
              </h3>
              
              <div style={{
                display: 'grid',
                gap: '12px'
              }}>
                <div>
                  <p style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    margin: '0 0 4px 0'
                  }}>Contact Person</p>
                  <p style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#1e293b',
                    margin: '0'
                  }}>{tender.contactPerson}</p>
                </div>

                <div>
                  <p style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    margin: '0 0 4px 0'
                  }}>Email</p>
                  <p style={{
                    fontSize: '14px',
                    color: '#3b82f6',
                    margin: '0'
                  }}>{tender.contactEmail}</p>
                </div>

                <div>
                  <p style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    margin: '0 0 4px 0'
                  }}>Phone</p>
                  <p style={{
                    fontSize: '14px',
                    color: '#1e293b',
                    margin: '0'
                  }}>{tender.contactPhone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}

export default SupplierTenderDetails; 