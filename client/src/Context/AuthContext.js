import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to login with email and password
  const login = async (email, password) => {
    try {
      console.log('Attempting login with:', { email, password: '***' });
      
      // Try to connect to backend first
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      console.log('Login response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Login successful, user data:', data.user);
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);
        return data.user;
      } else {
        const errorData = await response.json();
        console.error('Login failed with error:', errorData);
        throw new Error(errorData.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw new Error('Login failed. Please check your credentials.');
    }
  };

  // Function to register new user
  const register = async (userData) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        const data = await response.json();
        return data;
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      throw new Error('Registration failed. Please try again.');
    }
  };

  // Function to logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  // Function to get current user from localStorage
  const getCurrentUser = () => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      return JSON.parse(savedUser);
    }
    return null;
  };

  // Check permissions
  const hasPermission = (resource, action) => {
    if (!user) return false;
    
    const permissions = {
      admin: {
        procurements: ['create', 'read', 'update', 'delete', 'manage'],
        bids: ['create', 'read', 'update', 'delete', 'manage'],
        contracts: ['create', 'read', 'update', 'delete', 'manage'],
        users: ['create', 'read', 'update', 'delete', 'manage'],
        reports: ['generate', 'read', 'manage'],
        approvals: ['create', 'read', 'update', 'delete', 'manage']
      },
      procurement_officer: {
        procurements: ['create', 'read', 'update', 'delete', 'publish', 'manage'],
        bids: ['read', 'evaluate', 'recommend'],
        contracts: ['create', 'read', 'update', 'manage'],
        users: ['read'],
        reports: ['generate', 'read'],
        approvals: ['submit', 'read']
      },
      head_of_department: {
        procurements: ['create', 'read', 'update', 'delete', 'publish', 'manage'],
        bids: ['read', 'evaluate', 'recommend'],
        contracts: ['create', 'read', 'update', 'manage'],
        users: ['read'],
        reports: ['generate', 'read'],
        approvals: ['submit', 'read']
      },
      director: {
        procurements: ['create', 'read', 'update', 'delete', 'publish', 'manage'],
        bids: ['read', 'evaluate', 'recommend'],
        contracts: ['create', 'read', 'update', 'manage'],
        users: ['read'],
        reports: ['generate', 'read'],
        approvals: ['submit', 'read']
      },
      permanent_secretary: {
        procurements: ['create', 'read', 'update', 'delete', 'publish', 'manage'],
        bids: ['read', 'evaluate', 'recommend'],
        contracts: ['create', 'read', 'update', 'manage'],
        users: ['read'],
        reports: ['generate', 'read'],
        approvals: ['submit', 'read']
      },
      commissioner: {
        procurements: ['create', 'read', 'update', 'delete', 'publish', 'manage'],
        bids: ['read', 'evaluate', 'recommend'],
        contracts: ['create', 'read', 'update', 'manage'],
        users: ['read'],
        reports: ['generate', 'read'],
        approvals: ['submit', 'read']
      },
      governor: {
        procurements: ['create', 'read', 'update', 'delete', 'publish', 'manage'],
        bids: ['read', 'evaluate', 'recommend'],
        contracts: ['create', 'read', 'update', 'manage'],
        users: ['read'],
        reports: ['generate', 'read'],
        approvals: ['submit', 'read']
      },
      evaluator: {
        procurements: ['read'],
        bids: ['read', 'evaluate', 'score'],
        contracts: ['read'],
        users: ['read'],
        reports: ['read'],
        approvals: ['read']
      },
      auditor: {
        procurements: ['read'],
        bids: ['read', 'evaluate'],
        contracts: ['read'],
        users: ['read'],
        reports: ['read'],
        approvals: ['read']
      },
      legal_officer: {
        procurements: ['read'],
        bids: ['read', 'evaluate'],
        contracts: ['read', 'update'],
        users: ['read'],
        reports: ['read'],
        approvals: ['read']
      },
      supplier: {
        procurements: ['read', 'bid'],
        bids: ['create', 'read', 'update', 'withdraw'],
        contracts: ['read'],
        users: ['read_own'],
        reports: ['read_own'],
        approvals: ['read_own']
      }
    };

    const userPermissions = permissions[user.role];
    if (!userPermissions) return false;

    const resourcePermissions = userPermissions[resource];
    if (!resourcePermissions) return false;

    return resourcePermissions.includes(action);
  };

  // Get user role
  const userRole = user?.role || null;

  useEffect(() => {
    // Check for saved user on app load
    const savedUser = getCurrentUser();
    if (savedUser) {
      setUser(savedUser);
    }
    setLoading(false);
  }, []);

  const value = {
    user,
    userRole,
    loading,
    login,
    register,
    logout,
    hasPermission
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 