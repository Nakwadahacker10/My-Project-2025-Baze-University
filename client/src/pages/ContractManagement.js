import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import {
  Plus, Search, Filter, Eye, Edit, Download, Calendar, DollarSign, MapPin, 
  Building, Clock, CheckCircle, XCircle, AlertTriangle, FileText, Users, 
  Award, BarChart2, Settings, Bell, Menu, X, TrendingUp, CheckSquare, Briefcase
} from 'lucide-react';

function ContractManagement() {
  const { user, userRole, hasPermission } = useAuth();
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchContracts();
  }, []);

  const fetchContracts = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockContracts = [
        {
          id: 1,
          procurementTitle: "Construction of Primary Healthcare Centers",
          contractor: "ABC Construction Ltd",
          contractValue: 150000000,
          startDate: "2024-01-15",
          endDate: "2024-12-15",
          status: "Active",
          location: "Gusau, Zamfara State",
          awardedDate: "2024-01-10",
          completionPercentage: 65,
          paymentStatus: "Up to date",
          lastPayment: "2024-11-15",
          nextPayment: "2024-12-15",
          contractType: "Fixed Price",
          procurementOfficer: "Alhaji Ibrahim Suleiman"
        },
        {
          id: 2,
          procurementTitle: "Agricultural Equipment Supply",
          contractor: "Green Farms Equipment Ltd",
          contractValue: 75000000,
          startDate: "2024-02-01",
          endDate: "2024-08-01",
          status: "Completed",
          location: "Anka, Zamfara State",
          awardedDate: "2024-01-25",
          completionPercentage: 100,
          paymentStatus: "Completed",
          lastPayment: "2024-08-01",
          nextPayment: null,
          contractType: "Supply",
          procurementOfficer: "Hajiya Fatima Bello"
        },
        {
          id: 3,
          procurementTitle: "Road Rehabilitation Project - Phase 2",
          contractor: "Infrastructure Solutions Ltd",
          contractValue: 320000000,
          startDate: "2024-03-01",
          endDate: "2025-03-01",
          status: "Active",
          location: "Kaura Namoda, Zamfara State",
          awardedDate: "2024-02-20",
          completionPercentage: 35,
          paymentStatus: "Up to date",
          lastPayment: "2024-11-01",
          nextPayment: "2024-12-01",
          contractType: "Fixed Price",
          procurementOfficer: "Engr. Mohammed Yusuf"
        }
      ];

      setContracts(mockContracts);
    } catch (error) {
      console.error('Error fetching contracts:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Active': 'bg-green-100 text-green-800',
      'Completed': 'bg-blue-100 text-blue-800',
      'Suspended': 'bg-yellow-100 text-yellow-800',
      'Terminated': 'bg-red-100 text-red-800',
      'Pending': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPaymentStatusColor = (status) => {
    const colors = {
      'Up to date': 'bg-green-100 text-green-800',
      'Overdue': 'bg-red-100 text-red-800',
      'Completed': 'bg-blue-100 text-blue-800',
      'Pending': 'bg-yellow-100 text-yellow-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getContractTypeIcon = (type) => {
    const icons = {
      'Fixed Price': <Building size={16} />,
      'Supply': <FileText size={16} />,
      'Service': <Users size={16} />,
      'Consultancy': <Award size={16} />
    };
    return icons[type] || <Building size={16} />;
  };

  const filteredContracts = contracts.filter(contract => {
    const matchesSearch = contract.procurementTitle.toLowerCase().includes(search.toLowerCase()) ||
                         contract.contractor.toLowerCase().includes(search.toLowerCase()) ||
                         contract.location.toLowerCase().includes(search.toLowerCase());
    
    const matchesFilter = filter === 'all' || contract.status === filter;
    
    return matchesSearch && matchesFilter;
  });

  const handleViewContract = (id) => {
    navigate(`/government/contracts/${id}`);
  };

  const handleEditContract = (id) => {
    navigate(`/government/contracts/${id}/edit`);
  };

  const handleDownloadContract = (id) => {
    // Download logic here
    console.log('Downloading contract:', id);
  };

  const handleGenerateReport = (id) => {
    navigate(`/government/contracts/${id}/report`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading contracts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-blue-900 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 flex items-center justify-between">
          <h1 className={`font-bold text-xl ${!sidebarOpen && 'hidden'}`}>APMS</h1>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-blue-800 rounded">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-2">
            <div className="flex items-center p-3 rounded-lg hover:bg-blue-800 cursor-pointer">
              <FileText size={20} />
              {sidebarOpen && <span className="ml-3">Procurements</span>}
            </div>
            <div className="flex items-center p-3 rounded-lg hover:bg-blue-800 cursor-pointer">
              <Briefcase size={20} />
              {sidebarOpen && <span className="ml-3">Bids</span>}
            </div>
            <div className="flex items-center p-3 rounded-lg bg-blue-800 cursor-pointer">
              <Award size={20} />
              {sidebarOpen && <span className="ml-3">Contracts</span>}
            </div>
            <div className="flex items-center p-3 rounded-lg hover:bg-blue-800 cursor-pointer">
              <Users size={20} />
              {sidebarOpen && <span className="ml-3">Vendors</span>}
            </div>
            <div className="flex items-center p-3 rounded-lg hover:bg-blue-800 cursor-pointer">
              <BarChart2 size={20} />
              {sidebarOpen && <span className="ml-3">Reports</span>}
            </div>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Contract Management</h1>
              <p className="text-gray-600">Manage awarded contracts and monitor performance</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Download size={20} className="mr-2" />
                Export
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Filters and Search */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search contracts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
                <option value="Suspended">Suspended</option>
                <option value="Terminated">Terminated</option>
                <option value="Pending">Pending</option>
              </select>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter size={20} />
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Award size={24} className="text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Contracts</p>
                  <p className="text-2xl font-bold text-gray-900">{contracts.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle size={24} className="text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Contracts</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {contracts.filter(c => c.status === 'Active').length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <CheckSquare size={24} className="text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {contracts.filter(c => c.status === 'Completed').length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <DollarSign size={24} className="text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Value</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ₦{(contracts.reduce((sum, c) => sum + c.contractValue, 0) / 1000000000).toFixed(1)}B
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contracts Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">All Contracts</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contract Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contractor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Value
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Progress
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Payment
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredContracts.map((contract) => (
                    <tr key={contract.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{contract.procurementTitle}</div>
                          <div className="text-sm text-gray-500">{contract.location}</div>
                          <div className="flex items-center mt-1">
                            {getContractTypeIcon(contract.contractType)}
                            <span className="ml-1 text-xs text-gray-500">{contract.contractType}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{contract.contractor}</div>
                        <div className="text-sm text-gray-500">Awarded: {contract.awardedDate}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">₦{(contract.contractValue / 1000000).toFixed(1)}M</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(contract.status)}`}>
                          {contract.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${contract.completionPercentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-900">{contract.completionPercentage}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <span className={`px-2 py-1 text-xs rounded-full ${getPaymentStatusColor(contract.paymentStatus)}`}>
                            {contract.paymentStatus}
                          </span>
                          {contract.nextPayment && (
                            <div className="text-xs text-gray-500 mt-1">Next: {contract.nextPayment}</div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleViewContract(contract.id)}
                            className="text-blue-600 hover:text-blue-900"
                            title="View Contract"
                          >
                            <Eye size={16} />
                          </button>
                          {hasPermission('contracts', 'update') && (
                            <button
                              onClick={() => handleEditContract(contract.id)}
                              className="text-green-600 hover:text-green-900"
                              title="Edit Contract"
                            >
                              <Edit size={16} />
                            </button>
                          )}
                          <button
                            onClick={() => handleDownloadContract(contract.id)}
                            className="text-purple-600 hover:text-purple-900"
                            title="Download Contract"
                          >
                            <Download size={16} />
                          </button>
                          <button
                            onClick={() => handleGenerateReport(contract.id)}
                            className="text-orange-600 hover:text-orange-900"
                            title="Generate Report"
                          >
                            <BarChart2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default ContractManagement; 