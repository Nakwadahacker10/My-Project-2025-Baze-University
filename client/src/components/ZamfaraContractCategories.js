import React from 'react';
import { DollarSign, Users, CheckCircle, AlertCircle } from 'lucide-react';

const ZamfaraContractCategories = ({ selectedBudget, onCategorySelect }) => {
  const contractCategories = [
    { 
      name: 'Category One - Chief Executive of Parastatals',
      range: 'Up to ₦5,000,000',
      maxAmount: 5000000,
      approvals: ['HOD'],
      description: 'Low-value contracts requiring minimal approval'
    },
    { 
      name: 'Category Two - Board of a Parastatal/Corporation',
      range: '₦5,000,001 - ₦10,000,000',
      maxAmount: 10000000,
      approvals: ['HOD', 'Director'],
      description: 'Medium-value contracts with departmental oversight'
    },
    { 
      name: 'Category Three - Permanent Secretary',
      range: '₦10,000,001 - ₦50,000,000',
      maxAmount: 50000000,
      approvals: ['HOD', 'Director', 'Permanent Secretary'],
      description: 'High-value contracts requiring permanent secretary approval'
    },
    { 
      name: 'Category Four - SSG/HOS/Commissioner/Head of EMDs',
      range: '₦50,000,001 - ₦100,000,000',
      maxAmount: 100000000,
      approvals: ['HOD', 'Director', 'Permanent Secretary', 'Commissioner'],
      description: 'Major contracts requiring commissioner approval'
    },
    { 
      name: 'Category Five - Ministerial Tender Board',
      range: '₦100,000,001 - ₦200,000,000',
      maxAmount: 200000000,
      approvals: ['HOD', 'Director', 'Permanent Secretary', 'Commissioner'],
      description: 'Large contracts requiring ministerial tender board'
    },
    { 
      name: 'Category Six - Finance and General Purpose Committee (FGPC)',
      range: '₦200,000,001 - ₦500,000,000',
      maxAmount: 500000000,
      approvals: ['HOD', 'Director', 'Permanent Secretary', 'Commissioner', 'FGPC'],
      description: 'Major infrastructure projects requiring FGPC approval'
    },
    { 
      name: 'Category Seven - State Executive Council (SEC)',
      range: 'Above ₦500,000,000',
      maxAmount: Infinity,
      approvals: ['HOD', 'Director', 'Permanent Secretary', 'Commissioner', 'FGPC', 'SEC'],
      description: 'Mega projects requiring state executive council approval'
    }
  ];

  const getCategoryForBudget = (budget) => {
    return contractCategories.find(cat => budget <= cat.maxAmount);
  };

  const selectedCategory = selectedBudget ? getCategoryForBudget(selectedBudget) : null;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div style={{ marginBottom: '24px' }}>
      <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>
        Zamfara State Contract Categories
      </h3>
      
      {/* Selected Category Display */}
      {selectedCategory && (
        <div style={{
          background: '#f0f9ff',
          border: '1px solid #0ea5e9',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <CheckCircle size={20} color="#0ea5e9" />
            <h4 style={{ margin: 0, color: '#0ea5e9', fontSize: '16px', fontWeight: '600' }}>
              Selected Category: {selectedCategory.name}
            </h4>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Budget Range</div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>{selectedCategory.range}</div>
            </div>
            <div>
              <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Bid Security (2.5%)</div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                {formatCurrency(selectedBudget * 0.025)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Approval Chain</div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                {selectedCategory.approvals.join(' → ')}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Categories Table */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        overflow: 'hidden'
      }}>
        <div style={{
          background: '#f9fafb',
          padding: '16px',
          borderBottom: '1px solid #e5e7eb'
        }}>
          <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>All Contract Categories</h4>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f3f4f6' }}>
                <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                  Category
                </th>
                <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                  Budget Range
                </th>
                <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                  Approval Chain
                </th>
                <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: '600' }}>
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {contractCategories.map((category, index) => {
                const isSelected = selectedCategory && selectedCategory.name === category.name;
                return (
                  <tr 
                    key={index} 
                    style={{ 
                      borderBottom: '1px solid #e5e7eb',
                      background: isSelected ? '#f0f9ff' : 'white',
                      cursor: 'pointer'
                    }}
                    onClick={() => onCategorySelect && onCategorySelect(category)}
                  >
                    <td style={{ padding: '12px' }}>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '500', color: '#1f2937' }}>
                          {category.name}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {category.description}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontSize: '14px', fontWeight: '500' }}>
                        {category.range}
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontSize: '14px', color: '#374151' }}>
                        {category.approvals.join(' → ')}
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      {isSelected ? (
                        <span style={{
                          padding: '4px 8px',
                          background: '#10b981',
                          color: 'white',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}>
                          Selected
                        </span>
                      ) : (
                        <span style={{
                          padding: '4px 8px',
                          background: '#f3f4f6',
                          color: '#6b7280',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}>
                          Available
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Key Information */}
      <div style={{
        background: '#fef3c7',
        border: '1px solid #f59e0b',
        borderRadius: '12px',
        padding: '16px',
        marginTop: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <AlertCircle size={16} color="#d97706" />
          <span style={{ fontSize: '14px', fontWeight: '600', color: '#d97706' }}>
            Important Notes
          </span>
        </div>
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', color: '#92400e' }}>
          <li>Bid security is 2.5% of the estimated budget</li>
          <li>All approvals must be completed before publication</li>
          <li>Contracts above ₦100M require additional documentation</li>
          <li>FGPC and SEC meetings are scheduled monthly</li>
        </ul>
      </div>
    </div>
  );
};

export default ZamfaraContractCategories; 