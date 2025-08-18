import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Trophy, DollarSign, Calendar, MapPin,
  Building, FileText, Download, CheckCircle, AlertCircle,
  Star, Award, Users, Clock
} from 'lucide-react';
import { useAuth } from '../Context/AuthContext';

function SupplierViewAward() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { awardId } = useParams();
  
  const [award, setAward] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch award details
    const fetchAward = async () => {
      console.log('SupplierViewAward: Starting to fetch award data...');
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock award data
        const mockAward = {
          id: awardId || '1',
          tenderTitle: "Road Rehabilitation Project - Phase 2",
          awardDate: "2024-11-15",
          contractValue: "₦315,000,000",
          projectDuration: "18 months",
          location: "Kaura Namoda, Zamfara State",
          status: "awarded", // awarded, pending, rejected
          score: 92.5,
          rank: 1,
          totalBidders: 8,
          evaluationCriteria: {
            technical: 85,
            financial: 95,
            experience: 90,
            capacity: 88
          },
          contractTerms: {
            startDate: "2024-12-01",
            completionDate: "2026-05-31",
            paymentTerms: "30% advance, 60% milestone, 10% completion",
            performanceBond: "10% of contract value",
            advancePayment: "30% of contract value"
          },
          documents: [
            "Award Letter.pdf",
            "Contract Agreement.pdf",
            "Performance Bond Form.pdf",
            "Technical Specifications.pdf",
            "Payment Schedule.pdf",
            "Zamfara State Project Guidelines.pdf"
          ],
          nextSteps: [
            "Sign contract agreement within 7 days",
            "Submit performance bond within 14 days",
            "Mobilize resources and equipment",
            "Attend project kickoff meeting in Gusau",
            "Submit detailed project plan",
            "Obtain necessary permits from Zamfara State authorities"
          ],
          contactPerson: "Alhaji Mohammed Bello",
          contactEmail: "procurement@zamfara.gov.ng",
          contactPhone: "+234 803 123 4567"
        };
        
        console.log('SupplierViewAward: Award data loaded:', mockAward);
        setAward(mockAward);
      } catch (error) {
        console.error('SupplierViewAward: Error fetching award:', error);
      } finally {
        setIsLoading(false);
        console.log('SupplierViewAward: Loading finished');
      }
    };

    fetchAward();
  }, [awardId]);

  const handleDownloadDocument = (documentName) => {
    // Simulate document download
    console.log('Downloading:', documentName);
    alert(`Downloading ${documentName}...`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'awarded':
        return { bg: '#dcfce7', text: '#16a34a', border: '#bbf7d0' };
      case 'pending':
        return { bg: '#fef3c7', text: '#d97706', border: '#fde68a' };
      case 'rejected':
        return { bg: '#fee2e2', text: '#dc2626', border: '#fecaca' };
      default:
        return { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' };
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'awarded':
        return 'Awarded';
      case 'pending':
        return 'Under Review';
      case 'rejected':
        return 'Not Awarded';
      default:
        return 'Unknown';
    }
  };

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
          }} />
          <p style={{
            fontSize: '16px',
            color: '#6b7280'
          }}>
            Loading award details...
          </p>
        </div>
      </div>
    );
  }

  if (!award) {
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
          <AlertCircle size={48} color="#ef4444" style={{ marginBottom: '16px' }} />
          <h2 style={{
            fontSize: '20px',
            fontWeight: '600',
            color: '#1e293b',
            marginBottom: '8px'
          }}>
            Award Not Found
          </h2>
          <p style={{
            fontSize: '16px',
            color: '#6b7280',
            marginBottom: '24px'
          }}>
            The award you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => navigate('/supplier/my-bids')}
            style={{
              padding: '12px 24px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            Back to My Bids
          </button>
        </div>
      </div>
    );
  }

  const statusColors = getStatusColor(award.status);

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
            onClick={() => navigate('/supplier/my-bids')}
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
            Back to My Bids
          </button>
          <h1 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#1e293b'
          }}>
            Award Details
          </h1>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          gap: '32px'
        }}>
          {/* Main Content */}
          <div>
            {/* Award Status Card */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '32px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9',
              marginBottom: '24px',
              borderLeft: `4px solid ${statusColors.border}`
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                marginBottom: '24px'
              }}>
                <div style={{
                  padding: '12px',
                  backgroundColor: statusColors.bg,
                  borderRadius: '12px'
                }}>
                  <Trophy size={24} color={statusColors.text} />
                </div>
                <div>
                  <h2 style={{
                    fontSize: '24px',
                    fontWeight: '700',
                    color: '#1e293b',
                    marginBottom: '4px'
                  }}>
                    {award.tenderTitle}
                  </h2>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <span style={{
                      padding: '4px 12px',
                      backgroundColor: statusColors.bg,
                      color: statusColors.text,
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {getStatusText(award.status)}
                    </span>
                    <span style={{
                      fontSize: '14px',
                      color: '#6b7280'
                    }}>
                      Awarded on {award.awardDate}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '24px'
              }}>
                <div style={{
                  textAlign: 'center',
                  padding: '16px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <DollarSign size={24} color="#059669" style={{ marginBottom: '8px' }} />
                  <div style={{
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#1e293b',
                    marginBottom: '4px'
                  }}>
                    {award.contractValue}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b7280'
                  }}>
                    Contract Value
                  </div>
                </div>

                <div style={{
                  textAlign: 'center',
                  padding: '16px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <Clock size={24} color="#3b82f6" style={{ marginBottom: '8px' }} />
                  <div style={{
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#1e293b',
                    marginBottom: '4px'
                  }}>
                    {award.projectDuration}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b7280'
                  }}>
                    Project Duration
                  </div>
                </div>

                <div style={{
                  textAlign: 'center',
                  padding: '16px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <Star size={24} color="#f59e0b" style={{ marginBottom: '8px' }} />
                  <div style={{
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#1e293b',
                    marginBottom: '4px'
                  }}>
                    {award.score}%
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b7280'
                  }}>
                    Evaluation Score
                  </div>
                </div>

                <div style={{
                  textAlign: 'center',
                  padding: '16px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '8px'
                }}>
                  <Award size={24} color="#8b5cf6" style={{ marginBottom: '8px' }} />
                  <div style={{
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#1e293b',
                    marginBottom: '4px'
                  }}>
                    #{award.rank}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b7280'
                  }}>
                    Rank (of {award.totalBidders})
                  </div>
                </div>
              </div>
            </div>

            {/* Evaluation Details */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '32px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9',
              marginBottom: '24px'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#1e293b',
                marginBottom: '24px'
              }}>
                Evaluation Results
              </h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '16px'
              }}>
                {Object.entries(award.evaluationCriteria).map(([criterion, score]) => (
                  <div key={criterion} style={{
                    padding: '16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    backgroundColor: '#f9fafb'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '8px'
                    }}>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#374151',
                        textTransform: 'capitalize'
                      }}>
                        {criterion}
                      </span>
                      <span style={{
                        fontSize: '16px',
                        fontWeight: '700',
                        color: '#059669'
                      }}>
                        {score}%
                      </span>
                    </div>
                    <div style={{
                      width: '100%',
                      height: '6px',
                      backgroundColor: '#e5e7eb',
                      borderRadius: '3px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        width: `${score}%`,
                        height: '100%',
                        backgroundColor: '#059669',
                        borderRadius: '3px'
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contract Terms */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '32px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9',
              marginBottom: '24px'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#1e293b',
                marginBottom: '24px'
              }}>
                Contract Terms
              </h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '24px'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    Start Date
                  </label>
                  <div style={{
                    padding: '12px',
                    backgroundColor: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: '#374151'
                  }}>
                    {award.contractTerms.startDate}
                  </div>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    Completion Date
                  </label>
                  <div style={{
                    padding: '12px',
                    backgroundColor: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: '#374151'
                  }}>
                    {award.contractTerms.completionDate}
                  </div>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    Payment Terms
                  </label>
                  <div style={{
                    padding: '12px',
                    backgroundColor: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: '#374151'
                  }}>
                    {award.contractTerms.paymentTerms}
                  </div>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#374151',
                    marginBottom: '8px'
                  }}>
                    Performance Bond
                  </label>
                  <div style={{
                    padding: '12px',
                    backgroundColor: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: '#374151'
                  }}>
                    {award.contractTerms.performanceBond}
                  </div>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '32px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#1e293b',
                marginBottom: '24px'
              }}>
                Next Steps
              </h3>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                {award.nextSteps.map((step, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    backgroundColor: '#f8fafc',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      backgroundColor: '#3b82f6',
                      color: 'white',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {index + 1}
                    </div>
                    <span style={{
                      fontSize: '14px',
                      color: '#374151'
                    }}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Project Information */}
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
                Project Information
              </h3>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}>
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
                    <strong>Location:</strong> {award.location}
                  </span>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Building size={16} color="#8b5cf6" />
                  <span style={{
                    fontSize: '14px',
                    color: '#374151'
                  }}>
                    <strong>Category:</strong> Construction
                  </span>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Users size={16} color="#059669" />
                  <span style={{
                    fontSize: '14px',
                    color: '#374151'
                  }}>
                    <strong>Total Bidders:</strong> {award.totalBidders}
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Information */}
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
                Contact Information
              </h3>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <div>
                  <label style={{
                    fontSize: '12px',
                    fontWeight: '500',
                    color: '#6b7280',
                    textTransform: 'uppercase'
                  }}>
                    Contact Person
                  </label>
                  <div style={{
                    fontSize: '14px',
                    color: '#374151',
                    fontWeight: '500'
                  }}>
                    {award.contactPerson}
                  </div>
                </div>
                <div>
                  <label style={{
                    fontSize: '12px',
                    fontWeight: '500',
                    color: '#6b7280',
                    textTransform: 'uppercase'
                  }}>
                    Email
                  </label>
                  <div style={{
                    fontSize: '14px',
                    color: '#3b82f6'
                  }}>
                    {award.contactEmail}
                  </div>
                </div>
                <div>
                  <label style={{
                    fontSize: '12px',
                    fontWeight: '500',
                    color: '#6b7280',
                    textTransform: 'uppercase'
                  }}>
                    Phone
                  </label>
                  <div style={{
                    fontSize: '14px',
                    color: '#374151'
                  }}>
                    {award.contactPhone}
                  </div>
                </div>
              </div>
            </div>

            {/* Documents */}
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
                Documents
              </h3>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}>
                {award.documents.map((doc, index) => (
                  <button
                    key={index}
                    onClick={() => handleDownloadDocument(doc)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '12px',
                      backgroundColor: '#f9fafb',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      color: '#374151',
                      textAlign: 'left',
                      width: '100%',
                      transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.backgroundColor = '#f3f4f6';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.backgroundColor = '#f9fafb';
                    }}
                  >
                    <FileText size={16} color="#6b7280" />
                    <span style={{ flex: 1 }}>{doc}</span>
                    <Download size={16} color="#3b82f6" />
                  </button>
                ))}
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

export default SupplierViewAward; 