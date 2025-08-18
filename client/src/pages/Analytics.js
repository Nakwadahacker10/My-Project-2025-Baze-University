import React, { useState } from 'react';
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  TrendingDown, 
  Download, 
  Filter, 
  Calendar,
  DollarSign,
  Users,
  Clock,
  Award,
  Target,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  RefreshCw,
  Settings,
  Zap,
  Star,
  Shield,
  CheckCircle,
  AlertTriangle,
  Info
} from 'lucide-react';

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [isLoading, setIsLoading] = useState(false);

  // Enhanced metrics with more detailed data
  const metrics = [
    { 
      name: 'Total Procurement Value', 
      value: '₦2.45B', 
      change: '+18.5%', 
      trend: 'up',
      icon: DollarSign,
      color: '#10b981',
      bgColor: '#d1fae5',
      detail: 'vs ₦2.07B last period'
    },
    { 
      name: 'Completed Procurements', 
      value: '142', 
      change: '+12.3%', 
      trend: 'up',
      icon: CheckCircle,
      color: '#3b82f6',
      bgColor: '#dbeafe',
      detail: 'vs 126 last period'
    },
    { 
      name: 'Avg. Processing Time', 
      value: '23 days', 
      change: '-5.2 days', 
      trend: 'down',
      icon: Clock,
      color: '#f59e0b',
      bgColor: '#fef3c7',
      detail: 'vs 28.2 days last period'
    },
    { 
      name: 'Active Vendors', 
      value: '86', 
      change: '+8.7%', 
      trend: 'up',
      icon: Users,
      color: '#8b5cf6',
      bgColor: '#ede9fe',
      detail: 'vs 79 last period'
    }
  ];

  // Chart data for procurement trends
  const procurementTrends = [
    { month: 'Jan', value: 180, target: 200 },
    { month: 'Feb', value: 220, target: 200 },
    { month: 'Mar', value: 195, target: 200 },
    { month: 'Apr', value: 240, target: 200 },
    { month: 'May', value: 280, target: 200 },
    { month: 'Jun', value: 245, target: 200 }
  ];

  // Category distribution data
  const categoryData = [
    { name: 'Construction', value: 35, color: '#3b82f6' },
    { name: 'IT Services', value: 25, color: '#10b981' },
    { name: 'Office Supplies', value: 20, color: '#f59e0b' },
    { name: 'Consulting', value: 15, color: '#8b5cf6' },
    { name: 'Others', value: 5, color: '#ef4444' }
  ];

  // Top performing vendors
  const topVendors = [
    { name: 'ABC Construction Ltd', value: '₦450M', projects: 12, rating: 4.8 },
    { name: 'Tech Innovations Inc', value: '₦320M', projects: 8, rating: 4.6 },
    { name: 'Global Solutions Ltd', value: '₦280M', projects: 15, rating: 4.7 },
    { name: 'Strategic Advisors Co', value: '₦190M', projects: 6, rating: 4.5 },
    { name: 'Creative Ads Agency', value: '₦150M', projects: 9, rating: 4.4 }
  ];

  // Performance insights
  const insights = [
    {
      type: 'positive',
      title: 'Processing Time Improved',
      description: 'Average processing time reduced by 18.4% this quarter',
      icon: TrendingDown,
      color: '#10b981'
    },
    {
      type: 'positive',
      title: 'Vendor Satisfaction High',
      description: '95% of vendors reported satisfaction with the process',
      icon: Star,
      color: '#f59e0b'
    },
    {
      type: 'warning',
      title: 'Budget Utilization',
      description: '87% of allocated budget utilized, 13% remaining',
      icon: Target,
      color: '#f59e0b'
    }
  ];

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const MetricCard = ({ metric }) => {
    const IconComponent = metric.icon;
    return (
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        border: '1px solid #e5e7eb',
        transition: 'all 0.3s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-4px)';
        e.target.style.boxShadow = '0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: metric.bgColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: metric.color
          }}>
            <IconComponent size={24} />
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '4px 8px',
            borderRadius: '6px',
            background: metric.trend === 'up' ? '#d1fae5' : '#fee2e2',
            color: metric.trend === 'up' ? '#065f46' : '#991b1b',
            fontSize: '12px',
            fontWeight: '600'
          }}>
            {metric.trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {metric.change}
          </div>
        </div>
        <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
          {metric.value}
        </div>
        <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>
          {metric.name}
        </div>
        <div style={{ fontSize: '12px', color: '#9ca3af' }}>
          {metric.detail}
        </div>
      </div>
    );
  };

  const ChartCard = ({ title, children, icon: Icon }) => (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      border: '1px solid #e5e7eb'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Icon size={20} color="#3b82f6" />
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
            {title}
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button style={{
            padding: '6px 12px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            background: 'white',
            color: '#6b7280',
            fontSize: '12px',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = '#3b82f6';
            e.target.style.color = '#3b82f6';
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = '#d1d5db';
            e.target.style.color = '#6b7280';
          }}>
            <Download size={14} />
          </button>
          <button style={{
            padding: '6px 12px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            background: 'white',
            color: '#6b7280',
            fontSize: '12px',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = '#3b82f6';
            e.target.style.color = '#3b82f6';
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = '#d1d5db';
            e.target.style.color = '#6b7280';
          }}>
            <Eye size={14} />
          </button>
        </div>
      </div>
      {children}
    </div>
  );

  const InsightCard = ({ insight }) => {
    const IconComponent = insight.icon;
    return (
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '16px',
        border: '1px solid #e5e7eb',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        transition: 'all 0.2s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateX(4px)';
        e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateX(0)';
        e.target.style.boxShadow = 'none';
      }}>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          background: insight.color + '20',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: insight.color,
          flexShrink: 0
        }}>
          <IconComponent size={16} />
        </div>
        <div>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '4px' }}>
            {insight.title}
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280', lineHeight: '1.4' }}>
            {insight.description}
          </div>
        </div>
      </div>
    );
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
                Procurement Analytics Dashboard
              </h1>
              <p style={{ fontSize: '16px', color: '#6b7280', margin: 0 }}>
                Comprehensive insights into procurement performance and trends
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                style={{
                  padding: '8px 16px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  background: 'white',
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <button
                onClick={handleRefresh}
                disabled={isLoading}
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
                <RefreshCw size={16} style={{ animation: isLoading ? 'spin 1s linear infinite' : 'none' }} />
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '32px'
        }}>
          {metrics.map((metric, index) => (
            <MetricCard key={index} metric={metric} />
          ))}
        </div>

        {/* Charts Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '24px',
          marginBottom: '32px'
        }}>
          {/* Procurement Trends Chart */}
          <ChartCard title="Procurement Trends" icon={TrendingUp}>
            <div style={{ height: '300px', position: 'relative' }}>
              <div style={{
                display: 'flex',
                alignItems: 'end',
                justifyContent: 'space-between',
                height: '200px',
                padding: '20px 0',
                borderBottom: '2px solid #e5e7eb'
              }}>
                {procurementTrends.map((item, index) => (
                  <div key={index} style={{ textAlign: 'center', flex: 1 }}>
                    <div style={{
                      height: `${(item.value / 300) * 160}px`,
                      background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
                      borderRadius: '6px 6px 0 0',
                      margin: '0 4px',
                      position: 'relative',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'scale(1.05)';
                      e.target.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'scale(1)';
                      e.target.style.boxShadow = 'none';
                    }}>
                      <div style={{
                        position: 'absolute',
                        top: '-25px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: '#1f2937',
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        opacity: 0,
                        transition: 'opacity 0.2s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.opacity = 1}
                      onMouseLeave={(e) => e.target.style.opacity = 0}>
                        ₦{item.value}M
                      </div>
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px' }}>
                      {item.month}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: '14px', color: '#6b7280', textAlign: 'center', marginTop: '16px' }}>
                Monthly procurement values (₦ millions)
              </div>
            </div>
          </ChartCard>

          {/* Category Distribution */}
          <ChartCard title="Category Distribution" icon={PieChart}>
            <div style={{ height: '300px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {categoryData.map((category, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: category.color
                    }} />
                    <div style={{ flex: 1, fontSize: '14px', color: '#374151' }}>
                      {category.name}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                      {category.value}%
                    </div>
                  </div>
                ))}
              </div>
              <div style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: `conic-gradient(${categoryData.map((cat, i) => 
                  `${cat.color} ${i * 20}% ${(i + 1) * 20}%`
                ).join(', ')})`,
                margin: '20px auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#6b7280'
                }}>
                  Total
                </div>
              </div>
            </div>
          </ChartCard>
        </div>

        {/* Bottom Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px'
        }}>
          {/* Top Performing Vendors */}
          <ChartCard title="Top Performing Vendors" icon={Award}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {topVendors.map((vendor, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px',
                  background: '#f9fafb',
                  borderRadius: '8px',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#f3f4f6';
                  e.target.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#f9fafb';
                  e.target.style.transform = 'translateX(0)';
                }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                      {vendor.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      {vendor.projects} projects • Rating: {vendor.rating}⭐
                    </div>
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: '700', color: '#10b981' }}>
                    {vendor.value}
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>

          {/* Performance Insights */}
          <ChartCard title="Performance Insights" icon={Activity}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {insights.map((insight, index) => (
                <InsightCard key={index} insight={insight} />
              ))}
            </div>
          </ChartCard>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
} 