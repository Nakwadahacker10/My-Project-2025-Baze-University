import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function BidReview() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [bid, setBid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [evaluationScores, setEvaluationScores] = useState({
    technical: 0,
    financial: 0,
    experience: 0,
    capacity: 0
  });
  const [comments, setComments] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  // Mock bid data for demonstration
  const mockBid = useCallback(() => ({
    id: id,
    tenderTitle: "Construction of Primary Health Care Center",
    supplierName: "ABC Construction Ltd",
    supplierEmail: "info@abcconstruction.com",
    supplierPhone: "+234 801 234 5678",
    bidAmount: 45000000,
    currency: "NGN",
    submissionDate: "2024-01-15T10:30:00Z",
    documents: [
      { name: "Technical Proposal", type: "pdf", size: "2.5MB" },
      { name: "Financial Proposal", type: "pdf", size: "1.8MB" },
      { name: "Company Profile", type: "pdf", size: "3.2MB" },
      { name: "Tax Clearance Certificate", type: "pdf", size: "1.1MB" }
    ],
    status: "under_review",
    evaluationCriteria: {
      technical: { weight: 40, description: "Technical approach and methodology" },
      financial: { weight: 30, description: "Cost effectiveness and value for money" },
      experience: { weight: 20, description: "Past performance and experience" },
      capacity: { weight: 10, description: "Financial and technical capacity" }
    }
  }), [id]);

  useEffect(() => {
    // Simulate API call to fetch bid details
    const fetchBid = async () => {
      try {
        setLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setBid(mockBid());
      } catch (err) {
        setError('Failed to load bid details');
      } finally {
        setLoading(false);
      }
    };

    fetchBid();
  }, [mockBid]);

  const handleScoreChange = (criterion, score) => {
    setEvaluationScores(prev => ({
      ...prev,
      [criterion]: Math.max(0, Math.min(100, score))
    }));
  };

  const calculateTotalScore = () => {
    const { technical, financial, experience, capacity } = evaluationScores;
    const weights = bid?.evaluationCriteria;
    
    if (!weights) return 0;
    
    return (
      (technical * weights.technical.weight / 100) +
      (financial * weights.financial.weight / 100) +
      (experience * weights.experience.weight / 100) +
      (capacity * weights.capacity.weight / 100)
    );
  };

  const handleReviewSubmit = async () => {
    setIsSubmittingReview(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setToastMessage('Bid evaluation submitted successfully');
      setToastType('success');
      setShowToast(true);
      
      setTimeout(() => {
        navigate('/bids');
      }, 2000);
    } catch (err) {
      setToastMessage('Failed to submit evaluation');
      setToastType('error');
      setShowToast(true);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const handleNotifySupplier = async () => {
    try {
      // Simulate API call to notify supplier
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowNotificationModal(false);
      setToastMessage('Supplier notified successfully');
      setToastType('success');
      setShowToast(true);
    } catch (err) {
      setToastMessage('Failed to notify supplier');
      setToastType('error');
      setShowToast(true);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-NG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDownloadDocument = (document) => {
    // Simulate document download
    console.log(`Downloading ${document.name}`);
    setToastMessage(`${document.name} download started`);
    setToastType('success');
    setShowToast(true);
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '50vh',
        fontSize: '1.2rem',
        color: '#6b7280'
      }}>
        Loading bid details...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '50vh',
        fontSize: '1.2rem',
        color: '#dc2626'
      }}>
        {error}
      </div>
    );
  }

  if (!bid) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '50vh',
        fontSize: '1.2rem',
        color: '#6b7280'
      }}>
        Bid not found
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            color: '#1f2937',
            margin: 0
          }}>
            Bid Evaluation
          </h1>
          <button
            onClick={() => navigate('/bids')}
            style={{
              padding: '8px 16px',
              background: '#6b7280',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.875rem'
            }}
          >
            Back to Bids
          </button>
        </div>
        <p style={{
          color: '#6b7280',
          fontSize: '1rem',
          margin: 0
        }}>
          Evaluating bid for: {bid.tenderTitle}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        {/* Bid Information */}
        <div>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            marginBottom: '24px'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '20px'
            }}>
              Bid Information
            </h2>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '4px'
              }}>
                Supplier
              </label>
              <p style={{
                fontSize: '1rem',
                color: '#1f2937',
                margin: 0
              }}>
                {bid.supplierName}
              </p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '4px'
              }}>
                Contact Information
              </label>
              <p style={{
                fontSize: '1rem',
                color: '#1f2937',
                margin: '4px 0'
              }}>
                {bid.supplierEmail}
              </p>
              <p style={{
                fontSize: '1rem',
                color: '#1f2937',
                margin: '4px 0'
              }}>
                {bid.supplierPhone}
              </p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '4px'
              }}>
                Bid Amount
              </label>
              <p style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                color: '#059669',
                margin: 0
              }}>
                {bid.currency} {bid.bidAmount.toLocaleString()}
              </p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '4px'
              }}>
                Submission Date
              </label>
              <p style={{
                fontSize: '1rem',
                color: '#1f2937',
                margin: 0
              }}>
                {new Date(bid.submissionDate).toLocaleDateString('en-NG')}
              </p>
            </div>
          </div>

          {/* Documents */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '16px'
            }}>
              Submitted Documents
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {bid.documents.map((doc, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    background: '#f9fafb'
                  }}
                >
                  <div>
                    <p style={{
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: '#1f2937',
                      margin: '0 0 4px 0'
                    }}>
                      {doc.name}
                    </p>
                    <p style={{
                      fontSize: '0.75rem',
                      color: '#6b7280',
                      margin: 0
                    }}>
                      {doc.type.toUpperCase()} • {doc.size}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDownloadDocument(doc)}
                    style={{
                      padding: '6px 12px',
                      background: '#2563eb',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '0.75rem'
                    }}
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Evaluation Form */}
        <div>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '20px'
            }}>
              Evaluation Criteria
            </h2>

            {Object.entries(bid.evaluationCriteria).map(([criterion, details]) => (
              <div key={criterion} style={{ marginBottom: '24px' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '8px'
                }}>
                  <label style={{
                    fontSize: '1rem',
                    fontWeight: '500',
                    color: '#374151',
                    textTransform: 'capitalize'
                  }}>
                    {criterion} Score
                  </label>
                  <span style={{
                    fontSize: '0.875rem',
                    color: '#6b7280'
                  }}>
                    Weight: {details.weight}%
                  </span>
                </div>
                
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={evaluationScores[criterion]}
                  onChange={(e) => handleScoreChange(criterion, parseInt(e.target.value))}
                  style={{
                    width: '100%',
                    marginBottom: '8px'
                  }}
                />
                
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{
                    fontSize: '0.875rem',
                    color: '#6b7280'
                  }}>
                    {evaluationScores[criterion]}/100
                  </span>
                  <span style={{
                    fontSize: '0.875rem',
                    color: '#6b7280'
                  }}>
                    {details.description}
                  </span>
                </div>
              </div>
            ))}

            <div style={{
              padding: '16px',
              background: '#f0f9ff',
              borderRadius: '8px',
              marginBottom: '24px'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: '#1e40af'
                }}>
                  Total Score
                </span>
                <span style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  color: '#1e40af'
                }}>
                  {calculateTotalScore().toFixed(1)}/100
                </span>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '8px'
              }}>
                Evaluation Comments
              </label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Provide detailed comments about the bid evaluation..."
                style={{
                  width: '100%',
                  minHeight: '120px',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  resize: 'vertical'
                }}
              />
            </div>

            <div style={{
              display: 'flex',
              gap: '12px'
            }}>
              <button
                onClick={handleReviewSubmit}
                disabled={isSubmittingReview}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: '#059669',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: isSubmittingReview ? 'not-allowed' : 'pointer',
                  opacity: isSubmittingReview ? 0.7 : 1
                }}
              >
                {isSubmittingReview ? 'Submitting...' : 'Submit Evaluation'}
              </button>
              
              <button
                onClick={() => setShowNotificationModal(true)}
                style={{
                  padding: '12px 16px',
                  background: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Notify Supplier
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          padding: '16px 24px',
          background: toastType === 'success' ? '#059669' : '#dc2626',
          color: 'white',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          zIndex: 1000
        }}>
          {toastMessage}
        </div>
      )}

      {/* Notification Modal */}
      {showNotificationModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '24px',
            maxWidth: '400px',
            width: '100%',
            margin: '20px'
          }}>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '16px'
            }}>
              Notify Supplier
            </h3>
            <p style={{
              color: '#6b7280',
              marginBottom: '24px'
            }}>
              Send a notification to {bid.supplierName} about the evaluation status?
            </p>
            <div style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'flex-end'
            }}>
              <button
                onClick={() => setShowNotificationModal(false)}
                style={{
                  padding: '8px 16px',
                  background: '#6b7280',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleNotifySupplier}
                style={{
                  padding: '8px 16px',
                  background: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Send Notification
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BidReview;