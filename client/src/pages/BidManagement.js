import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Award, 
  Clock, 
  FileText, 
  Users, 
  DollarSign,
  Send,
  AlertCircle,
  Download,
  Star,
  Calendar,
  Building
} from 'lucide-react';

export default function BidManagement() {
  const navigate = useNavigate();
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedBid, setSelectedBid] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showAwardModal, setShowAwardModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [stats, setStats] = useState({
    totalBids: 0,
    underReview: 0,
    recommended: 0,
    awarded: 0,
    rejected: 0,
    totalValue: 0,
    awardedValue: 0
  });

  // Review form state
  const [reviewForm, setReviewForm] = useState({
    evaluationScore: '',
    evaluationNotes: '',
    isValid: true
  });

  // Award form state
  const [awardForm, setAwardForm] = useState({
    awardDate: new Date().toISOString().split('T')[0],
    contractNumber: '',
    notes: ''
  });

  // Reject form state
  const [rejectForm, setRejectForm] = useState({
    rejectionReason: ''
  });

  // Notification form state
  const [notificationForm, setNotificationForm] = useState({
    notificationType: 'award',
    message: ''
  });

  // Fetch bids from API
  const fetchBids = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/bids');
      const data = await response.json();
      
      if (data.success) {
        setBids(data.data);
      } else {
        setError('Failed to fetch bids');
      }
    } catch (err) {
      setError('Network error while fetching bids');
    } finally {
      setLoading(false);
    }
  };

  // Fetch bid statistics
  const fetchStats = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/bids/stats/overview');
      const data = await response.json();
      
      if (data.success) {
        setStats(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  useEffect(() => {
    fetchBids();
    fetchStats();
  }, []);

  // Filter bids based on search and status
  const filteredBids = bids.filter(bid => {
    const matchesSearch = 
      bid.tenderTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bid.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bid.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || bid.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Handle bid review
  const handleReviewBid = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/bids/${selectedBid.id}/review`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewForm),
      });

      const data = await response.json();
      
      if (data.success) {
        setShowReviewModal(false);
        setSelectedBid(null);
        setReviewForm({ evaluationScore: '', evaluationNotes: '', isValid: true });
        fetchBids();
        fetchStats();
        alert(data.message);
      } else {
        alert('Failed to review bid: ' + data.error);
      }
    } catch (err) {
      alert('Network error while reviewing bid');
    }
  };

  // Handle contract award
  const handleAwardContract = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/bids/${selectedBid.id}/award`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(awardForm),
      });

      const data = await response.json();
      
      if (data.success) {
        setShowAwardModal(false);
        setSelectedBid(null);
        setAwardForm({ awardDate: new Date().toISOString().split('T')[0], contractNumber: '', notes: '' });
        fetchBids();
        fetchStats();
        alert(data.message);
      } else {
        alert('Failed to award contract: ' + data.error);
      }
    } catch (err) {
      alert('Network error while awarding contract');
    }
  };

  // Handle bid rejection
  const handleRejectBid = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/bids/${selectedBid.id}/reject`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(rejectForm),
      });

      const data = await response.json();
      
      if (data.success) {
        setShowRejectModal(false);
        setSelectedBid(null);
        setRejectForm({ rejectionReason: '' });
        fetchBids();
        fetchStats();
        alert(data.message);
      } else {
        alert('Failed to reject bid: ' + data.error);
      }
    } catch (err) {
      alert('Network error while rejecting bid');
    }
  };

  // Handle supplier notification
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
        setNotificationForm({ notificationType: 'award', message: '' });
        alert(data.message);
      } else {
        alert('Failed to send notification: ' + data.error);
      }
    } catch (err) {
      alert('Network error while sending notification');
    }
  };

  // Status badge component
  const StatusBadge = ({ status }) => {
    const statusConfig = {
      'Under Review': { color: 'bg-yellow-100 text-yellow-800', icon: <Clock size={14} /> },
      'Recommended': { color: 'bg-blue-100 text-blue-800', icon: <CheckCircle size={14} /> },
      'Awarded': { color: 'bg-green-100 text-green-800', icon: <Award size={14} /> },
      'Rejected': { color: 'bg-red-100 text-red-800', icon: <XCircle size={14} /> }
    };

    const config = statusConfig[status] || { color: 'bg-gray-100 text-gray-800', icon: null };

    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.icon}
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchBids}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bid Management</h1>
          <p className="text-gray-600">Manage and review submitted bids for procurement contracts</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Bids</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalBids}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Under Review</p>
                <p className="text-2xl font-bold text-gray-900">{stats.underReview}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Awarded</p>
                <p className="text-2xl font-bold text-gray-900">{stats.awarded}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalValue)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search bids by tender title, vendor name, or bid ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="md:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Statuses</option>
                <option value="Under Review">Under Review</option>
                <option value="Recommended">Recommended</option>
                <option value="Awarded">Awarded</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bids Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Bid Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vendor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBids.map((bid) => (
                  <tr key={bid.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{bid.tenderTitle}</div>
                        <div className="text-sm text-gray-500">ID: {bid.id}</div>
                        <div className="text-sm text-gray-500">Submitted: {bid.submissionDate}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{bid.vendorName}</div>
                        <div className="text-sm text-gray-500">{bid.contactEmail}</div>
                        <div className="text-sm text-gray-500">RC: {bid.vendorRegistrationNo}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">
                        {formatCurrency(bid.proposedAmount)}
                      </div>
                      <div className="text-sm text-gray-500">Validity: {bid.bidValidity}</div>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={bid.status} />
                      {bid.evaluationScore && (
                        <div className="text-sm text-gray-500 mt-1">
                          Score: {bid.evaluationScore}/100
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => {
                            setSelectedBid(bid);
                            navigate(`/dashboard/bids/${bid.id}`);
                          }}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </button>
                        
                        {bid.status === 'Under Review' && (
                          <>
                            <button
                              onClick={() => {
                                setSelectedBid(bid);
                                setShowReviewModal(true);
                              }}
                              className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Review
                            </button>
                          </>
                        )}
                        
                        {bid.status === 'Recommended' && (
                          <button
                            onClick={() => {
                              setSelectedBid(bid);
                              setShowAwardModal(true);
                            }}
                            className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                          >
                            <Award className="h-4 w-4 mr-1" />
                            Award
                          </button>
                        )}
                        
                        {(bid.status === 'Awarded' || bid.status === 'Rejected') && (
                          <button
                            onClick={() => {
                              setSelectedBid(bid);
                              setShowNotificationModal(true);
                            }}
                            className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                          >
                            <Send className="h-4 w-4 mr-1" />
                            Notify
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Review Modal */}
        {showReviewModal && selectedBid && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Review Bid</h3>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Evaluation Score (0-100)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={reviewForm.evaluationScore}
                    onChange={(e) => setReviewForm({...reviewForm, evaluationScore: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Evaluation Notes
                  </label>
                  <textarea
                    value={reviewForm.evaluationNotes}
                    onChange={(e) => setReviewForm({...reviewForm, evaluationNotes: e.target.value})}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="mb-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={reviewForm.isValid}
                      onChange={(e) => setReviewForm({...reviewForm, isValid: e.target.checked})}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Bid is valid and compliant</span>
                  </label>
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowReviewModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleReviewBid}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                  >
                    Submit Review
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Award Modal */}
        {showAwardModal && selectedBid && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Award Contract</h3>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Award Date
                  </label>
                  <input
                    type="date"
                    value={awardForm.awardDate}
                    onChange={(e) => setAwardForm({...awardForm, awardDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contract Number
                  </label>
                  <input
                    type="text"
                    value={awardForm.contractNumber}
                    onChange={(e) => setAwardForm({...awardForm, contractNumber: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes
                  </label>
                  <textarea
                    value={awardForm.notes}
                    onChange={(e) => setAwardForm({...awardForm, notes: e.target.value})}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowAwardModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAwardContract}
                    className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700"
                  >
                    Award Contract
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notification Modal */}
        {showNotificationModal && selectedBid && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Notify Supplier</h3>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notification Type
                  </label>
                  <select
                    value={notificationForm.notificationType}
                    onChange={(e) => setNotificationForm({...notificationForm, notificationType: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="award">Contract Award</option>
                    <option value="rejection">Bid Rejection</option>
                    <option value="review">Review Update</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    value={notificationForm.message}
                    onChange={(e) => setNotificationForm({...notificationForm, message: e.target.value})}
                    rows="4"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter notification message..."
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowNotificationModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleNotifySupplier}
                    className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700"
                  >
                    Send Notification
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 