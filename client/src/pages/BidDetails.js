// src/pages/BidDetails.js
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    FileText,
    Briefcase,
    Users,
    DollarSign,
    Calendar,
    Info,
    CheckCircle,
    XCircle,
    Download,
    Mail,
    Phone,
    Building,
    MapPin,
    Tag,
    Clock,
    User,
    ClipboardCheck,
    Loader // <--- Add Loader here
} from 'lucide-react';

export default function BidDetails() {
    const { id } = useParams(); // Get id from URL (changed from bidId to id)
    const navigate = useNavigate();

    // --- Sample Bid Data (should ideally come from an API based on bidId) ---
    // For demonstration, we'll find the bid from a larger mock dataset.
    // In a real app, you'd make an API call like: fetch(`/api/bids/${bidId}`).
    const allBids = [
        {
            id: 'BID001',
            tenderId: 'TEN001',
            tenderTitle: 'Office Supplies Q3',
            tenderCategory: 'Supplies',
            vendorId: 'VEN001',
            vendorName: 'Global Solutions Ltd.',
            vendorContactPerson: 'Sarah Chen',
            vendorContactEmail: 'sarah.chen@globalsolutions.com',
            vendorContactPhone: '+2348011122233',
            vendorAddress: '123 Business Avenue, Lagos',
            amount: 150000.00,
            status: 'Pending',
            submissionDate: '2025-05-28',
            bidDocuments: [
                { name: 'Proposal_BID001.pdf', url: '/docs/proposal_bid001.pdf' },
                { name: 'Financials_BID001.xlsx', url: '/docs/financials_bid001.xlsx' },
            ],
            notes: 'Vendor has strong track record in past projects. Competitive pricing.',
            requiredDocsSubmitted: [
                "Tax Clearance Certificate",
                "CAC Registration",
                "Audited Financial Statement",
            ]
        },
        {
            id: 'BID002',
            tenderId: 'TEN002',
            tenderTitle: 'IT Infrastructure Upgrade',
            tenderCategory: 'IT Services',
            vendorId: 'VEN002',
            vendorName: 'Tech Innovations Inc.',
            vendorContactPerson: 'John D. Smith',
            vendorContactEmail: 'john.smith@techinnovations.com',
            vendorContactPhone: '+2348022233344',
            vendorAddress: '45 Tech Park, Abuja',
            amount: 750000.00,
            status: 'Approved',
            submissionDate: '2025-05-20',
            bidDocuments: [
                { name: 'Technical_Spec_BID002.pdf', url: '/docs/tech_spec_bid002.pdf' },
                { name: 'Project_Plan_BID002.pdf', url: '/docs/project_plan_bid002.pdf' },
                { name: 'Quote_BID002.pdf', url: '/docs/quote_bid002.pdf' },
            ],
            notes: 'Excellent technical proposal. Approved with minor budget adjustments.',
            requiredDocsSubmitted: [
                "Tax Clearance Certificate",
                "CAC Registration",
                "Audited Financial Statement",
                "Technical Qualification",
            ]
        },
        {
            id: 'BID003',
            tenderId: 'TEN003',
            tenderTitle: 'Consulting Services for HR',
            tenderCategory: 'Consulting',
            vendorId: 'VEN003',
            vendorName: 'Strategic Advisors Co.',
            vendorContactPerson: 'Emily White',
            vendorContactEmail: 'emily.white@strategicadvisors.com',
            vendorContactPhone: '+2348033344455',
            vendorAddress: '78 Consulting Towers, Port Harcourt',
            amount: 90000.00,
            status: 'Pending',
            submissionDate: '2025-06-01',
            bidDocuments: [
                { name: 'Service_Offering_BID003.pdf', url: '/docs/service_offering_bid003.pdf' },
                { name: 'Team_Resumes_BID003.zip', url: '/docs/team_resumes_bid003.zip' },
            ],
            notes: 'Proposal looks solid. Need to evaluate their team experience more closely.',
            requiredDocsSubmitted: [
                "Tax Clearance Certificate",
                "CAC Registration",
                "Bank Reference Letter",
            ]
        },
        {
            id: 'BID004',
            tenderId: 'TEN004',
            tenderTitle: 'Construction of New Wing',
            tenderCategory: 'Construction',
            vendorId: 'VEN004',
            vendorName: 'BuildCo Contractors',
            vendorContactPerson: 'David Green',
            vendorContactEmail: 'david.green@buildco.com',
            vendorContactPhone: '+2348044455566',
            vendorAddress: '10 Construction Site, Kano',
            amount: 1200000.00,
            status: 'Rejected',
            submissionDate: '2025-05-25',
            bidDocuments: [
                { name: 'Construction_Plan_BID004.pdf', url: '/docs/construction_plan_bid004.pdf' },
                { name: 'Budget_Breakdown_BID004.xlsx', url: '/docs/budget_breakdown_bid004.xlsx' },
            ],
            notes: 'Bid was significantly over budget and did not meet specific material requirements.',
            requiredDocsSubmitted: [
                "Tax Clearance Certificate",
                "CAC Registration",
                "Audited Financial Statement",
                "Technical Qualification",
            ]
        },
        {
            id: 'BID005',
            tenderId: 'TEN005',
            tenderTitle: 'Marketing Campaign 2025',
            tenderCategory: 'Marketing',
            vendorId: 'VEN005',
            vendorName: 'Creative Ads Agency',
            vendorContactPerson: 'Olivia Clark',
            vendorContactEmail: 'olivia.clark@creativeads.com',
            vendorContactPhone: '+2348055566677',
            vendorAddress: '55 Creative Hub, Enugu',
            amount: 210000.00,
            status: 'Pending',
            submissionDate: '2025-06-05',
            bidDocuments: [
                { name: 'Campaign_Strategy_BID005.pdf', url: '/docs/campaign_strategy_bid005.pdf' },
                { name: 'Media_Plan_BID005.pdf', url: '/docs/media_plan_bid005.pdf' },
            ],
            notes: 'Innovative ideas. Presentation was very engaging. Awaiting final internal review.',
            requiredDocsSubmitted: [
                "Tax Clearance Certificate",
                "CAC Registration",
            ]
        },
    ];

    const bid = allBids.find(b => b.id === id);

    if (!bid) {
        return (
            <div style={styles.notFoundContainer}>
                <h2 style={styles.notFoundHeader}>Bid Not Found</h2>
                <p style={styles.notFoundText}>
                    The bid with ID "<span style={{ fontWeight: 'bold' }}>{id}</span>" does not exist or has been removed.
                </p>
                <button
                    onClick={() => navigate('/review-bids')}
                    style={styles.backButton}
                    onMouseOver={(e) => Object.assign(e.currentTarget.style, styles.backButtonHover)}
                    onMouseOut={(e) => Object.assign(e.currentTarget.style, styles.backButton)}
                >
                    <ArrowLeft size={18} style={{ marginRight: '8px' }} />
                    Back to Bid List
                </button>
            </div>
        );
    }

    // --- Styling for BidDetails Component ---
    const styles = {
        container: {
            maxWidth: 1000,
            margin: '40px auto',
            padding: '35px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
            fontFamily: "'Inter', sans-serif",
            color: '#334155',
            position: 'relative',
        },
        backButton: {
            backgroundColor: '#64748b',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '0.95rem',
            fontWeight: '600',
            display: 'inline-flex',
            alignItems: 'center',
            marginBottom: '2rem',
            transition: 'background-color 0.2s ease, transform 0.1s ease',
        },
        backButtonHover: {
            backgroundColor: '#475569',
            transform: 'translateY(-1px)',
        },
        header: {
            fontWeight: 700,
            fontSize: '2.5rem', // Larger for main heading
            marginBottom: '0.5rem',
            color: '#1e3a8a',
            textAlign: 'center',
            letterSpacing: '-0.03em',
        },
        subHeader: {
            fontSize: '1.1rem',
            color: '#475569',
            textAlign: 'center',
            marginBottom: '2rem',
            fontWeight: 500,
        },
        sectionTitle: {
            fontSize: '1.6rem',
            fontWeight: 600,
            color: '#1e3a8a',
            marginTop: '2.5rem',
            marginBottom: '1rem',
            paddingBottom: '0.5rem',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
        },
        detailGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', // Responsive grid
            gap: '1.5rem 2rem',
            marginBottom: '2rem',
        },
        detailItem: {
            backgroundColor: '#f8fafc',
            padding: '18px 20px',
            borderRadius: '10px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
        },
        detailLabel: {
            fontWeight: 600,
            color: '#475569',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
        },
        detailValue: {
            fontSize: '1.05rem',
            color: '#1a202c',
            wordBreak: 'break-word', // Handles long words/URLs
        },
        statusBadge: {
            padding: '0.4rem 1rem',
            borderRadius: '9999px',
            fontWeight: '700',
            fontSize: '0.85rem',
            textTransform: 'capitalize',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            justifyContent: 'center',
            width: 'fit-content', // Only take up necessary width
            minWidth: '100px',
        },
        statusPending: {
            backgroundColor: '#fffbeb',
            color: '#d97706',
        },
        statusApproved: {
            backgroundColor: '#ecfdf5',
            color: '#059669',
        },
        statusRejected: {
            backgroundColor: '#fef2f2',
            color: '#dc2626',
        },
        documentsList: {
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1rem',
        },
        documentItem: {
            backgroundColor: '#f0f4f8',
            padding: '12px 15px',
            borderRadius: '8px',
            border: '1px solid #dcdfe4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        },
        documentLink: {
            color: '#3b82f6',
            textDecoration: 'none',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            wordBreak: 'break-all',
        },
        notesSection: {
            backgroundColor: '#f8fafc',
            padding: '20px',
            borderRadius: '10px',
            border: '1px solid #e2e8f0',
            marginTop: '2rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
        },
        notesText: {
            lineHeight: '1.7',
            color: '#475569',
            fontSize: '1rem',
            marginTop: '0.5rem',
        },
        actionButtonsContainer: {
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginTop: '3rem',
            paddingTop: '2rem',
            borderTop: '1px solid #e2e8f0',
        },
        actionButton: {
            padding: '12px 25px',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease, transform 0.1s ease',
            border: 'none',
            fontSize: '1rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
        },
        approveBtn: {
            backgroundColor: '#10b981',
            color: 'white',
        },
        approveBtnHover: {
            backgroundColor: '#059669',
            transform: 'translateY(-1px)',
        },
        rejectBtn: {
            backgroundColor: '#ef4444',
            color: 'white',
        },
        rejectBtnHover: {
            backgroundColor: '#dc2626',
            transform: 'translateY(-1px)',
        },
        notFoundContainer: {
            maxWidth: 600,
            margin: '60px auto',
            padding: '40px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
            fontFamily: "'Inter', sans-serif",
            color: '#334155',
            textAlign: 'center',
        },
        notFoundHeader: {
            fontSize: '2.5rem',
            color: '#ef4444',
            marginBottom: '1rem',
        },
        notFoundText: {
            fontSize: '1.1rem',
            color: '#475569',
            marginBottom: '2rem',
        },
        requiredDocsList: {
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '0.75rem',
        },
        requiredDocItem: {
            backgroundColor: '#e6f4f1', // Light green background
            color: '#047857', // Darker green text
            padding: '10px 15px',
            borderRadius: '6px',
            fontSize: '0.9rem',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
        }
    };

    const handleApproveRejectClick = (action) => {
        // In a real application, you would send this action to your backend API
        console.log(`${action}ing bid: ${bid.id}`);
        alert(`Bid ${bid.id} has been ${action}ed! (Action simulated)`);
        // After successful API call, you might navigate back or update the bid status locally
        navigate('/review-bids'); // Navigate back to the review list
    };


    return (
        <div style={styles.container}>
            <button
                onClick={() => navigate('/review-bids')}
                style={styles.backButton}
                onMouseOver={(e) => Object.assign(e.currentTarget.style, styles.backButtonHover)}
                onMouseOut={(e) => Object.assign(e.currentTarget.style, styles.backButton)}
            >
                <ArrowLeft size={18} style={{ marginRight: '8px' }} />
                Back to Bid List
            </button>

            <h1 style={styles.header}>Bid Details: {bid.id}</h1>
            <p style={styles.subHeader}>Review all information pertaining to this bid submission.</p>

            {/* General Bid Information */}
            <h2 style={styles.sectionTitle}>
                <Info size={24} color="#60a5fa" />
                General Information
            </h2>
            <div style={styles.detailGrid}>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}><FileText size={18} /> Tender Title:</span>
                    <span style={styles.detailValue}>{bid.tenderTitle}</span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}><Tag size={18} /> Tender Category:</span>
                    <span style={styles.detailValue}>{bid.tenderCategory}</span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}><Clock size={18} /> Submission Date:</span>
                    <span style={styles.detailValue}>{new Date(bid.submissionDate).toLocaleDateString('en-NG', {
                        year: 'numeric', month: 'long', day: 'numeric'
                    })}</span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}><DollarSign size={18} /> Bid Amount:</span>
                    <span style={styles.detailValue}>₦{bid.amount.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}><Info size={18} /> Bid Status:</span>
                    <span style={{
                        ...styles.statusBadge,
                        ...(bid.status === 'Pending' && styles.statusPending),
                        ...(bid.status === 'Approved' && styles.statusApproved),
                        ...(bid.status === 'Rejected' && styles.statusRejected),
                    }}>
                        {bid.status === 'Pending' && <Loader size={16} />}
                        {bid.status === 'Approved' && <CheckCircle size={16} />}
                        {bid.status === 'Rejected' && <XCircle size={16} />}
                        {bid.status}
                    </span>
                </div>
            </div>

            {/* Vendor Information */}
            <h2 style={styles.sectionTitle}>
                <Building size={24} color="#60a5fa" />
                Vendor Information
            </h2>
            <div style={styles.detailGrid}>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}><Building size={18} /> Vendor Name:</span>
                    <span style={styles.detailValue}>{bid.vendorName}</span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}><User size={18} /> Contact Person:</span>
                    <span style={styles.detailValue}>{bid.vendorContactPerson}</span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}><Mail size={18} /> Contact Email:</span>
                    <span style={styles.detailValue}>
                        <a href={`mailto:${bid.vendorContactEmail}`} style={{ color: '#3b82f6', textDecoration: 'none' }}>
                            {bid.vendorContactEmail}
                        </a>
                    </span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}><Phone size={18} /> Contact Phone:</span>
                    <span style={styles.detailValue}>
                        <a href={`tel:${bid.vendorContactPhone}`} style={{ color: '#3b82f6', textDecoration: 'none' }}>
                            {bid.vendorContactPhone}
                        </a>
                    </span>
                </div>
                <div style={{ ...styles.detailItem, gridColumn: '1 / -1' }}> {/* Span full width */}
                    <span style={styles.detailLabel}><MapPin size={18} /> Vendor Address:</span>
                    <span style={styles.detailValue}>{bid.vendorAddress}</span>
                </div>
            </div>

            {/* Bid Documents */}
            <h2 style={styles.sectionTitle}>
                <Download size={24} color="#60a5fa" />
                Submitted Documents
            </h2>
            {bid.bidDocuments && bid.bidDocuments.length > 0 ? (
                <ul style={styles.documentsList}>
                    {bid.bidDocuments.map((doc, index) => (
                        <li key={index} style={styles.documentItem}>
                            <a href={doc.url} target="_blank" rel="noopener noreferrer" style={styles.documentLink}>
                                <FileText size={20} />
                                {doc.name}
                            </a>
                            <Download size={18} color="#475569" style={{ minWidth: '18px' }} />
                        </li>
                    ))}
                </ul>
            ) : (
                <p style={{ ...styles.notesText, color: '#64748b' }}>No documents submitted for this bid.</p>
            )}

            {/* Required Documents Submitted */}
            <h2 style={styles.sectionTitle}>
                <ClipboardCheck size={24} color="#60a5fa" />
                Required Documents Checklist
            </h2>
            {bid.requiredDocsSubmitted && bid.requiredDocsSubmitted.length > 0 ? (
                <ul style={styles.requiredDocsList}>
                    {bid.requiredDocsSubmitted.map((doc, index) => (
                        <li key={index} style={styles.requiredDocItem}>
                            <CheckCircle size={16} color="#047857" /> {doc}
                        </li>
                    ))}
                </ul>
            ) : (
                <p style={{ ...styles.notesText, color: '#64748b' }}>No specific required documents listed or submitted.</p>
            )}

            {/* Additional Notes */}
            <h2 style={styles.sectionTitle}>
                <Info size={24} color="#60a5fa" />
                Additional Notes
            </h2>
            <div style={styles.notesSection}>
                <p style={styles.notesText}>
                    {bid.notes || "No additional notes provided for this bid."}
                </p>
            </div>

            {/* Action Buttons (Approve/Reject) */}
            {bid.status === 'Pending' && (
                <div style={styles.actionButtonsContainer}>
                    <button
                        style={{ ...styles.actionButton, ...styles.approveBtn }}
                        onClick={() => handleApproveRejectClick('Approve')}
                        onMouseOver={(e) => Object.assign(e.currentTarget.style, styles.approveBtnHover)}
                        onMouseOut={(e) => Object.assign(e.currentTarget.style, styles.approveBtn)}
                    >
                        <CheckCircle size={20} /> Approve Bid
                    </button>
                    <button
                        style={{ ...styles.actionButton, ...styles.rejectBtn }}
                        onClick={() => handleApproveRejectClick('Reject')}
                        onMouseOver={(e) => Object.assign(e.currentTarget.style, styles.rejectBtnHover)}
                        onMouseOut={(e) => Object.assign(e.currentTarget.style, styles.rejectBtn)}
                    >
                        <XCircle size={20} /> Reject Bid
                    </button>
                </div>
            )}
        </div>
    );
}