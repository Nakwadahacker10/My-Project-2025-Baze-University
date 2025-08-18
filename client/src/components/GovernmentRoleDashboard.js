import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import {
  FileText, 
  Clock, 
  Users, 
  Building2, 
  DollarSign, 
  TrendingUp,
  Plus,
  Eye,
  CheckCircle,
  AlertTriangle,
  Calendar,
  Award,
  UserCheck,
  Settings,
  BarChart3,
  Filter,
  Search,
  Bell,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  Star,
  Shield,
  Zap,
  MapPin,
  Gavel,
  Scale,
  BookOpen,
  FileCheck,
  ClipboardList,
  Target,
  PieChart,
  Activity
} from 'lucide-react';

const GovernmentRoleDashboard = ({ user: propUser }) => {
  const { user: contextUser } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('30d');

  // Use prop user if provided, otherwise use context user
  const user = propUser || contextUser;

  // Role-specific data and permissions
  const getRoleData = () => {
    const role = user?.role || 'procurement_officer';
    
    const roleConfigs = {
      procurement_officer: {
        title: 'Procurement Officer Dashboard',
        description: 'Manage procurement processes and tender creation',
        permissions: ['create_tender', 'manage_procurements', 'review_bids', 'manage_vendors'],
        stats: {
          activeTenders: 15,
          pendingBids: 42,
          approvedVendors: 67,
          completedProjects: 23,
          totalBudget: '₦1.8B',
          savings: '₦120M'
        },
        quickActions: [
          { title: 'Create Tender', icon: Plus, color: '#10b981', action: 'create_tender' },
          { title: 'Review Bids', icon: BarChart3, color: '#3b82f6', action: 'review_bids' },
          { title: 'Vendor Management', icon: Users, color: '#8b5cf6', action: 'vendor_management' },
          { title: 'Procurement Reports', icon: FileText, color: '#f59e0b', action: 'reports' }
        ]
      },
      
      head_of_department: {
        title: 'Head of Department Dashboard',
        description: 'Oversee department procurement activities and approvals',
        permissions: ['approve_procurements', 'review_reports', 'manage_department'],
        stats: {
          pendingApprovals: 8,
          departmentTenders: 12,
          departmentBudget: '₦450M',
          completionRate: 85,
          totalBids: 28,
          averageScore: 78
        },
        quickActions: [
          { title: 'Pending Approvals', icon: AlertTriangle, color: '#ef4444', action: 'pending_approvals' },
          { title: 'Department Reports', icon: BarChart3, color: '#3b82f6', action: 'department_reports' },
          { title: 'Budget Overview', icon: DollarSign, color: '#10b981', action: 'budget_overview' },
          { title: 'Performance Metrics', icon: TrendingUp, color: '#f59e0b', action: 'performance_metrics' }
        ]
      },
      
      director: {
        title: 'Director Dashboard',
        description: 'Strategic oversight and policy implementation',
        permissions: ['strategic_oversight', 'policy_approval', 'budget_approval'],
        stats: {
          strategicProjects: 5,
          policyCompliance: 92,
          budgetUtilization: 78,
          riskLevel: 'Low',
          efficiencyScore: 85,
          stakeholderSatisfaction: 88
        },
        quickActions: [
          { title: 'Strategic Projects', icon: Target, color: '#3b82f6', action: 'strategic_projects' },
          { title: 'Policy Compliance', icon: Shield, color: '#10b981', action: 'policy_compliance' },
          { title: 'Budget Analysis', icon: PieChart, color: '#f59e0b', action: 'budget_analysis' },
          { title: 'Risk Assessment', icon: AlertTriangle, color: '#ef4444', action: 'risk_assessment' }
        ]
      },
      
      permanent_secretary: {
        title: 'Permanent Secretary Dashboard',
        description: 'Executive oversight and ministerial coordination',
        permissions: ['executive_oversight', 'ministerial_coordination', 'final_approval'],
        stats: {
          ministerialProjects: 8,
          coordinationMeetings: 12,
          policyImplementation: 95,
          budgetEfficiency: 82,
          stakeholderEngagement: 90,
          complianceRate: 88
        },
        quickActions: [
          { title: 'Ministerial Projects', icon: Building2, color: '#3b82f6', action: 'ministerial_projects' },
          { title: 'Policy Implementation', icon: FileCheck, color: '#10b981', action: 'policy_implementation' },
          { title: 'Stakeholder Engagement', icon: Users, color: '#8b5cf6', action: 'stakeholder_engagement' },
          { title: 'Executive Reports', icon: BarChart3, color: '#f59e0b', action: 'executive_reports' }
        ]
      },
      
      commissioner: {
        title: 'Commissioner Dashboard',
        description: 'Policy direction and ministerial leadership',
        permissions: ['policy_direction', 'ministerial_leadership', 'strategic_decision'],
        stats: {
          policyInitiatives: 6,
          ministerialPerformance: 89,
          publicSatisfaction: 85,
          innovationIndex: 78,
          efficiencyMetrics: 92,
          complianceScore: 95
        },
        quickActions: [
          { title: 'Policy Initiatives', icon: BookOpen, color: '#3b82f6', action: 'policy_initiatives' },
          { title: 'Ministerial Performance', icon: Activity, color: '#10b981', action: 'ministerial_performance' },
          { title: 'Public Engagement', icon: Users, color: '#8b5cf6', action: 'public_engagement' },
          { title: 'Strategic Decisions', icon: Gavel, color: '#f59e0b', action: 'strategic_decisions' }
        ]
      },
      
      governor: {
        title: 'Governor Dashboard',
        description: 'State-wide oversight and executive leadership',
        permissions: ['state_oversight', 'executive_leadership', 'final_authority'],
        stats: {
          stateProjects: 15,
          economicGrowth: 4.2,
          publicTrust: 87,
          infrastructureDevelopment: 78,
          jobCreation: 1250,
          investmentInflow: '₦2.5B'
        },
        quickActions: [
          { title: 'State Projects', icon: Building2, color: '#3b82f6', action: 'state_projects' },
          { title: 'Economic Indicators', icon: TrendingUp, color: '#10b981', action: 'economic_indicators' },
          { title: 'Public Trust Metrics', icon: Users, color: '#8b5cf6', action: 'public_trust' },
          { title: 'Executive Decisions', icon: Gavel, color: '#f59e0b', action: 'executive_decisions' }
        ]
      },
      
      evaluator: {
        title: 'Bid Evaluator Dashboard',
        description: 'Technical and financial bid evaluation',
        permissions: ['evaluate_bids', 'technical_assessment', 'financial_analysis'],
        stats: {
          pendingEvaluations: 12,
          completedEvaluations: 45,
          averageEvaluationTime: '3.2 days',
          evaluationAccuracy: 94,
          technicalAssessments: 28,
          financialAnalyses: 32
        },
        quickActions: [
          { title: 'Pending Evaluations', icon: ClipboardList, color: '#ef4444', action: 'pending_evaluations' },
          { title: 'Technical Assessment', icon: BarChart3, color: '#3b82f6', action: 'technical_assessment' },
          { title: 'Financial Analysis', icon: DollarSign, color: '#10b981', action: 'financial_analysis' },
          { title: 'Evaluation Reports', icon: FileText, color: '#f59e0b', action: 'evaluation_reports' }
        ]
      },
      
      auditor: {
        title: 'Auditor Dashboard',
        description: 'Compliance monitoring and audit oversight',
        permissions: ['audit_procurements', 'compliance_monitoring', 'risk_assessment'],
        stats: {
          pendingAudits: 8,
          completedAudits: 23,
          complianceRate: 89,
          riskFindings: 12,
          auditEfficiency: 92,
          recommendations: 18
        },
        quickActions: [
          { title: 'Pending Audits', icon: AlertTriangle, color: '#ef4444', action: 'pending_audits' },
          { title: 'Compliance Monitoring', icon: Shield, color: '#10b981', action: 'compliance_monitoring' },
          { title: 'Risk Assessment', icon: AlertTriangle, color: '#f59e0b', action: 'risk_assessment' },
          { title: 'Audit Reports', icon: FileText, color: '#3b82f6', action: 'audit_reports' }
        ]
      },
      
      legal_officer: {
        title: 'Legal Officer Dashboard',
        description: 'Legal review and contract compliance',
        permissions: ['legal_review', 'contract_compliance', 'regulatory_oversight'],
        stats: {
          pendingReviews: 6,
          completedReviews: 34,
          complianceRate: 96,
          legalRisks: 3,
          contractValue: '₦1.2B',
          regulatoryUpdates: 8
        },
        quickActions: [
          { title: 'Pending Reviews', icon: FileText, color: '#ef4444', action: 'pending_reviews' },
          { title: 'Contract Compliance', icon: Scale, color: '#10b981', action: 'contract_compliance' },
          { title: 'Legal Risk Assessment', icon: AlertTriangle, color: '#f59e0b', action: 'legal_risk' },
          { title: 'Regulatory Updates', icon: BookOpen, color: '#3b82f6', action: 'regulatory_updates' }
        ]
      }
    };

    return roleConfigs[role] || roleConfigs.procurement_officer;
  };

  const roleData = getRoleData();

  // Add debugging
  console.log('GovernmentRoleDashboard - Current user:', user);
  console.log('GovernmentRoleDashboard - Current role:', user?.role);
  console.log('GovernmentRoleDashboard - Role data:', roleData);

  const handleAction = (action) => {
    switch (action) {
      case 'create_tender':
        navigate('/create-tender');
        break;
      case 'review_bids':
        navigate('/review-bids');
        break;
      case 'vendor_management':
        navigate('/vendor-management');
        break;
      case 'reports':
        navigate('/reports');
        break;
      case 'pending_approvals':
        navigate('/pending-approvals');
        break;
      case 'department_reports':
        navigate('/department-reports');
        break;
      case 'budget_overview':
        navigate('/budget-overview');
        break;
      case 'performance_metrics':
        navigate('/performance-metrics');
        break;
      case 'strategic_projects':
        navigate('/strategic-projects');
        break;
      case 'policy_compliance':
        navigate('/policy-compliance');
        break;
      case 'budget_analysis':
        navigate('/budget-analysis');
        break;
      case 'risk_assessment':
        navigate('/risk-assessment');
        break;
      case 'ministerial_projects':
        navigate('/ministerial-projects');
        break;
      case 'policy_implementation':
        navigate('/policy-implementation');
        break;
      case 'stakeholder_engagement':
        navigate('/stakeholder-engagement');
        break;
      case 'executive_reports':
        navigate('/executive-reports');
        break;
      case 'policy_initiatives':
        navigate('/policy-initiatives');
        break;
      case 'ministerial_performance':
        navigate('/ministerial-performance');
        break;
      case 'public_engagement':
        navigate('/public-engagement');
        break;
      case 'strategic_decisions':
        navigate('/strategic-decisions');
        break;
      case 'state_projects':
        navigate('/state-projects');
        break;
      case 'economic_indicators':
        navigate('/economic-indicators');
        break;
      case 'public_trust':
        navigate('/public-trust');
        break;
      case 'executive_decisions':
        navigate('/executive-decisions');
        break;
      case 'pending_evaluations':
        navigate('/pending-evaluations');
        break;
      case 'technical_assessment':
        navigate('/technical-assessment');
        break;
      case 'financial_analysis':
        navigate('/financial-analysis');
        break;
      case 'evaluation_reports':
        navigate('/evaluation-reports');
        break;
      case 'pending_audits':
        navigate('/pending-audits');
        break;
      case 'compliance_monitoring':
        navigate('/compliance-monitoring');
        break;
      case 'audit_reports':
        navigate('/audit-reports');
        break;
      case 'pending_reviews':
        navigate('/pending-reviews');
        break;
      case 'contract_compliance':
        navigate('/contract-compliance');
        break;
      case 'legal_risk':
        navigate('/legal-risk');
        break;
      case 'regulatory_updates':
        navigate('/regulatory-updates');
        break;
      default:
        console.log('Action not implemented:', action);
    }
  };

  const StatCard = ({ title, value, icon: Icon, color, change, subtitle }) => (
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
          background: color + '20',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: color
        }}>
          <Icon size={24} />
        </div>
        {change && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '4px 8px',
            borderRadius: '6px',
            background: change > 0 ? '#d1fae5' : '#fee2e2',
            color: change > 0 ? '#065f46' : '#991b1b',
            fontSize: '12px',
            fontWeight: '600'
          }}>
            {change > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {Math.abs(change)}%
          </div>
        )}
      </div>
      <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
        {value}
      </div>
      <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500', marginBottom: subtitle ? '4px' : '0' }}>
        {title}
      </div>
      {subtitle && (
        <div style={{ fontSize: '12px', color: '#9ca3af' }}>
          {subtitle}
        </div>
      )}
    </div>
  );

  const QuickActionCard = ({ title, icon: Icon, color, action }) => (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '24px',
      border: '1px solid #e5e7eb',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textAlign: 'center'
    }}
    onMouseEnter={(e) => {
      e.target.style.transform = 'translateY(-4px)';
      e.target.style.boxShadow = '0 10px 25px -3px rgba(0, 0, 0, 0.1)';
      e.target.style.borderColor = color;
    }}
    onMouseLeave={(e) => {
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = 'none';
      e.target.style.borderColor = '#e5e7eb';
    }}
    onClick={() => handleAction(action)}>
      <div style={{
        width: '64px',
        height: '64px',
        borderRadius: '16px',
        background: color + '20',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: color,
        margin: '0 auto 16px auto'
      }}>
        <Icon size={32} />
      </div>
      <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
        {title}
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '24px',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Role Indicator */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '16px',
          padding: '16px',
          marginBottom: '16px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '20px',
            background: '#3b82f620',
            color: '#3b82f6',
            fontSize: '14px',
            fontWeight: '600'
          }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#3b82f6'
            }} />
            Currently Viewing: {roleData.title}
          </div>
        </div>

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
                {roleData.title}
              </h1>
              <p style={{ fontSize: '16px', color: '#6b7280', margin: 0 }}>
                {roleData.description} • Welcome, {user?.firstName} {user?.lastName}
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
                onClick={() => setIsLoading(!isLoading)}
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

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '32px'
        }}>
          {Object.entries(roleData.stats).map(([key, value], index) => {
            const icons = [FileText, Clock, Users, Building2, DollarSign, TrendingUp];
            const colors = ['#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#ef4444', '#06b6d4'];
            const Icon = icons[index % icons.length];
            const color = colors[index % colors.length];
            
            return (
              <StatCard
                key={key}
                title={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                value={value}
                icon={Icon}
                color={color}
              />
            );
          })}
        </div>

        {/* Quick Actions */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '32px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: '600',
            color: '#1f2937',
            margin: '0 0 24px 0'
          }}>
            Quick Actions
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px'
          }}>
            {roleData.quickActions.map((action, index) => (
              <QuickActionCard
                key={index}
                title={action.title}
                icon={action.icon}
                color={action.color}
                action={action.action}
              />
            ))}
          </div>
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
};

export default GovernmentRoleDashboard; 