import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to every request if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Dashboard Data Services
export const dashboardService = {
  // Get dashboard statistics for any role
  getStats: async (role) => {
    try {
      const res = await api.get(`/dashboard/stats`, { params: { role } });
      return res.data;
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  },
  // Get recent activities for any role
  getRecentActivities: async (role) => {
    try {
      const res = await api.get(`/dashboard/activities`, { params: { role } });
      return res.data;
    } catch (error) {
      console.error('Error fetching recent activities:', error);
      throw error;
    }
  },
  // Get upcoming deadlines for any role
  getUpcomingDeadlines: async (role) => {
    try {
      const res = await api.get(`/dashboard/deadlines`, { params: { role } });
      return res.data;
    } catch (error) {
      console.error('Error fetching upcoming deadlines:', error);
      throw error;
    }
  },
  // Get procurement data (all roles)
  getProcurements: async (filters = {}) => {
    const res = await api.get(`/procurements`, { params: filters });
    return res.data;
  },
  // Get bids data (all roles)
  getBids: async (filters = {}) => {
    const res = await api.get(`/bids`, { params: filters });
    return res.data;
  },
  // Get vendors data (all roles)
  getVendors: async (filters = {}) => {
    const res = await api.get(`/vendors`, { params: filters });
    return res.data;
  },
  // Get contracts data (all roles)
  getContracts: async (filters = {}) => {
    const res = await api.get(`/contracts`, { params: filters });
    return res.data;
  },
};

// Tender Services
export const tenderService = {
  createTender: async (tenderData) => {
    const res = await api.post('/tenders', tenderData);
    return res.data;
  },
  getTenders: async (filters = {}) => {
    const res = await api.get('/tenders', { params: filters });
    return res.data;
  },
  getTenderById: async (id) => {
    const res = await api.get(`/tenders/${id}`);
    return res.data;
  },
};

// Bid Services
export const bidService = {
  submitBid: async (bidData) => {
    const res = await api.post('/bids', bidData);
    return res.data;
  },
  getBids: async (filters = {}) => {
    const res = await api.get('/bids', { params: filters });
    return res.data;
  },
  getBidById: async (id) => {
    const res = await api.get(`/bids/${id}`);
    return res.data;
  },
};

// Vendor Services
export const vendorService = {
  getVendors: async (filters = {}) => {
    const res = await api.get('/vendors', { params: filters });
    return res.data;
  },
  getVendorById: async (id) => {
    const res = await api.get(`/vendors/${id}`);
    return res.data;
  },
};

// Contract Services
export const contractService = {
  getContracts: async (filters = {}) => {
    const res = await api.get('/contracts', { params: filters });
    return res.data;
  },
  getContractById: async (id) => {
    const res = await api.get(`/contracts/${id}`);
    return res.data;
  },
};

// User Services (for roles, profile, etc.)
export const userService = {
  getCurrentUser: async () => {
    const res = await api.get('/user/me');
    return res.data;
  },
  getRoles: async () => {
    const res = await api.get('/user/roles');
    return res.data;
  },
};

export default api; 