import React from 'react';
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useAuth } from '../Context/AuthContext';
import { 
  Settings, User, Mail, Lock, Bell, LogOut, Camera, 
  Shield, Eye, EyeOff, Download, Upload, Trash2,
  Moon, Sun, Smartphone, Monitor, Globe, Key
} from 'lucide-react';

// Base URL for your backend API
const API_BASE_URL = 'http://localhost:5000/api';

function SettingsPage() {
  const { user: authUser, logout, refreshUser } = useAuth();
  const fileInputRef = useRef(null);

  // Enhanced state management
  const [formData, setFormData] = useState({
    name: authUser?.name || '',
    email: authUser?.email || '',
    avatar: authUser?.avatar || '',
    phone: authUser?.phone || '',
    company: authUser?.company || '',
    address: authUser?.address || ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: ''
  });

  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(authUser?.avatar || '');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Messages state
  const [profileMessage, setProfileMessage] = useState(null);
  const [passwordMessage, setPasswordMessage] = useState(null);
  const [notificationsMessage, setNotificationsMessage] = useState(null);

  // Enhanced notifications state
  const [notifications, setNotifications] = useState({
    email: authUser?.notifications?.email || true,
    push: authUser?.notifications?.push || true,
    weeklyDigest: authUser?.notifications?.weeklyDigest || false,
    bidUpdates: authUser?.notifications?.bidUpdates || true,
    contractAwards: authUser?.notifications?.contractAwards || true,
    systemAlerts: authUser?.notifications?.systemAlerts || true
  });

  // New features state
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');
  const [timezone, setTimezone] = useState('Africa/Lagos');
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState(30);

  // Styles object for inline styling
  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    },
    mainContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden'
    },
    header: {
      background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
      color: 'white',
      padding: '30px',
      textAlign: 'center'
    },
    headerTitle: {
      fontSize: '28px',
      fontWeight: '700',
      margin: '0 0 8px 0'
    },
    headerSubtitle: {
      fontSize: '16px',
      opacity: '0.9',
      margin: '0'
    },
    contentWrapper: {
      display: 'flex',
      minHeight: '600px'
    },
    sidebar: {
      width: '280px',
      background: '#f8fafc',
      borderRight: '1px solid #e2e8f0',
      padding: '20px'
    },
    sidebarTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#1e293b',
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    navButton: {
      width: '100%',
      padding: '12px 16px',
      marginBottom: '8px',
      border: 'none',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: 'transparent'
    },
    activeNavButton: {
      background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
      color: 'white',
      boxShadow: '0 4px 12px rgba(30, 64, 175, 0.3)'
    },
    inactiveNavButton: {
      color: '#64748b',
      background: 'transparent'
    },
    logoutButton: {
      width: '100%',
      padding: '12px 16px',
      marginTop: '20px',
      border: 'none',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: '#fef2f2',
      color: '#dc2626'
    },
    mainArea: {
      flex: 1,
      padding: '30px',
      background: 'white'
    },
    tabContent: {
      animation: 'fadeIn 0.3s ease-in-out'
    },
    sectionHeader: {
      marginBottom: '24px'
    },
    sectionTitle: {
      fontSize: '24px',
      fontWeight: '600',
      color: '#1e293b',
      margin: '0 0 8px 0'
    },
    sectionSubtitle: {
      fontSize: '14px',
      color: '#64748b',
      margin: '0'
    },
    message: {
      padding: '12px 16px',
      borderRadius: '8px',
      marginBottom: '20px',
      fontSize: '14px',
      fontWeight: '500'
    },
    successMessage: {
      background: '#f0fdf4',
      color: '#166534',
      border: '1px solid #bbf7d0'
    },
    errorMessage: {
      background: '#fef2f2',
      color: '#dc2626',
      border: '1px solid #fecaca'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    },
    avatarSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      marginBottom: '24px'
    },
    avatarContainer: {
      position: 'relative',
      cursor: 'pointer'
    },
    avatar: {
      width: '100px',
      height: '100px',
      borderRadius: '50%',
      objectFit: 'cover',
      border: '3px solid #e2e8f0',
      transition: 'all 0.2s ease'
    },
    avatarOverlay: {
      position: 'absolute',
      top: '0',
      left: '0',
      right: '0',
      bottom: '0',
      borderRadius: '50%',
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: '0',
      transition: 'opacity 0.2s ease'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151'
    },
    input: {
      padding: '12px 16px',
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      transition: 'all 0.2s ease',
      outline: 'none'
    },
    inputFocus: {
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
    },
    passwordInput: {
      position: 'relative'
    },
    passwordToggle: {
      position: 'absolute',
      right: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: '#6b7280'
    },
    button: {
      padding: '12px 24px',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    primaryButton: {
      background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
      color: 'white',
      boxShadow: '0 4px 12px rgba(30, 64, 175, 0.3)'
    },
    secondaryButton: {
      background: '#f3f4f6',
      color: '#374151',
      border: '1px solid #d1d5db'
    },
    disabledButton: {
      opacity: '0.6',
      cursor: 'not-allowed'
    },
    toggleContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      marginBottom: '12px'
    },
    toggleInfo: {
      flex: 1
    },
    toggleTitle: {
      fontSize: '16px',
      fontWeight: '500',
      color: '#1e293b',
      margin: '0 0 4px 0'
    },
    toggleDescription: {
      fontSize: '14px',
      color: '#64748b',
      margin: '0'
    },
    toggleSwitch: {
      position: 'relative',
      width: '48px',
      height: '24px',
      background: '#d1d5db',
      borderRadius: '12px',
      cursor: 'pointer',
      transition: 'background 0.2s ease'
    },
    toggleSwitchActive: {
      background: '#3b82f6'
    },
    toggleSlider: {
      position: 'absolute',
      top: '2px',
      left: '2px',
      width: '20px',
      height: '20px',
      background: 'white',
      borderRadius: '50%',
      transition: 'transform 0.2s ease',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
    },
    toggleSliderActive: {
      transform: 'translateX(24px)'
    },
    securityCard: {
      background: '#f8fafc',
      border: '1px solid #e2e8f0',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '16px'
    },
    securityCardTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#1e293b',
      margin: '0 0 8px 0',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    securityCardDescription: {
      fontSize: '14px',
      color: '#64748b',
      margin: '0 0 12px 0'
    },
    select: {
      padding: '12px 16px',
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      background: 'white',
      cursor: 'pointer',
      outline: 'none'
    }
  };

  // CSS Animation
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Effect to update formData when authUser changes
  useEffect(() => {
    setFormData({
      name: authUser?.name || '',
      email: authUser?.email || '',
      avatar: authUser?.avatar || '',
      phone: authUser?.phone || '',
      company: authUser?.company || '',
      address: authUser?.address || ''
    });
    setAvatarPreview(authUser?.avatar || '');
    setNotifications({
      email: authUser?.notifications?.email || true,
      push: authUser?.notifications?.push || true,
      weeklyDigest: authUser?.notifications?.weeklyDigest || false,
      bidUpdates: authUser?.notifications?.bidUpdates || true,
      contractAwards: authUser?.notifications?.contractAwards || true,
      systemAlerts: authUser?.notifications?.systemAlerts || true
    });
  }, [authUser]);

  // Event handlers
  const handleProfileChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleAvatarFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setAvatarFile(null);
      setAvatarPreview(authUser?.avatar || '');
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  // API handlers
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setProfileMessage(null);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication token not found. Please log in.');
      }

      const headers = { Authorization: `Bearer ${token}` };
      const updateData = new FormData();

      updateData.append('name', formData.name);
      updateData.append('email', formData.email);
      updateData.append('phone', formData.phone);
      updateData.append('company', formData.company);
      updateData.append('address', formData.address);

      if (avatarFile) {
        updateData.append('avatar', avatarFile);
      }

      const response = await axios.put(`${API_BASE_URL}/users/profile`, updateData, { headers });

      if (refreshUser) {
        refreshUser();
      }
      setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
      setAvatarFile(null);

    } catch (error) {
      console.error('Error updating profile:', error);
      setProfileMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to update profile. Please try again.',
      });
    } finally {
      setIsLoading(false);
      setTimeout(() => setProfileMessage(null), 5000);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setPasswordMessage(null);

    if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      setPasswordMessage({ type: 'error', text: 'New passwords do not match.' });
      return;
    }
    if (passwordData.newPassword.length < 8) {
      setPasswordMessage({ type: 'error', text: 'New password must be at least 8 characters long.' });
      return;
    }

    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication token not found.');
      }

      await axios.put(`${API_BASE_URL}/users/change-password`, passwordData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
      setPasswordMessage({ type: 'success', text: 'Password updated successfully!' });
    } catch (error) {
      console.error('Error updating password:', error);
      setPasswordMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to update password. Please try again.',
      });
    } finally {
      setIsLoading(false);
      setTimeout(() => setPasswordMessage(null), 5000);
    }
  };

  const handleNotificationsUpdate = async () => {
    setIsLoading(true);
    setNotificationsMessage(null);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication token not found.');
      }

      await axios.put(`${API_BASE_URL}/users/notifications`, notifications, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (refreshUser) {
        refreshUser();
      }
      setNotificationsMessage({ type: 'success', text: 'Notification preferences saved!' });
    } catch (error) {
      console.error('Error saving notification preferences:', error);
      setNotificationsMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to save preferences. Please try again.',
      });
    } finally {
      setIsLoading(false);
      setTimeout(() => setNotificationsMessage(null), 5000);
    }
  };

  // Future enhancement handlers
  const handleExportData = () => {
    const userData = {
      profile: formData,
      preferences: {
        notifications,
        darkMode,
        language,
        timezone
      },
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(userData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apms-user-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // Implement account deletion logic
      console.log('Account deletion requested');
    }
  };

  const renderToggle = (checked, onChange, title, description) => (
    <div style={styles.toggleContainer}>
      <div style={styles.toggleInfo}>
        <div style={styles.toggleTitle}>{title}</div>
        <div style={styles.toggleDescription}>{description}</div>
      </div>
      <div
        style={{
          ...styles.toggleSwitch,
          ...(checked ? styles.toggleSwitchActive : {})
        }}
        onClick={onChange}
      >
        <div
          style={{
            ...styles.toggleSlider,
            ...(checked ? styles.toggleSliderActive : {})
          }}
        />
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.mainContent}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>Account Settings</h1>
          <p style={styles.headerSubtitle}>Manage your profile, security, and preferences</p>
        </div>

        <div style={styles.contentWrapper}>
          {/* Sidebar Navigation */}
          <div style={styles.sidebar}>
            <div style={styles.sidebarTitle}>
              <Settings size={20} />
              Settings
            </div>
            
            <button
              style={{
                ...styles.navButton,
                ...(activeTab === 'profile' ? styles.activeNavButton : styles.inactiveNavButton)
              }}
              onClick={() => setActiveTab('profile')}
            >
              <User size={18} />
              Profile
            </button>
            
            <button
              style={{
                ...styles.navButton,
                ...(activeTab === 'security' ? styles.activeNavButton : styles.inactiveNavButton)
              }}
              onClick={() => setActiveTab('security')}
            >
              <Lock size={18} />
              Security
            </button>
            
            <button
              style={{
                ...styles.navButton,
                ...(activeTab === 'notifications' ? styles.activeNavButton : styles.inactiveNavButton)
              }}
              onClick={() => setActiveTab('notifications')}
            >
              <Bell size={18} />
              Notifications
            </button>

            <button
              style={{
                ...styles.navButton,
                ...(activeTab === 'preferences' ? styles.activeNavButton : styles.inactiveNavButton)
              }}
              onClick={() => setActiveTab('preferences')}
            >
              <Settings size={18} />
              Preferences
            </button>

            <button
              style={styles.logoutButton}
              onClick={logout}
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>

          {/* Main Content Area */}
          <div style={styles.mainArea}>
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div style={styles.tabContent}>
                <div style={styles.sectionHeader}>
                  <h2 style={styles.sectionTitle}>Profile Information</h2>
                  <p style={styles.sectionSubtitle}>Update your personal details and avatar</p>
                </div>

                {profileMessage && (
                  <div style={{
                    ...styles.message,
                    ...(profileMessage.type === 'success' ? styles.successMessage : styles.errorMessage)
                  }}>
                    {profileMessage.text}
                  </div>
                )}

                <form onSubmit={handleProfileUpdate} style={styles.form}>
                  <div style={styles.avatarSection}>
                    <div style={styles.avatarContainer} onClick={triggerFileInput}>
                      <img
                        src={avatarPreview || 'https://via.placeholder.com/100x100?text=ZS'}
                        alt="Avatar"
                        style={styles.avatar}
                        onMouseEnter={(e) => {
                          e.target.nextSibling.style.opacity = '1';
                        }}
                        onMouseLeave={(e) => {
                          e.target.nextSibling.style.opacity = '0';
                        }}
                      />
                      <div style={styles.avatarOverlay}>
                        <Camera size={24} color="white" />
                      </div>
                    </div>
                    <div>
                      <p style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: '500' }}>
                        Profile Picture
                      </p>
                      <p style={{ margin: '0', fontSize: '12px', color: '#64748b' }}>
                        Click to upload a new image (JPG, PNG, max 5MB)
                      </p>
                    </div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={handleAvatarFileChange}
                      style={{ display: 'none' }}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleProfileChange}
                        style={styles.input}
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div style={styles.formGroup}>
                      <label style={styles.label}>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleProfileChange}
                        style={styles.input}
                        placeholder="your@email.com"
                        disabled
                      />
                    </div>

                    <div style={styles.formGroup}>
                      <label style={styles.label}>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleProfileChange}
                        style={styles.input}
                        placeholder="+234 800 000 0000"
                      />
                    </div>

                    <div style={styles.formGroup}>
                      <label style={styles.label}>Company</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleProfileChange}
                        style={styles.input}
                        placeholder="Your company name"
                      />
                    </div>
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Address</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleProfileChange}
                      style={{ ...styles.input, minHeight: '80px', resize: 'vertical' }}
                      placeholder="Enter your address"
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                    <button
                      type="submit"
                      disabled={isLoading}
                      style={{
                        ...styles.button,
                        ...styles.primaryButton,
                        ...(isLoading ? styles.disabledButton : {})
                      }}
                    >
                      {isLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div style={styles.tabContent}>
                <div style={styles.sectionHeader}>
                  <h2 style={styles.sectionTitle}>Security Settings</h2>
                  <p style={styles.sectionSubtitle}>Manage your password and security preferences</p>
                </div>

                {passwordMessage && (
                  <div style={{
                    ...styles.message,
                    ...(passwordMessage.type === 'success' ? styles.successMessage : styles.errorMessage)
                  }}>
                    {passwordMessage.text}
                  </div>
                )}

                <form onSubmit={handlePasswordUpdate} style={styles.form}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Current Password</label>
                    <div style={styles.passwordInput}>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="currentPassword"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        style={styles.input}
                        placeholder="Enter current password"
                        required
                      />
                      <button
                        type="button"
                        style={styles.passwordToggle}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>New Password</label>
                    <div style={styles.passwordInput}>
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        style={styles.input}
                        placeholder="Enter new password"
                        required
                      />
                      <button
                        type="button"
                        style={styles.passwordToggle}
                        onClick={() => setShowNewPassword(!showNewPassword)}
                      >
                        {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Confirm New Password</label>
                    <div style={styles.passwordInput}>
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirmNewPassword"
                        value={passwordData.confirmNewPassword}
                        onChange={handlePasswordChange}
                        style={{
                          ...styles.input,
                          borderColor: passwordData.newPassword && passwordData.newPassword !== passwordData.confirmNewPassword ? '#dc2626' : '#e5e7eb'
                        }}
                        placeholder="Confirm new password"
                        required
                      />
                      <button
                        type="button"
                        style={styles.passwordToggle}
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {passwordData.newPassword && passwordData.newPassword !== passwordData.confirmNewPassword && (
                      <p style={{ color: '#dc2626', fontSize: '12px', margin: '4px 0 0 0' }}>
                        Passwords do not match!
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                    <button
                      type="submit"
                      disabled={isLoading || passwordData.newPassword !== passwordData.confirmNewPassword || !passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmNewPassword}
                      style={{
                        ...styles.button,
                        ...styles.primaryButton,
                        ...(isLoading ? styles.disabledButton : {})
                      }}
                    >
                      {isLoading ? 'Updating...' : 'Update Password'}
                    </button>
                  </div>
                </form>

                {/* Future Security Features */}
                <div style={{ marginTop: '40px' }}>
                  <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#1e293b', marginBottom: '20px' }}>
                    Advanced Security
                  </h3>
                  
                  <div style={styles.securityCard}>
                    <div style={styles.securityCardTitle}>
                      <Shield size={18} />
                      Two-Factor Authentication
                    </div>
                    <div style={styles.securityCardDescription}>
                      Add an extra layer of security to your account with 2FA
                    </div>
                    {renderToggle(twoFactorAuth, () => setTwoFactorAuth(!twoFactorAuth), 'Enable 2FA', 'Secure your account with two-factor authentication')}
                  </div>

                  <div style={styles.securityCard}>
                    <div style={styles.securityCardTitle}>
                      <Key size={18} />
                      Session Management
                    </div>
                    <div style={styles.securityCardDescription}>
                      Control how long your sessions remain active
                    </div>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Session Timeout (minutes)</label>
                      <select
                        value={sessionTimeout}
                        onChange={(e) => setSessionTimeout(Number(e.target.value))}
                        style={styles.select}
                      >
                        <option value={15}>15 minutes</option>
                        <option value={30}>30 minutes</option>
                        <option value={60}>1 hour</option>
                        <option value={120}>2 hours</option>
                        <option value={480}>8 hours</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div style={styles.tabContent}>
                <div style={styles.sectionHeader}>
                  <h2 style={styles.sectionTitle}>Notification Preferences</h2>
                  <p style={styles.sectionSubtitle}>Configure how you receive notifications</p>
                </div>

                {notificationsMessage && (
                  <div style={{
                    ...styles.message,
                    ...(notificationsMessage.type === 'success' ? styles.successMessage : styles.errorMessage)
                  }}>
                    {notificationsMessage.text}
                  </div>
                )}

                <div style={styles.form}>
                  {renderToggle(
                    notifications.email,
                    () => setNotifications({...notifications, email: !notifications.email}),
                    'Email Notifications',
                    'Receive important updates and alerts via email'
                  )}

                  {renderToggle(
                    notifications.push,
                    () => setNotifications({...notifications, push: !notifications.push}),
                    'Push Notifications',
                    'Get instant browser notifications for critical events'
                  )}

                  {renderToggle(
                    notifications.bidUpdates,
                    () => setNotifications({...notifications, bidUpdates: !notifications.bidUpdates}),
                    'Bid Updates',
                    'Notifications about your bid status and evaluations'
                  )}

                  {renderToggle(
                    notifications.contractAwards,
                    () => setNotifications({...notifications, contractAwards: !notifications.contractAwards}),
                    'Contract Awards',
                    'Notifications when contracts are awarded or rejected'
                  )}

                  {renderToggle(
                    notifications.systemAlerts,
                    () => setNotifications({...notifications, systemAlerts: !notifications.systemAlerts}),
                    'System Alerts',
                    'Important system maintenance and security alerts'
                  )}

                  {renderToggle(
                    notifications.weeklyDigest,
                    () => setNotifications({...notifications, weeklyDigest: !notifications.weeklyDigest}),
                    'Weekly Digest',
                    'Receive a weekly summary of activities and insights'
                  )}

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
                    <button
                      type="button"
                      onClick={handleNotificationsUpdate}
                      disabled={isLoading}
                      style={{
                        ...styles.button,
                        ...styles.primaryButton,
                        ...(isLoading ? styles.disabledButton : {})
                      }}
                    >
                      {isLoading ? 'Saving...' : 'Save Preferences'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <div style={styles.tabContent}>
                <div style={styles.sectionHeader}>
                  <h2 style={styles.sectionTitle}>App Preferences</h2>
                  <p style={styles.sectionSubtitle}>Customize your experience</p>
                </div>

                <div style={styles.form}>
                  {renderToggle(
                    darkMode,
                    () => setDarkMode(!darkMode),
                    'Dark Mode',
                    'Switch between light and dark themes'
                  )}

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Language</label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      style={styles.select}
                    >
                      <option value="en">English</option>
                      <option value="ha">Hausa</option>
                      <option value="fr">French</option>
                      <option value="ar">Arabic</option>
                    </select>
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Timezone</label>
                    <select
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      style={styles.select}
                    >
                      <option value="Africa/Lagos">West Africa Time (WAT)</option>
                      <option value="UTC">UTC</option>
                      <option value="America/New_York">Eastern Time</option>
                      <option value="Europe/London">London</option>
                    </select>
                  </div>

                  <div style={{ marginTop: '40px' }}>
                    <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#1e293b', marginBottom: '20px' }}>
                      Data Management
                    </h3>
                    
                    <div style={styles.securityCard}>
                      <div style={styles.securityCardTitle}>
                        <Download size={18} />
                        Export Data
                      </div>
                      <div style={styles.securityCardDescription}>
                        Download a copy of your data for backup or transfer
                      </div>
                      <button
                        onClick={handleExportData}
                        style={{
                          ...styles.button,
                          ...styles.secondaryButton
                        }}
                      >
                        <Download size={16} />
                        Export My Data
                      </button>
                    </div>

                    <div style={styles.securityCard}>
                      <div style={styles.securityCardTitle}>
                        <Trash2 size={18} />
                        Delete Account
                      </div>
                      <div style={styles.securityCardDescription}>
                        Permanently delete your account and all associated data
                      </div>
                      <button
                        onClick={handleDeleteAccount}
                        style={{
                          ...styles.button,
                          background: '#dc2626',
                          color: 'white'
                        }}
                      >
                        <Trash2 size={16} />
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;