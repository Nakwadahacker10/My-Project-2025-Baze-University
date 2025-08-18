import { Search, Shield, BadgeCheck, Clock, XCircle, Plus, X } from 'lucide-react'; // Added X for modal close
import React, { useState } from 'react'; // Import useState
import { useNavigate } from 'react-router-dom'; // Import useNavigate

export default function Vendors() {
  const navigate = useNavigate(); // Add navigate hook
  // Use useState to manage the vendors array
  const [vendors, setVendors] = useState([
    { id: 'V-10045', name: 'ABC Construction Ltd', category: 'Construction', status: 'Verified', regDate: '15 Jan 2022' },
    { id: 'V-10044', name: 'XYZ Supplies Ltd', category: 'Office Supplies', status: 'Verified', regDate: '10 Dec 2021' },
    { id: 'V-10043', name: 'MediCare Equipment', category: 'Medical', status: 'Pending', regDate: '5 Nov 2022' },
    { id: 'V-10042', name: 'GreenTech Solutions', category: 'Environmental', status: 'Verified', regDate: '25 Jul 2021' },
    { id: 'V-10041', name: 'Urban Developers', category: 'Construction', status: 'Suspended', regDate: '30 Aug 2020' }
  ]);

  // State to manage the modal's visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

  // State for new vendor form inputs
  const [newVendorData, setNewVendorData] = useState({
    name: '',
    category: '',
    status: 'Pending', // Default status
  });

  // State for search and filter
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All Categories');
  const [filterStatus, setFilterStatus] = useState('All Status');

  // Function to handle opening the modal
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  // Function to handle closing the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Reset form fields when closing
    setNewVendorData({
      name: '',
      category: '',
      status: 'Pending',
    });
  };

  // Function to handle input changes in the new vendor form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewVendorData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // Function to handle adding a new vendor
  const handleAddVendor = (e) => {
    e.preventDefault(); // Prevent default form submission

    if (!newVendorData.name || !newVendorData.category) {
      alert('Please fill in all required fields (Company Name, Category).');
      return;
    }

    const newId = `V-${String(parseInt(vendors[0].id.split('-')[1]) + 1).padStart(5, '0')}`; // Simple ID generation
    const currentDate = new Date();
    const regDate = `${currentDate.getDate()} ${currentDate.toLocaleString('en-US', { month: 'short' })} ${currentDate.getFullYear()}`;

    const newVendor = {
      id: newId,
      name: newVendorData.name,
      category: newVendorData.category,
      status: newVendorData.status,
      regDate: regDate,
    };

    // Add the new vendor to the beginning of the list
    setVendors(prevVendors => [newVendor, ...prevVendors]);

    // Close modal and reset form
    handleCloseModal();
  };

  // Function to filter vendors based on search term and filters
  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All Categories' || vendor.category === filterCategory;
    const matchesStatus = filterStatus === 'All Status' || vendor.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Function to handle vendor status change
  const handleStatusChange = (vendorId, newStatus) => {
    setVendors(prevVendors => 
      prevVendors.map(vendor => 
        vendor.id === vendorId 
          ? { ...vendor, status: newStatus }
          : vendor
      )
    );
  };

  return (
    <>
      {/* This <style jsx> block encapsulates all the refined CSS */}
      <style jsx>{`
        .vendors-container {
          font-family: 'Inter', sans-serif;
          max-width: 1400px; /* Increased max-width for more spacious layout */
          margin: 0 auto;
          padding: 3rem 2rem; /* More generous padding */
          background-color: #f8fafc; /* Light blue-gray background */
          min-height: 100vh; /* Ensure full viewport height */
        }
        
        /* Header Section */
        .header-container {
          display: flex;
          flex-direction: column;
          margin-bottom: 2.5rem; /* Increased margin */
        }
        
        @media (min-width: 768px) {
          .header-container {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }
        
        .header-title {
          font-size: 2.25rem; /* Larger title */
          font-weight: 800; /* Extra bold */
          color: #1a202c; /* Deeper dark color */
          margin-bottom: 0.5rem;
        }
        
        .header-subtitle {
          color: #4a5568; /* Slightly darker grey */
          font-size: 1.125rem; /* Larger subtitle */
        }
        
        .new-vendor-btn {
          background-color: #3b82f6; /* Brighter blue */
          color: white;
          padding: 0.75rem 1.5rem; /* More padding */
          border-radius: 0.75rem; /* Slightly more rounded */
          display: flex;
          align-items: center;
          gap: 0.5rem; /* Space between icon and text */
          margin-top: 1.5rem; /* Adjusted margin */
          font-size: 1rem; /* Larger text */
          font-weight: 600; /* Semi-bold text */
          transition: background-color 0.3s ease, transform 0.2s ease; /* Smooth hover effects */
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); /* Soft shadow */
          border: none;
          cursor: pointer;
        }
        
        @media (min-width: 768px) {
          .new-vendor-btn {
            margin-top: 0;
          }
        }
        
        .new-vendor-btn:hover {
          background-color: #2563eb; /* Darker blue on hover */
          transform: translateY(-2px); /* Slight lift */
        }
        
        .new-vendor-btn:active {
          transform: translateY(0); /* Press down effect */
        }

        /* Filters Section */
        .filters-container {
          background-color: white;
          padding: 1.5rem; /* Increased padding */
          border-radius: 1rem; /* More rounded corners */
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03); /* Enhanced shadow */
          border: 1px solid #e2e8f0; /* Subtle border */
          margin-bottom: 2rem; /* More space below filters */
        }
        
        .filters-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem; /* Increased gap */
        }
        
        @media (min-width: 768px) {
          .filters-grid {
            grid-template-columns: 3fr 1fr; /* Adjusted proportions */
          }
        }
        
        .search-input-container {
          position: relative;
        }
        
        .search-input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 3rem; /* More padding, space for icon */
          font-size: 1rem; /* Larger font */
          border: 1px solid #cbd5e0; /* Softer border */
          border-radius: 0.75rem; /* Rounded input */
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        
        .search-input:focus {
          outline: none;
          border-color: #3b82f6; /* Blue border on focus */
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3); /* Softer, wider focus ring */
        }
        
        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #a0aec0; /* Muted icon color */
        }
        
        .filter-select {
          border: 1px solid #cbd5e0;
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 1rem;
          width: 100%;
          appearance: none; /* Hide default arrow */
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='currentColor'%3E%3Cpath fill-rule='evenodd' d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z' clip-rule='evenodd' /%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.75rem center;
          background-size: 1.25em auto;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        
        .filter-select:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
        }

        /* Vendors Table */
        .vendors-table-container {
          background-color: white;
          border-radius: 1rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
          border: 1px solid #e2e8f0;
          overflow-x: auto; /* Allows horizontal scrolling on small screens */
        }
        
        .vendors-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
        }
        
        .table-header {
          background-color: #f7fafc; /* Lighter header background */
        }
        
        .table-header-cell {
          padding: 1rem 1.5rem; /* More vertical padding */
          text-align: left;
          font-size: 0.8125rem; /* Slightly larger font */
          font-weight: 600; /* Semi-bold header text */
          color: #4a5568; /* Darker grey for headers */
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid #e2e8f0; /* Bottom border for header cells */
        }

        .table-header-cell:first-child {
            border-top-left-radius: 1rem; /* Rounded corners for first header cell */
        }

        .table-header-cell:last-child {
            border-top-right-radius: 1rem; /* Rounded corners for last header cell */
        }

        .table-row {
          background-color: white;
          transition: background-color 0.2s ease; /* Smooth hover */
        }
        
        .table-row:hover {
          background-color: #f7fafc; /* Light background on row hover */
        }
        
        .table-cell {
          padding: 1.25rem 1.5rem; /* More padding for content cells */
          font-size: 0.9375rem; /* Slightly larger font */
          color: #2d3748; /* Darker text */
          border-bottom: 1px solid #edf2f7; /* Lighter border between rows */
        }

        .table-row:last-child .table-cell {
            border-bottom: none; /* No border for the last row cells */
        }
        
        .id-cell {
          color: #3b82f6; /* Blue for ID */
          font-weight: 500;
        }
        
        .name-cell {
          color: #1a202c; /* Darker for name */
          font-weight: 600; /* Semi-bold name */
        }
        
        .category-cell {
          background-color: #edf2f7; /* Lighter background for category badge */
          color: #4a5568;
          padding: 0.4rem 0.8rem; /* More padding */
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 500;
          display: inline-block;
        }
        
        .status-badge {
          display: inline-flex; /* Use inline-flex for better alignment with text */
          align-items: center;
          gap: 0.3rem; /* Small gap for icon and text */
          padding: 0.4rem 0.8rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 500;
        }
        
        .status-verified {
          background-color: #e6fffa; /* Very light green */
          color: #38a169; /* Darker green */
        }
        
        .status-pending {
          background-color: #fefcbf; /* Very light yellow */
          color: #d69e2e; /* Darker yellow */
        }
        
        .status-suspended {
          background-color: #fed7d7; /* Very light red */
          color: #e53e3e; /* Darker red */
        }

        /* Stats Cards */
        .stats-container {
          margin-top: 3rem; /* More space above stats */
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem; /* Increased gap */
        }
        
        @media (min-width: 768px) {
          .stats-container {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        
        .stat-card {
          background-color: white;
          border-radius: 1rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
          border: 1px solid #e2e8f0;
          padding: 2rem; /* More padding */
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .stat-card:hover {
            transform: translateY(-5px); /* Lift effect on hover */
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); /* Larger shadow on hover */
        }
        
        .stat-content {
          display: flex;
          align-items: flex-start; /* Align icon and text at the top */
          gap: 1.25rem; /* Space between icon and text content */
        }
        
        .stat-icon {
          padding: 0.8rem; /* More padding around icon */
          border-radius: 0.75rem; /* More rounded icon background */
          display: flex; /* Center icon */
          align-items: center;
          justify-content: center;
          flex-shrink: 0; /* Prevent icon from shrinking */
        }
        
        .stat-icon-verified {
          background-color: #dcfce7; /* Light green */
          color: #16a34a; /* Deeper green */
        }
        
        .stat-icon-pending {
          background-color: #fef08a; /* Light yellow */
          color: #a16207; /* Deeper yellow */
        }
        
        .stat-icon-suspended {
          background-color: #fee2e2; /* Light red */
          color: #dc2626; /* Deeper red */
        }
        
        .stat-label {
          font-size: 0.875rem;
          color: #64748b; /* Muted grey for label */
          margin-bottom: 0.35rem; /* Space below label */
          font-weight: 500;
        }
        
        .stat-value {
          font-size: 2.25rem; /* Significantly larger value */
          font-weight: 700;
          color: #1a202c;
          line-height: 1; /* Tighter line height for large number */
        }
        
        .stat-trend {
          font-size: 0.8125rem; /* Slightly larger trend text */
          margin-top: 0.5rem; /* More space above trend */
          font-weight: 500;
        }

        .text-green-600 { color: #22c55e; }
        .text-yellow-600 { color: #eab308; }
        .text-red-600 { color: #ef4444; }

        /* Modal Specific Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.6); /* Semi-transparent black overlay */
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000; /* Ensure it's on top */
          backdrop-filter: blur(4px); /* Subtle blur effect */
          -webkit-backdrop-filter: blur(4px); /* For Safari */
        }

        .modal-content {
          background-color: white;
          padding: 2.5rem; /* Generous padding */
          border-radius: 1rem; /* Rounded corners */
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.2), 0 5px 10px -5px rgba(0, 0, 0, 0.1); /* Deeper shadow */
          width: 90%;
          max-width: 500px; /* Max width for the modal */
          position: relative;
          animation: slideIn 0.3s ease-out forwards; /* Entry animation */
        }

        @keyframes slideIn {
            from {
                transform: translateY(-50px) scale(0.9);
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
          margin-bottom: 1.5rem;
          border-bottom: 1px solid #edf2f7; /* Separator line */
          padding-bottom: 1rem;
        }

        .modal-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1a202c;
        }

        .modal-close-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #a0aec0;
          padding: 0.5rem;
          border-radius: 0.5rem;
          transition: background-color 0.2s ease, color 0.2s ease;
        }

        .modal-close-btn:hover {
          background-color: #edf2f7;
          color: #4a5568;
        }

        .form-group {
          margin-bottom: 1.25rem;
        }

        .form-label {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 0.5rem;
        }

        .form-input-modal, .form-select-modal {
          width: 100%;
          padding: 0.75rem 1rem;
          font-size: 1rem;
          border: 1px solid #cbd5e0;
          border-radius: 0.75rem;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .form-input-modal:focus, .form-select-modal:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
        }

        .form-select-modal {
          appearance: none; /* Hide default arrow */
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='currentColor'%3E%3Cpath fill-rule='evenodd' d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z' clip-rule='evenodd' /%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.75rem center;
          background-size: 1.25em auto;
        }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn-cancel {
          background-color: #e2e8f0;
          color: #4a5568;
          padding: 0.75rem 1.5rem;
          border-radius: 0.75rem;
          font-weight: 600;
          transition: background-color 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .btn-cancel:hover {
          background-color: #cbd5e0;
        }

        .btn-add {
          background-color: #3b82f6;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 0.75rem;
          font-weight: 600;
          transition: background-color 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .btn-add:hover {
          background-color: #2563eb;
        }
      `}</style>
      
      <div className="vendors-container">
        {/* Page Header */}
        <div className="header-container">
          <div>
            <h2 className="header-title">Registered Vendors</h2>
            <p className="header-subtitle">Manage all vendors participating in procurement processes efficiently.</p>
          </div>
          <button className="new-vendor-btn" onClick={handleOpenModal}>
            <Plus size={18} />
            Add New Vendor
          </button>
        </div>

        {/* Filters and Search */}
        <div className="filters-container">
          <div className="filters-grid">
            <div className="search-input-container">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search vendors by name or ID..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <select
                className="filter-select"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="All Categories">All Categories</option>
                <option value="Construction">Construction</option>
                <option value="Office Supplies">Office Supplies</option>
                <option value="Medical">Medical</option>
                <option value="Environmental">Environmental</option>
                <option value="Technology">Technology</option>
                <option value="Consulting">Consulting</option>
              </select>
              <select
                className="filter-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All Status">All Status</option>
                <option value="Verified">Verified</option>
                <option value="Pending">Pending</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>
          </div>
        </div>

        {/* Vendors Table */}
        <div className="vendors-table-container">
          <table className="vendors-table">
            <thead className="table-header">
              <tr>
                <th scope="col" className="table-header-cell">Vendor ID</th>
                <th scope="col" className="table-header-cell">Company Name</th>
                <th scope="col" className="table-header-cell">Category</th>
                <th scope="col" className="table-header-cell">Registration Date</th>
                <th scope="col" className="table-header-cell">Status</th>
                <th scope="col" className="table-header-cell">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVendors.map((vendor) => (
                <tr key={vendor.id} className="table-row">
                  <td className="table-cell id-cell">{vendor.id}</td>
                  <td className="table-cell name-cell">{vendor.name}</td>
                  <td className="table-cell">
                    <span className="category-cell">{vendor.category}</span>
                  </td>
                  <td className="table-cell">{vendor.regDate}</td>
                  <td className="table-cell">
                    <div className={`status-badge ${
                      vendor.status === 'Verified' ? 'status-verified' :
                      vendor.status === 'Pending' ? 'status-pending' :
                      'status-suspended'
                    }`}>
                      {vendor.status === 'Verified' && <BadgeCheck size={14} />}
                      {vendor.status === 'Pending' && <Clock size={14} />}
                      {vendor.status === 'Suspended' && <XCircle size={14} />}
                      {vendor.status}
                    </div>
                  </td>
                  <td className="table-cell">
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {vendor.status === 'Pending' && (
                        <button
                          onClick={() => handleStatusChange(vendor.id, 'Verified')}
                          style={{
                            background: '#10b981',
                            color: 'white',
                            border: 'none',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '0.25rem',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            fontWeight: '500'
                          }}
                        >
                          Approve
                        </button>
                      )}
                      {vendor.status === 'Verified' && (
                        <button
                          onClick={() => handleStatusChange(vendor.id, 'Suspended')}
                          style={{
                            background: '#f59e0b',
                            color: 'white',
                            border: 'none',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '0.25rem',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            fontWeight: '500'
                          }}
                        >
                          Suspend
                        </button>
                      )}
                      {vendor.status === 'Suspended' && (
                        <button
                          onClick={() => handleStatusChange(vendor.id, 'Verified')}
                          style={{
                            background: '#3b82f6',
                            color: 'white',
                            border: 'none',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '0.25rem',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            fontWeight: '500'
                          }}
                        >
                          Reactivate
                        </button>
                      )}
                      <button
                        onClick={() => navigate(`/vendors/${vendor.id}`)}
                        style={{
                          background: '#6b7280',
                          color: 'white',
                          border: 'none',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '0.25rem',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                          fontWeight: '500'
                        }}
                      >
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Stats Cards */}
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-content">
              <div className="stat-icon stat-icon-verified">
                <Shield size={20} />
              </div>
              <div>
                <p className="stat-label">Verified Vendors</p>
                <p className="stat-value">{vendors.filter(v => v.status === 'Verified').length}</p>
                <p className="stat-trend text-green-600">↑ {Math.round(vendors.filter(v => v.status === 'Verified').length / vendors.length * 100)}% of total</p>
              </div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-content">
              <div className="stat-icon stat-icon-pending">
                <Clock size={20} />
              </div>
              <div>
                <p className="stat-label">Pending Verification</p>
                <p className="stat-value">{vendors.filter(v => v.status === 'Pending').length}</p>
                <p className="stat-trend text-yellow-600">↓ {Math.round(vendors.filter(v => v.status === 'Pending').length / vendors.length * 100)}% of total</p>
              </div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-content">
              <div className="stat-icon stat-icon-suspended">
                <XCircle size={20} />
              </div>
              <div>
                <p className="stat-label">Suspended Vendors</p>
                <p className="stat-value">{vendors.filter(v => v.status === 'Suspended').length}</p>
                <p className="stat-trend text-red-600">↑ {Math.round(vendors.filter(v => v.status === 'Suspended').length / vendors.length * 100)}% of total</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* New Vendor Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}> {/* Prevent clicks inside modal from closing it */}
            <div className="modal-header">
              <h3 className="modal-title">Add New Vendor</h3>
              <button onClick={handleCloseModal} className="modal-close-btn">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAddVendor}>
              <div className="form-group">
                <label htmlFor="companyName" className="form-label">Company Name</label>
                <input
                  type="text"
                  id="companyName"
                  name="name"
                  value={newVendorData.name}
                  onChange={handleInputChange}
                  className="form-input-modal"
                  placeholder="e.g., Global Logistics Corp"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="category" className="form-label">Category</label>
                <input
                  type="text"
                  id="category"
                  name="category"
                  value={newVendorData.category}
                  onChange={handleInputChange}
                  className="form-input-modal"
                  placeholder="e.g., Logistics, IT Services"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="status" className="form-label">Status</label>
                <select
                  id="status"
                  name="status"
                  value={newVendorData.status}
                  onChange={handleInputChange}
                  className="form-select-modal"
                >
                  <option value="Pending">Pending</option>
                  <option value="Verified">Verified</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={handleCloseModal} className="btn-cancel">
                  Cancel
                </button>
                <button type="submit" className="btn-add">
                  Add Vendor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}