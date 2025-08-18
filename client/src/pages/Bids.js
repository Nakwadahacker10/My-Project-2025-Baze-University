import { useState } from "react";
import { Search, XCircle, Filter, Award, CheckCircle, Clock, Send, Info } from "lucide-react"; // Added Send for new bid button, Info for general info

// This will now represent the *initial* bids displayed on the admin dashboard
const initialBidsData = [
  {
    id: "ZMS/MOW/B/2025/000001",
    contractTitle: "Rehabilitation of Gusau-Kaura Namoda Road (Phase 1)",
    vendorName: "Zamfara Roads Ltd",
    vendorRegistrationNo: "RC12345",
    contactEmail: "contact@zamfararoads.com",
    proposedAmount: "₦238,000,000",
    status: "Under Review",
    submissionDate: "12 May 2025",
    tenderSecurityId: "TSID-2025-001A",
    bidValidity: "90 Days",
    complianceVerified: false, // Assume not verified initially
  },
  {
    id: "ZMS/MOW/B/2025/000002",
    contractTitle: "Construction of New Secretariat Annex Building",
    vendorName: "Gold State Builders",
    vendorRegistrationNo: "RC67890",
    contactEmail: "info@goldstate.com",
    proposedAmount: "₦82,500,000",
    status: "Recommended",
    submissionDate: "10 May 2025",
    tenderSecurityId: "TSID-2025-002B",
    bidValidity: "60 Days",
    complianceVerified: true,
  },
  {
    id: "ZMS/MOW/B/2025/000003",
    contractTitle: "Supply of Road Maintenance Equipment",
    vendorName: "Fasaha Equipment & Tools",
    vendorRegistrationNo: "RC11223",
    contactEmail: "sales@fasahatools.net",
    proposedAmount: "₦118,750,000",
    status: "Rejected",
    submissionDate: "8 May 2025",
    tenderSecurityId: "TSID-2025-003C",
    bidValidity: "120 Days",
    complianceVerified: false,
  },
  {
    id: "ZMS/MOW/B/2025/000004",
    contractTitle: "Design & Supervision of New General Hospital",
    vendorName: "Royal Architects & Eng.",
    vendorRegistrationNo: "RC44556",
    contactEmail: "admin@royalarch.com",
    proposedAmount: "₦31,200,000",
    status: "Awarded", // Example of an awarded contract
    submissionDate: "5 May 2025",
    tenderSecurityId: "TSID-2025-004D",
    bidValidity: "90 Days",
    complianceVerified: true,
  },
  {
    id: "ZMS/MOW/B/2025/000005",
    contractTitle: "Construction of Culverts & Drainage in Bungudu LGA",
    vendorName: "Peace Infrastructure Co.",
    vendorRegistrationNo: "RC77889",
    contactEmail: "info@peaceinfra.org",
    proposedAmount: "₦179,000,000",
    status: "Under Review",
    submissionDate: "3 May 2025",
    tenderSecurityId: "TSID-2025-005E",
    bidValidity: "60 Days",
    complianceVerified: true,
  },
];

// Available contracts for bidding (these would typically come from a procurements list)
const availableContracts = [
  "Rehabilitation of Gusau-Kaura Namoda Road (Phase 1)",
  "Construction of New Secretariat Annex Building",
  "Supply of Road Maintenance Equipment",
  "Design & Supervision of New General Hospital",
  "Construction of Culverts & Drainage in Bungudu LGA",
  "Construction of Zamfara State Polytechnic Auditorium", // New contract
  "Installation of Solar Street Lights in Major Towns", // New contract
];


export default function BidsPage() {
  const [bids, setBids] = useState(initialBidsData); // Bids now managed by state
  const [searchTerm, setSearchTerm] = useState("");
  const [procurementFilter, setProcurementFilter] = useState("All Procurements");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [isBiddingModalOpen, setIsBiddingModalOpen] = useState(false); // State for the bid submission modal

  // State for the new bid form
  const [newBidForm, setNewBidForm] = useState({
    contractTitle: "",
    vendorName: "",
    vendorRegistrationNo: "",
    contactEmail: "",
    proposedAmount: "",
    bidValidity: "90 Days", // Default
    tenderSecurityId: "",
    agreedToTerms: false, // New field for compliance checkbox
  });

  // Filter bids for the admin dashboard based on search and dropdown filters
  const filteredBids = bids.filter((bid) => {
    const matchesSearch =
      bid.contractTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bid.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bid.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bid.tenderSecurityId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesProcurement =
      procurementFilter === "All Procurements" ||
      bid.contractTitle === procurementFilter;
    
    const matchesStatus =
      statusFilter === "All Statuses" || bid.status === statusFilter;
    
    return matchesSearch && matchesProcurement && matchesStatus;
  });

  // Unique procurement titles for the filter dropdown (includes both initial and dynamically added ones)
  const allProcurementTitles = [
    "All Procurements",
    ...new Set(bids.map((bid) => bid.contractTitle)),
  ];

  // Status badge components
  const statusBadge = {
    "Under Review": (
      <span className="status-badge under-review">
        <Clock size={14} /> Under Review
      </span>
    ),
    "Recommended": (
      <span className="status-badge recommended">
        <CheckCircle size={14} /> Recommended
      </span>
    ),
    "Rejected": (
      <span className="status-badge rejected">
        <XCircle size={14} /> Rejected
      </span>
    ),
    "Awarded": (
      <span className="status-badge awarded">
        <Award size={14} /> Awarded
      </span>
    ),
    "Canceled": (
      <span className="status-badge canceled">
        <XCircle size={14} /> Canceled
      </span>
    ),
  };

  // Calculate counts for progress bars
  const totalBids = bids.length;
  const underReviewCount = bids.filter(bid => bid.status === "Under Review").length;
  const recommendedCount = bids.filter(bid => bid.status === "Recommended").length;
  const rejectedCount = bids.filter(bid => bid.status === "Rejected").length;
  const awardedCount = bids.filter(bid => bid.status === "Awarded").length;
  const canceledCount = bids.filter(bid => bid.status === "Canceled").length;

  // Calculate percentages, handle division by zero
  const getPercentage = (count) => (totalBids > 0 ? (count / totalBids) * 100 : 0);

  // Handle input change for the new bid form
  const handleNewBidInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewBidForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Handle new bid submission
  const handleBidSubmission = (e) => {
    e.preventDefault();

    // Basic validation
    if (!newBidForm.contractTitle || !newBidForm.vendorName || !newBidForm.proposedAmount || !newBidForm.agreedToTerms) {
      alert("Please fill in all required fields and agree to the terms.");
      return;
    }

    // Generate a unique Bid ID (ZMS/MOW/B/YYYY/#####)
    const currentYear = new Date().getFullYear();
    const newIdNum = bids.length > 0
      ? parseInt(bids[0].id.split('/')[4]) + 1 // Get numerical part of the last ID and increment
      : 1; // Start from 1 if no bids exist
    const newBidId = `ZMS/MOW/B/${currentYear}/${String(newIdNum).padStart(6, '0')}`; // Padded with 6 zeros for longer list

    const newSubmittedBid = {
      id: newBidId,
      contractTitle: newBidForm.contractTitle,
      vendorName: newBidForm.vendorName,
      vendorRegistrationNo: newBidForm.vendorRegistrationNo,
      contactEmail: newBidForm.contactEmail,
      proposedAmount: `₦${parseFloat(newBidForm.proposedAmount).toLocaleString('en-US')}`, // Format amount
      status: "Under Review", // New bids start as "Under Review"
      submissionDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      tenderSecurityId: newBidForm.tenderSecurityId || "N/A", // Optional Tender Security ID
      bidValidity: newBidForm.bidValidity,
      complianceVerified: newBidForm.agreedToTerms, // Store agreement status
    };

    // Add the new bid to the beginning of the bids array
    setBids(prevBids => [newSubmittedBid, ...prevBids]);

    // Reset form and close modal
    setNewBidForm({
      contractTitle: "",
      vendorName: "",
      vendorRegistrationNo: "",
      contactEmail: "",
      proposedAmount: "",
      bidValidity: "90 Days",
      tenderSecurityId: "",
      agreedToTerms: false,
    });
    setIsBiddingModalOpen(false);
    alert(`Your bid (${newBidId}) for "${newSubmittedBid.contractTitle}" has been submitted successfully and is now Under Review.`);
  };


  return (
    <div className="container">
      <header>
        <h1 className="title">Zamfara State APMS - Bid Management</h1>
        <p className="subtitle">
          Submit and track bids for contracts with the Ministry of Works, Zamfara State, in accordance with the Zamfara State Public Procurement Law.
        </p>
        <button className="submit-bid-button" onClick={() => setIsBiddingModalOpen(true)}>
          <Send size={20} /> Submit New Bid
        </button>
      </header>

      {/* Admin/Dashboard View */}
      <section className="admin-dashboard-section">
        <h2 className="section-heading"><Info size={24} className="info-icon" /> Admin Bid Dashboard</h2>
        <p className="section-subheading">Review and evaluate all submitted bids and manage the procurement process.</p>
        
        <div className="filters">
            <div className="search-wrapper">
                <Search size={20} className="search-icon" />
                <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by Bid ID, Project Title, Vendor, or Tender Security ID..."
                    aria-label="Search bids"
                    className="search-input"
                />
                {searchTerm && (
                    <button
                        className="clear-btn"
                        onClick={() => setSearchTerm("")}
                        aria-label="Clear search"
                    >
                        <XCircle size={18} />
                    </button>
                )}
            </div>

            <select
                value={procurementFilter}
                onChange={(e) => setProcurementFilter(e.target.value)}
                className="select"
                aria-label="Filter by procurement"
            >
                {allProcurementTitles.map((procurement) => (
                    <option key={procurement} value={procurement}>
                        {procurement}
                    </option>
                ))}
            </select>

            <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="select"
                aria-label="Filter by status"
            >
                <option>All Statuses</option>
                <option>Under Review</option>
                <option>Recommended</option>
                <option>Rejected</option>
                <option>Awarded</option>
                <option>Canceled</option>
            </select>

            <button className="button filter-button" aria-label="More filters">
                <Filter size={18} /> More Filters
            </button>
        </div>

        <section className="table-section">
            <table className="bids-table" role="table" aria-label="List of submitted bids">
                <thead>
                    <tr>
                        <th scope="col">Bid ID</th>
                        <th scope="col">Project Title</th>
                        <th scope="col">Vendor Name</th>
                        <th scope="col">Vendor Reg. No.</th>
                        <th scope="col">Contact Email</th>
                        <th scope="col">Proposed Amount</th>
                        <th scope="col">Submission Date</th>
                        <th scope="col">Tender Security ID</th>
                        <th scope="col">Bid Validity</th>
                        <th scope="col">Compliance Verified</th> {/* New column for admin */}
                        <th scope="col">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredBids.length === 0 ? (
                        <tr>
                            <td colSpan="11" className="no-results">
                                No bids match your search or filters.
                            </td>
                        </tr>
                    ) : (
                        filteredBids.map((bid) => (
                            <tr key={bid.id}>
                                <td>{bid.id}</td>
                                <td>{bid.contractTitle}</td>
                                <td>{bid.vendorName}</td>
                                <td>{bid.vendorRegistrationNo}</td>
                                <td>{bid.contactEmail}</td>
                                <td>{bid.proposedAmount}</td>
                                <td>{bid.submissionDate}</td>
                                <td>{bid.tenderSecurityId}</td>
                                <td>{bid.bidValidity}</td>
                                <td>
                                  <span className={`compliance-badge ${bid.complianceVerified ? 'verified' : 'not-verified'}`}>
                                    {bid.complianceVerified ? <CheckCircle size={14} /> : <XCircle size={14} />} {bid.complianceVerified ? 'Yes' : 'No'}
                                  </span>
                                </td>
                                <td>{statusBadge[bid.status]}</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </section>

        <section className="evaluation-summary">
            <h2>
                <Award size={24} className="award-icon" /> Bid Evaluation Summary (Total Bids: {totalBids})
            </h2>
            <p className="regulations-note">
                Adhering strictly to the **Zamfara State Public Procurement Law** for transparency and fairness.
            </p>
            <div className="progress-bars">
                <div className="progress-item">
                    <span>Under Review<span className="count">{underReviewCount}</span></span>
                    <div className="progress-bar" style={{ width: `${getPercentage(underReviewCount)}%`, backgroundColor: '#f0ad4e' }} />
                </div>
                <div className="progress-item">
                    <span>Recommended<span className="count">{recommendedCount}</span></span>
                    <div className="progress-bar" style={{ width: `${getPercentage(recommendedCount)}%`, backgroundColor: '#0F4C81' }} />
                </div>
                <div className="progress-item">
                    <span>Awarded<span className="count">{awardedCount}</span></span>
                    <div className="progress-bar" style={{ width: `${getPercentage(awardedCount)}%`, backgroundColor: '#38a169' }} />
                </div>
                <div className="progress-item">
                    <span>Rejected<span className="count">{rejectedCount}</span></span>
                    <div className="progress-bar" style={{ width: `${getPercentage(rejectedCount)}%`, backgroundColor: '#B22222' }} />
                </div>
                <div className="progress-item">
                    <span>Canceled<span className="count">{canceledCount}</span></span>
                    <div className="progress-bar" style={{ width: `${getPercentage(canceledCount)}%`, backgroundColor: '#777' }} />
                </div>
            </div>
        </section>
      </section> {/* End Admin Dashboard Section */}


      {/* Bid Submission Modal */}
      {isBiddingModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Submit Your Bid to Ministry of Works</h3>
              <button onClick={() => setIsBiddingModalOpen(false)} className="modal-close-btn">
                <XCircle size={24} />
              </button>
            </div>
            <p className="modal-info-text">
                Please provide accurate details. All submissions are governed by the Zamfara State Public Procurement Law.
            </p>
            <form onSubmit={handleBidSubmission}>
              <div className="form-grid-modal">
                <div className="form-group">
                  <label htmlFor="contractTitle" className="form-label">Contract Title <span style={{color: 'red'}}>*</span></label>
                  <select
                    id="contractTitle"
                    name="contractTitle"
                    value={newBidForm.contractTitle}
                    onChange={handleNewBidInputChange}
                    className="form-select-modal"
                    required
                  >
                    <option value="">Select a Contract</option>
                    {availableContracts.map(contract => (
                      <option key={contract} value={contract}>{contract}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="vendorName" className="form-label">Your Company Name <span style={{color: 'red'}}>*</span></label>
                  <input
                    type="text"
                    id="vendorName"
                    name="vendorName"
                    value={newBidForm.vendorName}
                    onChange={handleNewBidInputChange}
                    className="form-input-modal"
                    placeholder="e.g., Prime Builders Inc."
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="vendorRegistrationNo" className="form-label">Company Registration No. (e.g., CAC RC No.)</label>
                  <input
                    type="text"
                    id="vendorRegistrationNo"
                    name="vendorRegistrationNo"
                    value={newBidForm.vendorRegistrationNo}
                    onChange={handleNewBidInputChange}
                    className="form-input-modal"
                    placeholder="e.g., RC123456"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contactEmail" className="form-label">Contact Email <span style={{color: 'red'}}>*</span></label>
                  <input
                    type="email"
                    id="contactEmail"
                    name="contactEmail"
                    value={newBidForm.contactEmail}
                    onChange={handleNewBidInputChange}
                    className="form-input-modal"
                    placeholder="e.g., bids@yourcompany.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="proposedAmount" className="form-label">Proposed Bid Amount (₦) <span style={{color: 'red'}}>*</span></label>
                  <input
                    type="number"
                    id="proposedAmount"
                    name="proposedAmount"
                    value={newBidForm.proposedAmount}
                    onChange={handleNewBidInputChange}
                    className="form-input-modal"
                    placeholder="e.g., 150000000 (no commas)"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="tenderSecurityId" className="form-label">Tender Security ID (Optional)</label>
                  <input
                    type="text"
                    id="tenderSecurityId"
                    name="tenderSecurityId"
                    value={newBidForm.tenderSecurityId}
                    onChange={handleNewBidInputChange}
                    className="form-input-modal"
                    placeholder="e.g., BND-2025-ABC789"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="bidValidity" className="form-label">Bid Validity Period <span style={{color: 'red'}}>*</span></label>
                  <select
                    id="bidValidity"
                    name="bidValidity"
                    value={newBidForm.bidValidity}
                    onChange={handleNewBidInputChange}
                    className="form-select-modal"
                    required
                  >
                    <option value="30 Days">30 Days</option>
                    <option value="60 Days">60 Days</option>
                    <option value="90 Days">90 Days</option>
                    <option value="120 Days">120 Days</option>
                  </select>
                </div>

                <div className="form-group checkbox-group">
                  <input
                    type="checkbox"
                    id="agreedToTerms"
                    name="agreedToTerms"
                    checked={newBidForm.agreedToTerms}
                    onChange={handleNewBidInputChange}
                    required
                  />
                  <label htmlFor="agreedToTerms" className="form-label">
                    I declare that my bid adheres to the Zamfara State Public Procurement Law. <span style={{color: 'red'}}>*</span>
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setIsBiddingModalOpen(false)} className="btn-cancel">
                  Cancel
                </button>
                <button type="submit" className="btn-submit-bid">
                  Submit Bid
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      <style>{`
        .container {
          max-width: 1200px;
          margin: 0 auto 60px auto;
          padding: 0 20px;
          background-color: #fff;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          box-shadow: 0 0 15px rgba(0,0,0,0.05);
          border-radius: 12px;
          padding-top: 30px;
        }

        header {
          margin-bottom: 30px;
          border-bottom: 2px solid #003366;
          padding-bottom: 12px;
          text-align: center; /* Center header content */
        }
        .title {
          font-size: 2.8rem; /* Larger title */
          font-weight: 800;
          color: #003366;
          margin-bottom: 8px;
        }
        .subtitle {
          font-size: 1.25rem; /* Larger subtitle */
          color: #444;
          line-height: 1.5;
          margin-bottom: 20px;
        }

        .submit-bid-button {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            padding: 15px 30px;
            background-color: #28a745; /* Green for submission */
            color: white;
            border: none;
            border-radius: 10px;
            font-size: 1.2rem;
            font-weight: 700;
            cursor: pointer;
            transition: background-color 0.3s ease, transform 0.2s ease;
            box-shadow: 0 4px 10px rgba(40, 167, 69, 0.3);
            text-decoration: none; /* In case it's an anchor */
        }
        .submit-bid-button:hover {
            background-color: #218838;
            transform: translateY(-2px);
        }
        .submit-bid-button:active {
            transform: translateY(0);
        }

        .admin-dashboard-section {
            margin-top: 50px; /* Space between public-facing header and admin section */
            padding-top: 30px;
            border-top: 2px dashed #ccc; /* Visual separation */
        }

        .section-heading {
            font-size: 2.2rem;
            font-weight: 700;
            color: #003366;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
            text-align: left;
        }
        .section-subheading {
            font-size: 1.1rem;
            color: #555;
            margin-bottom: 30px;
            text-align: left;
        }
        .info-icon {
            color: #f0ad4e;
        }


        .filters {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          margin-bottom: 30px;
          align-items: center;
          background-color: #f8fbfd;
          padding: 20px;
          border-radius: 10px;
          border: 1px solid #e0e6ed;
        }

        /* Search Bar */
        .search-wrapper {
          position: relative;
          flex: 1 1 380px;
          max-width: 500px;
        }
        .search-icon {
          position: absolute;
          top: 50%;
          left: 14px;
          transform: translateY(-50%);
          color: #777;
          pointer-events: none;
        }
        .search-input {
          width: 100%;
          padding: 12px 44px 12px 42px;
          font-size: 1.1rem;
          border: 2px solid #ccc;
          border-radius: 8px;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          box-shadow: inset 0 1px 4px rgb(0 0 0 / 0.05);
        }
        .search-input:focus {
          border-color: #004c99;
          outline: none;
          box-shadow: 0 0 0 3px rgba(0, 51, 102, 0.25);
        }

        .clear-btn {
          position: absolute;
          top: 50%;
          right: 12px;
          transform: translateY(-50%);
          background: transparent;
          border: none;
          cursor: pointer;
          color: #888;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.2s ease;
        }
        .clear-btn:hover {
          color: #003366;
        }

        /* Select dropdowns */
        .select {
          padding: 11px 14px;
          font-size: 1rem;
          border: 2px solid #ccc;
          border-radius: 8px;
          cursor: pointer;
          min-width: 200px;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          background-color: white;
          appearance: none;
          background-image: url("data:image/svg+xml,%3csvg fill='none' stroke='%23777' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right 12px center;
          background-size: 18px 18px;
        }
        .select:focus {
          border-color: #004c99;
          outline: none;
          box-shadow: 0 0 0 3px rgba(0, 51, 102, 0.25);
        }

        /* Filter button */
        .button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          background-color: #003366;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1.05rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.3s ease, transform 0.2s ease;
          min-width: 140px;
        }
        .button:hover {
          background-color: #002244;
          transform: translateY(-1px);
        }
        .button:active {
            transform: translateY(0);
        }

        /* Table */
        .table-section {
          overflow-x: auto;
          border: 1.5px solid #ccc;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgb(0 0 0 / 0.1);
        }
        .bids-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 1rem;
          min-width: 1100px; /* Adjusted min-width for new columns */
        }
        .bids-table thead tr {
          background-color: #003366;
          color: #fff;
          text-align: left;
        }
        .bids-table th, .bids-table td {
          padding: 14px 18px;
          border-bottom: 1px solid #ddd;
        }
        .bids-table tbody tr:hover {
          background-color: #f0f4f8;
        }

        .no-results {
          text-align: center;
          font-style: italic;
          padding: 30px 0;
          color: #777;
        }

        /* Status badges */
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-weight: 600;
          font-size: 0.9rem;
          padding: 6px 14px;
          border-radius: 20px;
          white-space: nowrap;
          border: 1.5px solid;
        }
        .under-review {
          background-color: #fdf4e3;
          color: #d89c00;
          border-color: #d89c00;
        }
        .recommended {
          background-color: #d8eafc;
          color: #0F4C81;
          border-color: #0F4C81;
        }
        .rejected {
          background-color: #fbeaea;
          color: #B22222;
          border-color: #B22222;
        }
        .awarded {
            background-color: #e6fffa;
            color: #38a169;
            border-color: #38a169;
        }
        .canceled {
            background-color: #f2f2f2;
            color: #777;
            border-color: #777;
        }

        /* Compliance Badge */
        .compliance-badge {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            font-weight: 600;
            font-size: 0.85rem;
            padding: 4px 8px;
            border-radius: 12px;
            white-space: nowrap;
        }
        .compliance-badge.verified {
            background-color: #e6fffa;
            color: #38a169;
        }
        .compliance-badge.not-verified {
            background-color: #fbeaea;
            color: #B22222;
        }

        /* Evaluation Summary */
        .evaluation-summary {
          margin-top: 40px;
          background-color: #fefefe;
          padding: 25px 35px;
          border-radius: 14px;
          box-shadow: 0 4px 12px rgb(0 0 0 / 0.08);
          border: 1px solid #e0e6ed;
        }
        .evaluation-summary h2 {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #003366;
          font-weight: 700;
          margin-bottom: 15px;
          font-size: 1.8rem;
        }
        .award-icon {
          color: #f0ad4e;
        }
        .regulations-note {
            font-style: italic;
            color: #666;
            margin-bottom: 25px;
            font-size: 0.95rem;
            border-left: 4px solid #f0ad4e;
            padding-left: 10px;
        }
        .progress-bars {
          display: flex;
          gap: 28px;
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .progress-item {
          flex: 1;
          min-width: 180px;
        }
        .progress-item span {
          display: flex;
          justify-content: space-between;
          font-weight: 600;
          color: #333;
          margin-bottom: 10px;
          font-size: 1rem;
        }
        .count {
          font-weight: 700;
          color: #003366;
        }
        .progress-bar {
          height: 18px;
          border-radius: 12px;
          background-color: #ddd;
          box-shadow: inset 0 1px 4px rgb(0 0 0 / 0.15);
          transition: width 0.5s ease, background-color 0.3s ease;
        }
       
        /* Modal Specific Styles (re-used and slightly enhanced) */
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.6);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            backdrop-filter: blur(5px); /* Stronger blur */
            -webkit-backdrop-filter: blur(5px);
        }

        .modal-content {
            background-color: white;
            padding: 30px; /* More padding */
            border-radius: 1rem;
            box-shadow: 0 15px 35px -5px rgba(0, 0, 0, 0.3), 0 5px 15px -5px rgba(0, 0, 0, 0.15); /* Stronger shadow */
            width: 95%;
            max-width: 700px; /* Wider modal for bid form */
            position: relative;
            animation: fadeInScale 0.3s ease-out forwards;
            overflow-y: auto;
            max-height: 90vh;
        }

        @keyframes fadeInScale {
            from {
                transform: translateY(-40px) scale(0.95);
                opacity: 0;
            }
            to {
                transform: translateY(0) scale(1);
                opacity: 1;
            }
        }

        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px; /* More space */
            padding-bottom: 15px;
            border-bottom: 1px solid #eee; /* Lighter border */
        }

        .modal-title {
            font-size: 1.8rem; /* Larger modal title */
            font-weight: 700;
            color: #003366;
        }

        .modal-close-btn {
            background: none;
            border: none;
            cursor: pointer;
            color: #a0aec0;
            padding: 8px; /* Larger hit area */
            border-radius: 50%; /* Circular button */
            transition: background-color 0.2s ease, color 0.2s ease;
        }

        .modal-close-btn:hover {
            background-color: #f0f4f8;
            color: #666;
        }
        .modal-info-text {
            color: #555;
            font-size: 0.95rem;
            margin-bottom: 25px;
            line-height: 1.5;
            padding: 10px 15px;
            background-color: #eaf6fd;
            border-left: 4px solid #0F4C81;
            border-radius: 5px;
        }

        .form-grid-modal {
            display: grid;
            grid-template-columns: 1fr;
            gap: 20px; /* Increased gap */
        }
        @media (min-width: 600px) {
            .form-grid-modal {
                grid-template-columns: repeat(2, 1fr);
            }
            .checkbox-group { /* Span full width for checkbox */
                grid-column: span 2;
            }
        }

        .form-group {
            margin-bottom: 0;
        }

        .form-label {
            display: block;
            font-size: 0.9rem; /* Slightly smaller label for density */
            font-weight: 600;
            color: #333;
            margin-bottom: 8px; /* More space */
        }

        .form-input-modal, .form-select-modal {
            width: 100%;
            padding: 12px 15px; /* More padding */
            font-size: 1rem;
            border: 1px solid #ccc; /* Lighter border */
            border-radius: 8px; /* More rounded */
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
            box-shadow: inset 0 1px 3px rgba(0,0,0,0.08); /* subtle inset shadow */
        }

        .form-input-modal:focus, .form-select-modal:focus {
            outline: none;
            border-color: #004c99;
            box-shadow: 0 0 0 3px rgba(0, 51, 102, 0.2); /* Softer focus glow */
        }

        .form-select-modal {
            appearance: none;
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='currentColor'%3E%3Cpath fill-rule='evenodd' d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z' clip-rule='evenodd' /%3E%3C/svg%3E");
            background-repeat: no-repeat;
            background-position: right 15px center; /* Adjusted position */
            background-size: 1.25em auto;
        }
        .checkbox-group {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: 10px; /* Space above checkbox */
            padding-top: 10px;
            border-top: 1px dashed #eee; /* Separator for declaration */
        }
        .checkbox-group input[type="checkbox"] {
            transform: scale(1.3); /* Larger checkbox */
            cursor: pointer;
        }
        .checkbox-group label {
            margin-bottom: 0; /* Remove label margin */
            font-weight: 500;
            color: #444;
        }


        .modal-footer {
            display: flex;
            justify-content: flex-end;
            gap: 15px; /* More space */
            margin-top: 30px; /* More margin */
            padding-top: 20px;
            border-top: 1px solid #eee; /* Separator for buttons */
        }

        .btn-cancel {
            background-color: #e0e6ed;
            color: #555;
            padding: 12px 25px;
            border-radius: 8px;
            font-weight: 600;
            transition: background-color 0.3s ease;
            border: none;
            cursor: pointer;
        }

        .btn-cancel:hover {
            background-color: #c9d6e4;
        }

        .btn-submit-bid { /* Specific style for submit bid button */
            background-color: #003366;
            color: white;
            padding: 12px 25px;
            border-radius: 8px;
            font-weight: 600;
            transition: background-color 0.3s ease;
            border: none;
            cursor: pointer;
        }

        .btn-submit-bid:hover {
            background-color: #002244;
        }


        /* Responsive */
        @media (max-width: 900px) {
            .bids-table {
                min-width: 900px;
            }
            .section-heading {
                font-size: 1.8rem;
            }
        }
        @media (max-width: 720px) {
          .filters {
            flex-direction: column;
            gap: 16px;
            padding: 15px;
          }
          .search-wrapper, .select, .button {
            max-width: 100%;
            flex: none;
          }
          .progress-bars {
            flex-direction: column;
            gap: 18px;
          }
          .bids-table {
            min-width: 700px; /* Further reduction for smaller screens */
          }
          .title {
            font-size: 2.2rem;
          }
          .subtitle {
            font-size: 1.05rem;
          }
          .evaluation-summary h2 {
            font-size: 1.6rem;
          }
          .submit-bid-button {
            padding: 12px 20px;
            font-size: 1rem;
          }
        }
        @media (max-width: 480px) {
            .container {
                padding: 0 10px;
            }
            header {
                padding-bottom: 10px;
            }
            .title {
                font-size: 1.8rem;
            }
            .subtitle {
                font-size: 0.95rem;
            }
            .filters {
                padding: 10px;
            }
            .search-input {
                font-size: 0.95rem;
                padding: 10px 40px 10px 38px;
            }
            .select, .button {
                font-size: 0.9rem;
                padding: 10px 15px;
            }
            .bids-table th, .bids-table td {
                padding: 10px 12px;
                font-size: 0.85rem;
            }
            .status-badge, .compliance-badge {
                font-size: 0.75rem;
                padding: 3px 8px;
            }
            .evaluation-summary {
                padding: 15px 20px;
            }
            .evaluation-summary h2 {
                font-size: 1.3rem;
            }
            .modal-content {
                padding: 20px;
            }
            .modal-title {
                font-size: 1.4rem;
            }
            .form-input-modal, .form-select-modal {
                padding: 10px 12px;
                font-size: 0.9rem;
            }
            .form-label {
                font-size: 0.8rem;
            }
            .btn-cancel, .btn-submit-bid {
                padding: 10px 20px;
                font-size: 0.9rem;
            }
        }
      `}</style>
    </div>
  );
}