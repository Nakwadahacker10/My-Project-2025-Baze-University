import React from 'react';
import { FileText, Clock, DollarSign, Users, TrendingUp } from 'lucide-react';

const ProcurementStats = ({ stats }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const StatCard = ({ title, value, icon, color, change, subtitle }) => (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e7eb',
      transition: 'all 0.3s ease'
    }}
    onMouseEnter={(e) => {
      e.target.style.transform = 'translateY(-4px)';
      e.target.style.boxShadow = '0 10px 25px -3px rgba(0, 0, 0, 0.1)';
    }}
    onMouseLeave={(e) => {
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          color: 'white'
        }}>
          {icon}
        </div>
        {change && (
          <div style={{
            fontSize: '14px',
            color: change > 0 ? '#10b981' : '#ef4444',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <TrendingUp size={16} />
            {change > 0 ? '+' : ''}{change}%
          </div>
        )}
      </div>
      <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
        {value}
      </div>
      <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>
        {title}
      </div>
      {subtitle && (
        <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>
          {subtitle}
        </div>
      )}
    </div>
  );

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px',
      marginBottom: '24px'
    }}>
      <StatCard
        title="Total Procurements"
        value={stats.totalProcurements || 0}
        icon={<FileText />}
        color="#3b82f6"
        change={12}
        subtitle="Active projects"
      />
      <StatCard
        title="Pending Approval"
        value={stats.pendingApprovals || 0}
        icon={<Clock />}
        color="#f59e0b"
        change={-5}
        subtitle="Awaiting review"
      />
      <StatCard
        title="Total Budget"
        value={formatCurrency(stats.totalBudget || 0)}
        icon={<DollarSign />}
        color="#10b981"
        change={23}
        subtitle="Allocated funds"
      />
      <StatCard
        title="Total Bids"
        value={stats.totalBids || 0}
        icon={<Users />}
        color="#8b5cf6"
        change={8}
        subtitle="Submitted bids"
      />
    </div>
  );
};

export default ProcurementStats; 