import React, { useState } from 'react';
import { CheckCircle, XCircle, Star, BarChart3, Award } from 'lucide-react';

const BidEvaluationSystem = ({ bids, procurement, onEvaluationUpdate }) => {
  const [currentPhase, setCurrentPhase] = useState('technical');
  const [evaluations, setEvaluations] = useState({});

  const handleTechnicalScoreChange = (bidId, criterion, score) => {
    const updatedEvaluations = { ...evaluations };
    if (!updatedEvaluations[bidId]) {
      updatedEvaluations[bidId] = { technical: {}, financial: {} };
    }
    
    updatedEvaluations[bidId].technical[criterion] = {
      score: Math.min(score, procurement.technicalCriteria.find(c => c.criterion === criterion)?.weight || 0),
      maxScore: procurement.technicalCriteria.find(c => c.criterion === criterion)?.weight || 0
    };
    
    setEvaluations(updatedEvaluations);
    onEvaluationUpdate && onEvaluationUpdate(updatedEvaluations);
  };

  const handleFinancialScoreChange = (bidId, score) => {
    const updatedEvaluations = { ...evaluations };
    if (!updatedEvaluations[bidId]) {
      updatedEvaluations[bidId] = { technical: {}, financial: {} };
    }
    
    updatedEvaluations[bidId].financial.priceCompetitiveness = {
      score: Math.min(score, 30),
      maxScore: 30
    };
    
    setEvaluations(updatedEvaluations);
    onEvaluationUpdate && onEvaluationUpdate(updatedEvaluations);
  };

  const calculateTechnicalScore = (bidId) => {
    const bidEvaluation = evaluations[bidId];
    if (!bidEvaluation?.technical) return 0;
    
    return Object.values(bidEvaluation.technical).reduce((sum, criterion) => sum + criterion.score, 0);
  };

  const calculateFinancialScore = (bidId) => {
    const bidEvaluation = evaluations[bidId];
    if (!bidEvaluation?.financial?.priceCompetitiveness) return 0;
    
    return bidEvaluation.financial.priceCompetitiveness.score;
  };

  const isTechnicallyQualified = (bidId) => {
    const technicalScore = calculateTechnicalScore(bidId);
    const totalPossibleTechnicalScore = procurement.technicalCriteria.reduce((sum, criterion) => sum + criterion.weight, 0);
    return technicalScore >= (totalPossibleTechnicalScore * 0.7); // 70% threshold
  };

  const isFinanciallyQualified = (bidId) => {
    const financialScore = calculateFinancialScore(bidId);
    return financialScore >= 18; // 60% of 30
  };

  const calculateTotalScore = (bidId) => {
    const technicalScore = calculateTechnicalScore(bidId);
    const financialScore = calculateFinancialScore(bidId);
    
    const technicalWeight = procurement.technicalWeight / 100;
    const financialWeight = procurement.financialWeight / 100;
    
    const totalPossibleTechnicalScore = procurement.technicalCriteria.reduce((sum, criterion) => sum + criterion.weight, 0);
    const technicalPercentage = (technicalScore / totalPossibleTechnicalScore) * 100;
    const financialPercentage = (financialScore / 30) * 100;
    
    return (technicalPercentage * technicalWeight) + (financialPercentage * financialWeight);
  };

  const getQualifiedBids = () => {
    return bids.filter(bid => isTechnicallyQualified(bid.id) && isFinanciallyQualified(bid.id));
  };

  const getWinningBid = () => {
    const qualifiedBids = getQualifiedBids();
    if (qualifiedBids.length === 0) return null;
    
    return qualifiedBids.reduce((prev, current) => 
      calculateTotalScore(prev.id) > calculateTotalScore(current.id) ? prev : current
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

  return (
    <div>
      {/* Evaluation Phases */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '24px',
        background: 'white',
        borderRadius: '12px',
        padding: '16px',
        border: '1px solid #e5e7eb'
      }}>
        <button
          onClick={() => setCurrentPhase('technical')}
          style={{
            background: currentPhase === 'technical' ? '#3b82f6' : '#f3f4f6',
            color: currentPhase === 'technical' ? 'white' : '#374151',
            border: 'none',
            borderRadius: '8px',
            padding: '12px 24px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          Technical Evaluation
        </button>
        <button
          onClick={() => setCurrentPhase('financial')}
          style={{
            background: currentPhase === 'financial' ? '#3b82f6' : '#f3f4f6',
            color: currentPhase === 'financial' ? 'white' : '#374151',
            border: 'none',
            borderRadius: '8px',
            padding: '12px 24px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          Financial Evaluation
        </button>
        <button
          onClick={() => setCurrentPhase('final')}
          style={{
            background: currentPhase === 'final' ? '#3b82f6' : '#f3f4f6',
            color: currentPhase === 'final' ? 'white' : '#374151',
            border: 'none',
            borderRadius: '8px',
            padding: '12px 24px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          Final Results
        </button>
      </div>

      {/* Technical Evaluation */}
      {currentPhase === 'technical' && (
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '24px',
          border: '1px solid #e5e7eb'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>
            Technical Evaluation
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f9fafb' }}>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                    Bidder
                  </th>
                  {procurement.technicalCriteria.map((criterion) => (
                    <th key={criterion.criterion} style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                      {criterion.criterion} ({criterion.weight})
                    </th>
                  ))}
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                    Total Score
                  </th>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {bids.map((bid) => (
                  <tr key={bid.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '12px' }}>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '600' }}>
                          {bid.bidder.companyName}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {bid.bidder.email}
                        </div>
                      </div>
                    </td>
                    {procurement.technicalCriteria.map((criterion) => (
                      <td key={criterion.criterion} style={{ padding: '12px' }}>
                        <input
                          type="number"
                          min="0"
                          max={criterion.weight}
                          value={evaluations[bid.id]?.technical?.[criterion.criterion]?.score || 0}
                          onChange={(e) => handleTechnicalScoreChange(bid.id, criterion.criterion, parseInt(e.target.value) || 0)}
                          style={{
                            width: '60px',
                            padding: '6px',
                            border: '1px solid #e5e7eb',
                            borderRadius: '4px',
                            fontSize: '14px'
                          }}
                        />
                      </td>
                    ))}
                    <td style={{ padding: '12px', fontSize: '16px', fontWeight: '600' }}>
                      {calculateTechnicalScore(bid.id)}/{procurement.technicalCriteria.reduce((sum, c) => sum + c.weight, 0)}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: isTechnicallyQualified(bid.id) ? '#d1fae5' : '#fee2e2',
                        color: isTechnicallyQualified(bid.id) ? '#059669' : '#dc2626'
                      }}>
                        {isTechnicallyQualified(bid.id) ? 'Qualified' : 'Disqualified'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Financial Evaluation */}
      {currentPhase === 'financial' && (
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '24px',
          border: '1px solid #e5e7eb'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>
            Financial Evaluation (Only Technically Qualified Bids)
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f9fafb' }}>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                    Bidder
                  </th>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                    Bid Amount
                  </th>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                    Price Score (30)
                  </th>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {bids.filter(bid => isTechnicallyQualified(bid.id)).map((bid) => (
                  <tr key={bid.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '12px' }}>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '600' }}>
                          {bid.bidder.companyName}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {bid.bidder.email}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', fontSize: '16px', fontWeight: '600' }}>
                      {formatCurrency(bid.bidAmount)}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <input
                        type="number"
                        min="0"
                        max="30"
                        value={evaluations[bid.id]?.financial?.priceCompetitiveness?.score || 0}
                        onChange={(e) => handleFinancialScoreChange(bid.id, parseInt(e.target.value) || 0)}
                        style={{
                          width: '60px',
                          padding: '6px',
                          border: '1px solid #e5e7eb',
                          borderRadius: '4px',
                          fontSize: '14px'
                        }}
                      />
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: isFinanciallyQualified(bid.id) ? '#d1fae5' : '#fee2e2',
                        color: isFinanciallyQualified(bid.id) ? '#059669' : '#dc2626'
                      }}>
                        {isFinanciallyQualified(bid.id) ? 'Qualified' : 'Disqualified'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Final Results */}
      {currentPhase === 'final' && (
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '24px',
          border: '1px solid #e5e7eb'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>
            Final Evaluation Results
          </h3>
          
          {getQualifiedBids().length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              color: '#6b7280'
            }}>
              <XCircle size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
              <p>No bids qualified for final evaluation</p>
            </div>
          ) : (
            <>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#f9fafb' }}>
                      <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                        Rank
                      </th>
                      <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                        Bidder
                      </th>
                      <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                        Bid Amount
                      </th>
                      <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                        Technical Score
                      </th>
                      <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                        Financial Score
                      </th>
                      <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                        Total Score
                      </th>
                      <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {getQualifiedBids()
                      .sort((a, b) => calculateTotalScore(b.id) - calculateTotalScore(a.id))
                      .map((bid, index) => {
                        const isWinner = getWinningBid()?.id === bid.id;
                        return (
                          <tr key={bid.id} style={{ 
                            borderBottom: '1px solid #e5e7eb',
                            background: isWinner ? '#f0f9ff' : 'white'
                          }}>
                            <td style={{ padding: '12px', fontSize: '16px', fontWeight: '600' }}>
                              {index + 1}
                            </td>
                            <td style={{ padding: '12px' }}>
                              <div>
                                <div style={{ fontSize: '14px', fontWeight: '600' }}>
                                  {bid.bidder.companyName}
                                </div>
                                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                                  {bid.bidder.email}
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: '12px', fontSize: '16px', fontWeight: '600' }}>
                              {formatCurrency(bid.bidAmount)}
                            </td>
                            <td style={{ padding: '12px' }}>
                              {calculateTechnicalScore(bid.id)}/{procurement.technicalCriteria.reduce((sum, c) => sum + c.weight, 0)}
                            </td>
                            <td style={{ padding: '12px' }}>
                              {calculateFinancialScore(bid.id)}/30
                            </td>
                            <td style={{ padding: '12px', fontSize: '16px', fontWeight: '600' }}>
                              {calculateTotalScore(bid.id).toFixed(2)}%
                            </td>
                            <td style={{ padding: '12px' }}>
                              <span style={{
                                padding: '4px 8px',
                                borderRadius: '12px',
                                fontSize: '12px',
                                fontWeight: '500',
                                background: isWinner ? '#d1fae5' : '#f3f4f6',
                                color: isWinner ? '#059669' : '#6b7280'
                              }}>
                                {isWinner ? 'Winner' : 'Qualified'}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>

              {getWinningBid() && (
                <div style={{
                  background: '#f0f9ff',
                  border: '1px solid #0ea5e9',
                  borderRadius: '12px',
                  padding: '20px',
                  marginTop: '20px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <Award size={20} color="#0ea5e9" />
                    <h4 style={{ margin: 0, color: '#0ea5e9', fontSize: '16px', fontWeight: '600' }}>
                      Recommended Award
                    </h4>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                    <div>
                      <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Winning Bidder</div>
                      <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                        {getWinningBid().bidder.companyName}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Bid Amount</div>
                      <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                        {formatCurrency(getWinningBid().bidAmount)}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Total Score</div>
                      <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                        {calculateTotalScore(getWinningBid().id).toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default BidEvaluationSystem; 