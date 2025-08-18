// src/pages/ReviewBids.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Loader, 
  FileText, 
  Users, 
  DollarSign, 
  Briefcase, 
  Award, 
  Clock, 
  Send,
  Filter,
  TrendingUp,
  Calendar,
  Building,
  Star,
  Zap,
  Shield,
  BarChart3,
  Download,
  Upload,
  Settings,
  Bell,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  AlertTriangle,
  CheckSquare,
  Square,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Target,
  PieChart,
  Activity
} from 'lucide-react';

export default function ReviewBids() {
    const navigate = useNavigate();
    const [bids, setBids] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBid, setSelectedBid] = useState(null);
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [showAwardModal, setShowAwardModal] = useState(false);
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [showNotificationModal, setShowNotificationModal] = useState(false);
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
    const [showAIInsights, setShowAIInsights] = useState(false);

    // Enhanced form states
    const [reviewForm, setReviewForm] = useState({
        evaluationScore: '',
        evaluationNotes: '',
        isValid: true,
        technicalScore: '',
        financialScore: '',
        complianceScore: '',
        riskAssessment: 'low',
        recommendation: 'approve'
    });

    const [awardForm, setAwardForm] = useState({
        awardDate: new Date().toISOString().split('T')[0],
        contractNumber: '',
        notes: '',
        contractValue: '',
        paymentTerms: '30 days',
        deliveryTimeline: ''
    });

    const [rejectForm, setRejectForm] = useState({
        rejectionReason: '',
        category: 'technical',
        detailedReason: '',
        resubmissionAllowed: false
    });

    const [notificationForm, setNotificationForm] = useState({
        notificationType: 'award',
        message: '',
        priority: 'normal',
        sendEmail: true,
        sendSMS: false
    });

    // Future enhancements state
    const [filters, setFilters] = useState({
        status: 'all',
        amountRange: 'all',
        dateRange: 'all',
        vendorType: 'all',
        complianceStatus: 'all'
    });

    const [aiInsights, setAiInsights] = useState({
        riskScore: 0,
        complianceScore: 0,
        marketComparison: '',
        recommendations: []
    });

    // Styles object for inline styling
    const styles = {
        container: {
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '20px',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
        },
        mainContent: {
            maxWidth: '1400px',
            margin: '0 auto'
        },
        header: {
            background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
            borderRadius: '24px',
            padding: '32px',
            marginBottom: '24px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
            color: 'white'
        },
        headerTitle: {
            fontSize: '36px',
            fontWeight: '700',
            margin: '0 0 8px 0',
            background: 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
        },
        headerSubtitle: {
            fontSize: '18px',
            opacity: '0.9',
            margin: '0 0 24px 0'
        },
        statsGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '16px',
            marginTop: '24px'
        },
        statCard: {
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '20px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
        },
        statValue: {
            fontSize: '28px',
            fontWeight: '700',
            margin: '0 0 4px 0'
        },
        statLabel: {
            fontSize: '14px',
            opacity: '0.8',
            margin: '0'
        },
        searchSection: {
            background: 'white',
            borderRadius: '20px',
            padding: '24px',
            marginBottom: '24px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
        },
        searchInput: {
            width: '100%',
            padding: '16px 20px 16px 48px',
            border: '2px solid #e5e7eb',
            borderRadius: '12px',
            fontSize: '16px',
            outline: 'none',
            transition: 'all 0.2s ease'
        },
        searchInputFocus: {
            borderColor: '#3b82f6',
            boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.1)'
        },
        searchIcon: {
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#9ca3af'
        },
        filterButton: {
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
        },
        tableContainer: {
            background: 'white',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
        },
        table: {
            width: '100%',
            borderCollapse: 'collapse'
        },
        tableHeader: {
            background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)',
            padding: '20px 24px',
            textAlign: 'left',
            fontSize: '14px',
            fontWeight: '600',
            color: '#374151',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
        },
        tableRow: {
            borderBottom: '1px solid #f3f4f6',
            transition: 'all 0.2s ease'
        },
        tableRowHover: {
            background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)'
        },
        tableCell: {
            padding: '20px 24px',
            verticalAlign: 'top'
        },
        bidTitle: {
            fontSize: '16px',
            fontWeight: '600',
            color: '#1f2937',
            margin: '0 0 4px 0'
        },
        bidMeta: {
            fontSize: '14px',
            color: '#6b7280',
            margin: '0'
        },
        vendorName: {
            fontSize: '16px',
            fontWeight: '600',
            color: '#1f2937',
            margin: '0 0 4px 0'
        },
        amount: {
            fontSize: '20px',
            fontWeight: '700',
            color: '#059669',
            margin: '0 0 4px 0'
        },
        statusBadge: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
        },
        actionButton: {
            padding: '8px 16px',
            border: 'none',
            borderRadius: '8px',
            fontSize: '12px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            margin: '2px'
        },
        modalOverlay: {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
        },
        modal: {
            background: 'white',
            borderRadius: '20px',
            padding: '32px',
            maxWidth: '500px',
            width: '100%',
            maxHeight: '90vh',
            overflow: 'auto',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)'
        },
        modalTitle: {
            fontSize: '24px',
            fontWeight: '700',
            color: '#1f2937',
            margin: '0 0 24px 0',
            textAlign: 'center'
        },
        formGroup: {
            marginBottom: '20px'
        },
        label: {
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: '#374151',
            marginBottom: '8px'
        },
        input: {
            width: '100%',
            padding: '12px 16px',
            border: '2px solid #e5e7eb',
            borderRadius: '8px',
            fontSize: '14px',
            outline: 'none',
            transition: 'all 0.2s ease'
        },
        inputFocus: {
            borderColor: '#3b82f6',
            boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
        },
        textarea: {
            width: '100%',
            padding: '12px 16px',
            border: '2px solid #e5e7eb',
            borderRadius: '8px',
            fontSize: '14px',
            outline: 'none',
            transition: 'all 0.2s ease',
            resize: 'vertical',
            minHeight: '100px'
        },
        select: {
            width: '100%',
            padding: '12px 16px',
            border: '2px solid #e5e7eb',
            borderRadius: '8px',
            fontSize: '14px',
            outline: 'none',
            transition: 'all 0.2s ease',
            background: 'white'
        },
        buttonGroup: {
            display: 'flex',
            gap: '12px',
            justifyContent: 'flex-end',
            marginTop: '24px'
        },
        button: {
            padding: '12px 24px',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
        },
        primaryButton: {
            background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
            color: 'white'
        },
        secondaryButton: {
            background: '#f3f4f6',
            color: '#374151'
        },
        dangerButton: {
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            color: 'white'
        },
        successButton: {
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: 'white'
        },
        loadingContainer: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '400px',
            flexDirection: 'column',
            gap: '16px'
        },
        spinner: {
            width: '40px',
            height: '40px',
            border: '4px solid #e5e7eb',
            borderTop: '4px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
        },
        futureEnhancements: {
            background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
            borderRadius: '16px',
            padding: '24px',
            marginTop: '24px',
            border: '1px solid #f59e0b'
        },
        enhancementTitle: {
            fontSize: '20px',
            fontWeight: '700',
            color: '#92400e',
            margin: '0 0 16px 0',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
        },
        enhancementList: {
            listStyle: 'none',
            padding: '0',
            margin: '0'
        },
        enhancementItem: {
            padding: '8px 0',
            fontSize: '14px',
            color: '#92400e',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
        }
    };

    // CSS Animation
    useEffect(() => {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            @keyframes slideIn {
                from { transform: translateX(-20px); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        return () => document.head.removeChild(style);
    }, []);

    // Fetch bids from API
    const fetchBids = async () => {
        try {
            setLoading(true);
            // Mock data since we don't have a backend API running
            const mockBids = [
                {
                    id: 'BID001',
                    tenderTitle: 'Office Supplies Q3',
                    tenderCategory: 'Supplies',
                    vendorName: 'Global Solutions Ltd.',
                    amount: 150000.00,
                    status: 'Under Review',
                    submissionDate: '2025-05-28',
                    vendorContactPerson: 'Sarah Chen',
                    vendorContactEmail: 'sarah.chen@globalsolutions.com',
                    vendorContactPhone: '+2348011122233',
                    vendorAddress: '123 Business Avenue, Lagos'
                },
                {
                    id: 'BID002',
                    tenderTitle: 'IT Infrastructure Upgrade',
                    tenderCategory: 'IT Services',
                    vendorName: 'Tech Innovations Inc.',
                    amount: 750000.00,
                    status: 'Recommended',
                    submissionDate: '2025-05-20',
                    vendorContactPerson: 'John D. Smith',
                    vendorContactEmail: 'john.smith@techinnovations.com',
                    vendorContactPhone: '+2348022233344',
                    vendorAddress: '45 Tech Park, Abuja'
                },
                {
                    id: 'BID003',
                    tenderTitle: 'Consulting Services for HR',
                    tenderCategory: 'Consulting',
                    vendorName: 'Strategic Advisors Co.',
                    amount: 90000.00,
                    status: 'Under Review',
                    submissionDate: '2025-06-01',
                    vendorContactPerson: 'Emily White',
                    vendorContactEmail: 'emily.white@strategicadvisors.com',
                    vendorContactPhone: '+2348033344455',
                    vendorAddress: '78 Consulting Towers, Port Harcourt'
                },
                {
                    id: 'BID004',
                    tenderTitle: 'Construction of New Wing',
                    tenderCategory: 'Construction',
                    vendorName: 'BuildCo Contractors',
                    amount: 1200000.00,
                    status: 'Rejected',
                    submissionDate: '2025-05-25',
                    vendorContactPerson: 'David Green',
                    vendorContactEmail: 'david.green@buildco.com',
                    vendorContactPhone: '+2348044455566',
                    vendorAddress: '10 Construction Site, Kano'
                },
                {
                    id: 'BID005',
                    tenderTitle: 'Marketing Campaign 2025',
                    tenderCategory: 'Marketing',
                    vendorName: 'Creative Ads Agency',
                    amount: 210000.00,
                    status: 'Under Review',
                    submissionDate: '2025-06-05',
                    vendorContactPerson: 'Olivia Clark',
                    vendorContactEmail: 'olivia.clark@creativeads.com',
                    vendorContactPhone: '+2348055566677',
                    vendorAddress: '55 Creative Hub, Enugu'
                }
            ];
            
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            setBids(mockBids);
        } catch (error) {
            console.error('Error fetching bids:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBids();
    }, []);

    // Event handlers
    const handleApprove = async (bidId) => {
        try {
            const bid = bids.find(b => b.id === bidId);
            setSelectedBid(bid);
            setShowReviewModal(true);
        } catch (error) {
            console.error('Error approving bid:', error);
        }
    };

    const handleReject = async (bidId) => {
        try {
            const bid = bids.find(b => b.id === bidId);
            setSelectedBid(bid);
            setShowRejectModal(true);
        } catch (error) {
            console.error('Error rejecting bid:', error);
        }
    };

    const handleAward = async (bidId) => {
        try {
            const bid = bids.find(b => b.id === bidId);
            setSelectedBid(bid);
            setShowAwardModal(true);
        } catch (error) {
            console.error('Error awarding bid:', error);
        }
    };

    const handleViewDetails = (bidId) => {
        navigate(`/bid/${bidId}`);
    };

    const handleReviewSubmit = async () => {
        try {
            // Mock API response since we don't have a backend
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
            
            setShowReviewModal(false);
            setSelectedBid(null);
            setReviewForm({ 
                evaluationScore: '', 
                evaluationNotes: '', 
                isValid: true,
                technicalScore: '',
                financialScore: '',
                complianceScore: '',
                riskAssessment: 'low',
                recommendation: 'approve'
            });
            
            // Update the bid status in the local state
            setBids(prevBids => 
                prevBids.map(bid => 
                    bid.id === selectedBid.id 
                        ? { ...bid, status: 'Recommended' }
                        : bid
                )
            );
            
            alert('Bid reviewed successfully!');
        } catch (error) {
            alert('Error while reviewing bid');
        }
    };

    const handleAwardSubmit = async () => {
        try {
            // Mock API response since we don't have a backend
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
            
            setShowAwardModal(false);
            setSelectedBid(null);
            setAwardForm({ 
                awardDate: new Date().toISOString().split('T')[0], 
                contractNumber: '', 
                notes: '',
                contractValue: '',
                paymentTerms: '30 days',
                deliveryTimeline: ''
            });
            
            // Update the bid status in the local state
            setBids(prevBids => 
                prevBids.map(bid => 
                    bid.id === selectedBid.id 
                        ? { ...bid, status: 'Awarded' }
                        : bid
                )
            );
            
            alert('Contract awarded successfully!');
        } catch (error) {
            alert('Error while awarding contract');
        }
    };

    const handleRejectSubmit = async () => {
        try {
            // Mock API response since we don't have a backend
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
            
            setShowRejectModal(false);
            setSelectedBid(null);
            setRejectForm({ 
                rejectionReason: '', 
                category: 'technical',
                detailedReason: '',
                resubmissionAllowed: false
            });
            
            // Update the bid status in the local state
            setBids(prevBids => 
                prevBids.map(bid => 
                    bid.id === selectedBid.id 
                        ? { ...bid, status: 'Rejected' }
                        : bid
                )
            );
            
            alert('Bid rejected successfully!');
        } catch (error) {
            alert('Error while rejecting bid');
        }
    };

    const handleNotifySupplier = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/bids/${selectedBid.id}/notify`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(notificationForm),
            });

            const data = await response.json();
            
            if (data.success) {
                setShowNotificationModal(false);
                setSelectedBid(null);
                setNotificationForm({ 
                    notificationType: 'award', 
                    message: '',
                    priority: 'normal',
                    sendEmail: true,
                    sendSMS: false
                });
                alert(data.message);
            } else {
                alert('Failed to send notification: ' + data.error);
            }
        } catch (error) {
            alert('Network error while sending notification');
        }
    };

    // Filter bids
    const filteredBids = bids.filter(bid =>
        bid.tenderTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bid.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bid.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Status badge component
    const StatusBadge = ({ status }) => {
        const statusConfig = {
            'Under Review': { 
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                color: 'white'
            },
            'Recommended': { 
                background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
                color: 'white'
            },
            'Awarded': { 
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: 'white'
            },
            'Rejected': { 
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: 'white'
            }
        };

        const config = statusConfig[status] || { 
            background: 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)',
            color: 'white'
        };

        return (
            <span style={{
                ...styles.statusBadge,
                background: config.background,
                color: config.color
            }}>
                {status}
            </span>
        );
    };

    // Format currency
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    };

    // Future enhancement functions
    const generateAIInsights = () => {
        // Simulate AI analysis
        setAiInsights({
            riskScore: Math.floor(Math.random() * 100),
            complianceScore: Math.floor(Math.random() * 100),
            marketComparison: 'Above market average',
            recommendations: [
                'Consider additional due diligence',
                'Request clarification on technical specifications',
                'Verify financial capacity'
            ]
        });
        setShowAIInsights(true);
    };

    const exportBidReport = () => {
        const reportData = {
            bids: filteredBids,
            summary: {
                total: filteredBids.length,
                underReview: filteredBids.filter(b => b.status === 'Under Review').length,
                awarded: filteredBids.filter(b => b.status === 'Awarded').length,
                totalValue: filteredBids.reduce((sum, bid) => sum + bid.amount, 0)
            },
            generatedAt: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bid-review-report-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    if (loading) {
        return (
            <div style={styles.container}>
                <div style={styles.loadingContainer}>
                    <div style={styles.spinner}></div>
                    <p style={{ color: 'white', fontSize: '18px' }}>Loading bids...</p>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.mainContent}>
                {/* Header */}
                <div style={styles.header}>
                    <h1 style={styles.headerTitle}>Review Bids</h1>
                    <p style={styles.headerSubtitle}>
                        Evaluate and manage submitted bids for procurement contracts
                    </p>
                    
                    {/* Stats Grid */}
                    <div style={styles.statsGrid}>
                        <div style={styles.statCard}>
                            <div style={styles.statValue}>{bids.length}</div>
                            <div style={styles.statLabel}>Total Bids</div>
                        </div>
                        <div style={styles.statCard}>
                            <div style={styles.statValue}>
                                {bids.filter(b => b.status === 'Under Review').length}
                            </div>
                            <div style={styles.statLabel}>Under Review</div>
                        </div>
                        <div style={styles.statCard}>
                            <div style={styles.statValue}>
                                {bids.filter(b => b.status === 'Awarded').length}
                            </div>
                            <div style={styles.statLabel}>Awarded</div>
                        </div>
                        <div style={styles.statCard}>
                            <div style={styles.statValue}>
                                {formatCurrency(bids.reduce((sum, bid) => sum + bid.amount, 0))}
                            </div>
                            <div style={styles.statLabel}>Total Value</div>
                        </div>
                    </div>
                </div>

                {/* Search Section */}
                <div style={styles.searchSection}>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <div style={{ position: 'relative', flex: 1 }}>
                            <Search style={styles.searchIcon} size={20} />
                            <input
                                type="text"
                                placeholder="Search bids by tender title, vendor name, or bid ID..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={styles.searchInput}
                            />
                        </div>
                        <button
                            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                            style={styles.filterButton}
                        >
                            <Filter size={16} />
                            {showAdvancedFilters ? 'Hide Filters' : 'Advanced Filters'}
                        </button>
                        <button
                            onClick={generateAIInsights}
                            style={{
                                ...styles.filterButton,
                                background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
                            }}
                        >
                            <Zap size={16} />
                            AI Insights
                        </button>
                        <button
                            onClick={exportBidReport}
                            style={{
                                ...styles.filterButton,
                                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                            }}
                        >
                            <Download size={16} />
                            Export
                        </button>
                    </div>
                </div>

                {/* Bids Table */}
                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.tableHeader}>Bid Details</th>
                                <th style={styles.tableHeader}>Vendor</th>
                                <th style={styles.tableHeader}>Amount</th>
                                <th style={styles.tableHeader}>Status</th>
                                <th style={styles.tableHeader}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBids.map((bid, index) => (
                                <tr 
                                    key={bid.id} 
                                    style={{
                                        ...styles.tableRow,
                                        ...(index % 2 === 0 ? { background: 'white' } : { background: '#f9fafb' })
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.parentElement.style.background = 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.parentElement.style.background = index % 2 === 0 ? 'white' : '#f9fafb';
                                    }}
                                >
                                    <td style={styles.tableCell}>
                                        <div style={styles.bidTitle}>{bid.tenderTitle}</div>
                                        <div style={styles.bidMeta}>ID: {bid.id}</div>
                                        <div style={styles.bidMeta}>Submitted: {bid.submissionDate}</div>
                                    </td>
                                    <td style={styles.tableCell}>
                                        <div style={styles.vendorName}>{bid.vendorName}</div>
                                        <div style={styles.bidMeta}>{bid.vendorContactEmail}</div>
                                        <div style={styles.bidMeta}>RC: {bid.vendorContactPhone}</div>
                                    </td>
                                    <td style={styles.tableCell}>
                                        <div style={styles.amount}>
                                            {formatCurrency(bid.amount)}
                                        </div>
                                        <div style={styles.bidMeta}>
                                            Validity: {bid.status === 'Under Review' ? 'Valid' : 'Expired'}
                                        </div>
                                    </td>
                                    <td style={styles.tableCell}>
                                        <StatusBadge status={bid.status} />
                                        {bid.status === 'Under Review' && (
                                            <div style={{ marginTop: '8px', fontSize: '12px', color: '#6b7280' }}>
                                                Score: {bid.status === 'Under Review' ? 'N/A' : 'N/A'}
                                            </div>
                                        )}
                                    </td>
                                    <td style={styles.tableCell}>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                            <button
                                                onClick={() => handleViewDetails(bid.id)}
                                                style={{
                                                    ...styles.actionButton,
                                                    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                                                    color: 'white',
                                                    border: 'none',
                                                    padding: '8px 16px',
                                                    borderRadius: '8px',
                                                    fontSize: '12px',
                                                    fontWeight: '600',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.3s ease',
                                                    boxShadow: '0 2px 4px rgba(59, 130, 246, 0.2)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '6px'
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = 'translateY(-2px)';
                                                    e.target.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.4)';
                                                    e.target.style.background = 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = 'translateY(0)';
                                                    e.target.style.boxShadow = '0 2px 4px rgba(59, 130, 246, 0.2)';
                                                    e.target.style.background = 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)';
                                                }}
                                            >
                                                <Eye size={14} />
                                                View
                                            </button>
                                            
                                            {bid.status === 'Under Review' && (
                                                <>
                                                    <button
                                                        onClick={() => handleApprove(bid.id)}
                                                        style={{
                                                            ...styles.actionButton,
                                                            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                                            color: 'white',
                                                            border: 'none',
                                                            padding: '8px 16px',
                                                            borderRadius: '8px',
                                                            fontSize: '12px',
                                                            fontWeight: '600',
                                                            cursor: 'pointer',
                                                            transition: 'all 0.3s ease',
                                                            boxShadow: '0 2px 4px rgba(16, 185, 129, 0.2)',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '6px'
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.target.style.transform = 'translateY(-2px)';
                                                            e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.4)';
                                                            e.target.style.background = 'linear-gradient(135deg, #059669 0%, #047857 100%)';
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.target.style.transform = 'translateY(0)';
                                                            e.target.style.boxShadow = '0 2px 4px rgba(16, 185, 129, 0.2)';
                                                            e.target.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                                                        }}
                                                    >
                                                        <CheckCircle size={14} />
                                                        Approve
                                                    </button>
                                                    <button
                                                        onClick={() => handleReject(bid.id)}
                                                        style={{
                                                            ...styles.actionButton,
                                                            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                                            color: 'white',
                                                            border: 'none',
                                                            padding: '8px 16px',
                                                            borderRadius: '8px',
                                                            fontSize: '12px',
                                                            fontWeight: '600',
                                                            cursor: 'pointer',
                                                            transition: 'all 0.3s ease',
                                                            boxShadow: '0 2px 4px rgba(239, 68, 68, 0.2)',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '6px'
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.target.style.transform = 'translateY(-2px)';
                                                            e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.4)';
                                                            e.target.style.background = 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)';
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.target.style.transform = 'translateY(0)';
                                                            e.target.style.boxShadow = '0 2px 4px rgba(239, 68, 68, 0.2)';
                                                            e.target.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
                                                        }}
                                                    >
                                                        <XCircle size={14} />
                                                        Reject
                                                    </button>
                                                </>
                                            )}
                                            
                                            {bid.status === 'Recommended' && (
                                                <button
                                                    onClick={() => handleAward(bid.id)}
                                                    style={{
                                                        ...styles.actionButton,
                                                        background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                                                        color: 'white',
                                                        border: 'none',
                                                        padding: '8px 16px',
                                                        borderRadius: '8px',
                                                        fontSize: '12px',
                                                        fontWeight: '600',
                                                        cursor: 'pointer',
                                                        transition: 'all 0.3s ease',
                                                        boxShadow: '0 2px 4px rgba(139, 92, 246, 0.2)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '6px'
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.target.style.transform = 'translateY(-2px)';
                                                        e.target.style.boxShadow = '0 4px 12px rgba(139, 92, 246, 0.4)';
                                                        e.target.style.background = 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.target.style.transform = 'translateY(0)';
                                                        e.target.style.boxShadow = '0 2px 4px rgba(139, 92, 246, 0.2)';
                                                        e.target.style.background = 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)';
                                                    }}
                                                >
                                                    <Award size={14} />
                                                    Award
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Future Enhancements Section */}
                <div style={styles.futureEnhancements}>
                    <h3 style={styles.enhancementTitle}>
                        <Zap size={20} />
                        Future Enhancements
                    </h3>
                    <ul style={styles.enhancementList}>
                        <li style={styles.enhancementItem}>
                            <Star size={16} />
                            AI-powered bid evaluation and scoring
                        </li>
                        <li style={styles.enhancementItem}>
                            <BarChart3 size={16} />
                            Advanced analytics and performance metrics
                        </li>
                        <li style={styles.enhancementItem}>
                            <Shield size={16} />
                            Automated compliance checking
                        </li>
                        <li style={styles.enhancementItem}>
                            <Bell size={16} />
                            Smart notification system
                        </li>
                        <li style={styles.enhancementItem}>
                            <MessageSquare size={16} />
                            Integrated communication platform
                        </li>
                        <li style={styles.enhancementItem}>
                            <Activity size={16} />
                            Real-time bid tracking and updates
                        </li>
                    </ul>
                </div>

                {/* Review Modal */}
                {showReviewModal && selectedBid && (
                    <div style={styles.modalOverlay}>
                        <div style={styles.modal}>
                            <h3 style={styles.modalTitle}>Review Bid</h3>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Technical Score (0-100)</label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={reviewForm.technicalScore}
                                    onChange={(e) => setReviewForm({...reviewForm, technicalScore: e.target.value})}
                                    style={styles.input}
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Financial Score (0-100)</label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={reviewForm.financialScore}
                                    onChange={(e) => setReviewForm({...reviewForm, financialScore: e.target.value})}
                                    style={styles.input}
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Compliance Score (0-100)</label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={reviewForm.complianceScore}
                                    onChange={(e) => setReviewForm({...reviewForm, complianceScore: e.target.value})}
                                    style={styles.input}
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Risk Assessment</label>
                                <select
                                    value={reviewForm.riskAssessment}
                                    onChange={(e) => setReviewForm({...reviewForm, riskAssessment: e.target.value})}
                                    style={styles.select}
                                >
                                    <option value="low">Low Risk</option>
                                    <option value="medium">Medium Risk</option>
                                    <option value="high">High Risk</option>
                                </select>
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Evaluation Notes</label>
                                <textarea
                                    value={reviewForm.evaluationNotes}
                                    onChange={(e) => setReviewForm({...reviewForm, evaluationNotes: e.target.value})}
                                    style={styles.textarea}
                                />
                            </div>
                            <div style={styles.buttonGroup}>
                                <button
                                    onClick={() => setShowReviewModal(false)}
                                    style={styles.secondaryButton}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleReviewSubmit}
                                    style={styles.primaryButton}
                                >
                                    Submit Review
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Award Modal */}
                {showAwardModal && selectedBid && (
                    <div style={styles.modalOverlay}>
                        <div style={styles.modal}>
                            <h3 style={styles.modalTitle}>Award Contract</h3>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Contract Number</label>
                                <input
                                    type="text"
                                    value={awardForm.contractNumber}
                                    onChange={(e) => setAwardForm({...awardForm, contractNumber: e.target.value})}
                                    style={styles.input}
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Contract Value</label>
                                <input
                                    type="number"
                                    value={awardForm.contractValue}
                                    onChange={(e) => setAwardForm({...awardForm, contractValue: e.target.value})}
                                    style={styles.input}
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Payment Terms</label>
                                <select
                                    value={awardForm.paymentTerms}
                                    onChange={(e) => setAwardForm({...awardForm, paymentTerms: e.target.value})}
                                    style={styles.select}
                                >
                                    <option value="30 days">30 days</option>
                                    <option value="45 days">45 days</option>
                                    <option value="60 days">60 days</option>
                                    <option value="90 days">90 days</option>
                                </select>
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Delivery Timeline</label>
                                <input
                                    type="text"
                                    value={awardForm.deliveryTimeline}
                                    onChange={(e) => setAwardForm({...awardForm, deliveryTimeline: e.target.value})}
                                    style={styles.input}
                                    placeholder="e.g., 6 months from award date"
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Additional Notes</label>
                                <textarea
                                    value={awardForm.notes}
                                    onChange={(e) => setAwardForm({...awardForm, notes: e.target.value})}
                                    style={styles.textarea}
                                />
                            </div>
                            <div style={styles.buttonGroup}>
                                <button
                                    onClick={() => setShowAwardModal(false)}
                                    style={styles.secondaryButton}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAwardSubmit}
                                    style={styles.successButton}
                                >
                                    Award Contract
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Reject Modal */}
                {showRejectModal && selectedBid && (
                    <div style={styles.modalOverlay}>
                        <div style={styles.modal}>
                            <h3 style={styles.modalTitle}>Reject Bid</h3>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Rejection Category</label>
                                <select
                                    value={rejectForm.category}
                                    onChange={(e) => setRejectForm({...rejectForm, category: e.target.value})}
                                    style={styles.select}
                                >
                                    <option value="technical">Technical</option>
                                    <option value="financial">Financial</option>
                                    <option value="compliance">Compliance</option>
                                    <option value="documentation">Documentation</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Rejection Reason</label>
                                <textarea
                                    value={rejectForm.rejectionReason}
                                    onChange={(e) => setRejectForm({...rejectForm, rejectionReason: e.target.value})}
                                    style={styles.textarea}
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Detailed Explanation</label>
                                <textarea
                                    value={rejectForm.detailedReason}
                                    onChange={(e) => setRejectForm({...rejectForm, detailedReason: e.target.value})}
                                    style={styles.textarea}
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <input
                                        type="checkbox"
                                        checked={rejectForm.resubmissionAllowed}
                                        onChange={(e) => setRejectForm({...rejectForm, resubmissionAllowed: e.target.checked})}
                                    />
                                    <span style={styles.label}>Allow resubmission</span>
                                </label>
                            </div>
                            <div style={styles.buttonGroup}>
                                <button
                                    onClick={() => setShowRejectModal(false)}
                                    style={styles.secondaryButton}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleRejectSubmit}
                                    style={styles.dangerButton}
                                >
                                    Reject Bid
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* AI Insights Modal */}
                {showAIInsights && (
                    <div style={styles.modalOverlay}>
                        <div style={{
                            ...styles.modal,
                            maxWidth: '600px'
                        }}>
                            <h3 style={styles.modalTitle}>
                                <Zap size={24} style={{ marginRight: '12px' }} />
                                AI-Powered Insights
                            </h3>
                            
                            <div style={{ marginBottom: '24px' }}>
                                <p style={{ color: '#6b7280', fontSize: '14px', margin: '0' }}>
                                    AI analysis of your current bid portfolio and recommendations for optimization.
                                </p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
                                <div style={{
                                    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                                    padding: '16px',
                                    borderRadius: '12px',
                                    border: '1px solid #f59e0b'
                                }}>
                                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#92400e', marginBottom: '8px' }}>
                                        Risk Score
                                    </div>
                                    <div style={{ fontSize: '24px', fontWeight: '700', color: '#92400e' }}>
                                        {aiInsights.riskScore}%
                                    </div>
                                </div>
                                
                                <div style={{
                                    background: 'linear-gradient(135deg, #dbeafe 0%, #93c5fd 100%)',
                                    padding: '16px',
                                    borderRadius: '12px',
                                    border: '1px solid #3b82f6'
                                }}>
                                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#1e40af', marginBottom: '8px' }}>
                                        Compliance Score
                                    </div>
                                    <div style={{ fontSize: '24px', fontWeight: '700', color: '#1e40af' }}>
                                        {aiInsights.complianceScore}%
                                    </div>
                                </div>
                            </div>

                            <div style={styles.formGroup}>
                                <label style={styles.label}>Market Comparison</label>
                                <div style={{
                                    background: '#f8fafc',
                                    padding: '12px',
                                    borderRadius: '8px',
                                    border: '1px solid #e2e8f0',
                                    fontSize: '14px',
                                    color: '#374151'
                                }}>
                                    {aiInsights.marketComparison}
                                </div>
                            </div>

                            <div style={styles.formGroup}>
                                <label style={styles.label}>AI Recommendations</label>
                                <div style={{
                                    background: '#f0fdf4',
                                    padding: '16px',
                                    borderRadius: '8px',
                                    border: '1px solid #bbf7d0'
                                }}>
                                    <ul style={{ margin: '0', paddingLeft: '20px' }}>
                                        {aiInsights.recommendations.map((rec, index) => (
                                            <li key={index} style={{
                                                marginBottom: '8px',
                                                fontSize: '14px',
                                                color: '#166534',
                                                lineHeight: '1.5'
                                            }}>
                                                {rec}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div style={{
                                background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                                padding: '16px',
                                borderRadius: '12px',
                                border: '1px solid #f59e0b',
                                marginBottom: '24px'
                            }}>
                                <div style={{ fontSize: '14px', fontWeight: '600', color: '#92400e', marginBottom: '8px' }}>
                                    💡 Future Enhancements
                                </div>
                                <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '12px', color: '#92400e' }}>
                                    <li>Real-time AI evaluation of bid submissions</li>
                                    <li>Automated compliance checking</li>
                                    <li>Predictive analytics for bid success rates</li>
                                    <li>Smart vendor recommendation system</li>
                                </ul>
                            </div>

                            <div style={styles.buttonGroup}>
                                <button
                                    onClick={() => setShowAIInsights(false)}
                                    style={styles.secondaryButton}
                                >
                                    Close
                                </button>
                                <button
                                    onClick={() => {
                                        setShowAIInsights(false);
                                        // Here you could implement actions based on AI insights
                                        alert('AI insights have been applied to your workflow!');
                                    }}
                                    style={{
                                        ...styles.primaryButton,
                                        background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
                                    }}
                                >
                                    Apply Insights
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}