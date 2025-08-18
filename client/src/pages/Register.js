import React, { useState } from 'react';
import axios from 'axios'; // Import axios
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, CheckCircle, XCircle } from 'lucide-react'; // Added icons

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    userType: 'supplier', // Default user type
    company: '',
    phone: '',
    address: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    if (errors.server && name !== 'server') setErrors(prev => ({ ...prev, server: '' }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = 'Full name is required.';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address.';
    }
    if (!form.password) {
      newErrors.password = 'Password is required.';
    } else if (form.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.';
    }
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required.';
    if (form.userType === 'supplier') {
      if (!form.company.trim()) newErrors.company = 'Company name is required.';
      if (!form.address.trim()) newErrors.address = 'Business address is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({}); // Clear server errors before submit

    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', form);

      // Assuming backend sends token
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('userRole', form.userType); // Store the role used for registration
      localStorage.setItem('userName', form.name); // Store the user's name

      setSuccess(true);

      setTimeout(() => {
        if (form.userType === 'admin') {
          navigate('/admin-dashboard'); // Changed path to match frontend App.js route
        } else {
          navigate('/supplier-dashboard'); // Changed path to match frontend App.js route
        }
      }, 1000); // Shorter delay for navigation after success

    } catch (err) {
      console.error('Registration error:', err.response ? err.response.data : err.message);
      setErrors(prev => ({
        ...prev,
        server: err.response?.data?.message || 'Registration failed. Please try again.'
      }));
      setSuccess(false); // Ensure success message is not shown on error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logoContainer}>
          <svg width="35" height="35" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={styles.logoSvg}>
            <rect x="0" y="0" width="40" height="40" rx="8" fill="#0047AB"/>
            <path d="M10 20L20 10L30 20L20 30L10 20Z" fill="#FFD700"/>
            <path d="M20 12L28 20H12L20 12Z" fill="#FFFFFF"/>
            <path d="M15 25H25V27H15V25Z" fill="#FFFFFF"/>
          </svg>
          <h1 style={styles.appTitle}>APMS</h1>
        </div>

        <h2 style={styles.heading}>Create Your Account</h2>
        <p style={styles.subtitle}>
          Join the Automated Procurement Management System for Ministry of Works, Zamfara State.
        </p>

        {success ? (
          <div style={styles.successMessage}>
            <CheckCircle size={48} color="#27ae60" style={{ marginBottom: '10px' }} />
            <h3>Registration Successful!</h3>
            <p>Redirecting to your dashboard...</p>
          </div>
        ) : (
          <form onSubmit={handleRegister} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Account Type</label>
              <div style={styles.userTypeToggle}>
                <button
                  type="button"
                  style={{ ...styles.toggleOption, ...(form.userType === 'supplier' ? styles.toggleOptionActive : {}) }}
                  onClick={() => setForm(prev => ({ ...prev, userType: 'supplier' }))}
                >
                  Supplier
                </button>
                <button
                  type="button"
                  style={{ ...styles.toggleOption, ...(form.userType === 'admin' ? styles.toggleOptionActive : {}) }}
                  onClick={() => setForm(prev => ({ ...prev, userType: 'admin' }))}
                >
                  Admin
                </button>
              </div>
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="name" style={styles.label}>Full Name</label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                style={{ ...styles.input, ...(errors.name ? styles.inputError : {}) }}
                autoComplete="name"
              />
              {errors.name && <span style={styles.errorMessage}>{errors.name}</span>}
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="email" style={styles.label}>Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder={form.userType === 'admin' ? 'official@zamfaraworks.gov.ng' : 'your@company.com'}
                style={{ ...styles.input, ...(errors.email ? styles.inputError : {}) }}
                autoComplete="email"
              />
              {errors.email && <span style={styles.errorMessage}>{errors.email}</span>}
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="password" style={styles.label}>Password</label>
              <input
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a password (min 8 characters)"
                style={{ ...styles.input, ...(errors.password ? styles.inputError : {}) }}
                autoComplete="new-password"
              />
              {errors.password && <span style={styles.errorMessage}>{errors.password}</span>}
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="phone" style={styles.label}>Phone Number</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g., 080XXXXXXXX"
                style={{ ...styles.input, ...(errors.phone ? styles.inputError : {}) }}
                autoComplete="tel"
              />
              {errors.phone && <span style={styles.errorMessage}>{errors.phone}</span>}
            </div>

            {form.userType === 'supplier' && (
              <>
                <div style={styles.formGroup}>
                  <label htmlFor="company" style={styles.label}>Company Name</label>
                  <input
                    id="company"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your registered company name"
                    style={{ ...styles.input, ...(errors.company ? styles.inputError : {}) }}
                  />
                  {errors.company && <span style={styles.errorMessage}>{errors.company}</span>}
                </div>

                <div style={styles.formGroup}>
                  <label htmlFor="address" style={styles.label}>Business Address</label>
                  <textarea
                    id="address"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Your full business address"
                    rows="3"
                    style={{ ...styles.input, ...(errors.address ? styles.inputError : {}) }}
                  />
                  {errors.address && <span style={styles.errorMessage}>{errors.address}</span>}
                </div>
              </>
            )}

            {errors.server && (
              <div style={styles.serverError} role="alert">
                <XCircle size={20} color="#dc2626" style={{ marginRight: '8px' }} />
                {errors.server}
              </div>
            )}

            <button type="submit" disabled={isLoading} style={styles.submitButton}>
              {isLoading ? (
                <>
                  <span style={styles.spinner}></span> Registering...
                </>
              ) : (
                <>
                  <UserPlus size={18} style={{ marginRight: '6px' }} /> Register as {form.userType === 'admin' ? 'Admin' : 'Supplier'}
                </>
              )}
            </button>

            <div style={styles.loginPrompt}>
              Already have an account? <Link to="/login" style={styles.loginLink}>Login here</Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#eef2ff', // Light blue background, consistent with login
        fontFamily: "'Inter', sans-serif", // Consistent font
        padding: '1rem',
    },
    card: {
        background: '#fff',
        padding: '35px', // Consistent padding with login
        borderRadius: '10px', // Consistent border radius
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.08)', // Consistent shadow
        width: '360px', // Consistent width with login
        textAlign: 'center',
        border: '1px solid #e2e8f0', // Consistent border
        boxSizing: 'border-box', // Ensure padding/border don't add to width
    },
    logoContainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '20px', // Consistent margin
    },
    logoSvg: {
        marginRight: '10px', // Consistent margin
        borderRadius: '6px', // Consistent border radius
    },
    appTitle: { // Changed from 'title' to 'appTitle' to avoid conflict if needed elsewhere
        fontSize: '26px', // Consistent font size
        fontWeight: '700',
        color: '#0047AB', // Consistent Ministry blue
        letterSpacing: '-0.02em',
        margin: 0, // Ensure no default margin
    },
    heading: {
        fontSize: '24px', // Consistent heading size
        fontWeight: '600',
        color: '#1a202c',
        marginBottom: '10px', // Consistent margin
        textAlign: 'center',
    },
    subtitle: {
        fontSize: '15px', // Consistent font size
        color: '#475569',
        marginBottom: '25px', // Consistent margin
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
    },
    formGroup: {
        marginBottom: '18px', // Consistent spacing between form groups
        textAlign: 'left',
    },
    label: {
        display: 'block',
        fontSize: '14px', // Consistent font size
        fontWeight: '500',
        color: '#334155',
        marginBottom: '6px', // Consistent margin
    },
    input: {
        width: '100%',
        padding: '12px 15px', // Consistent padding
        borderRadius: '6px', // Consistent border radius
        border: '1px solid #cbd5e1', // Consistent border
        fontSize: '15px', // Consistent font size
        boxSizing: 'border-box',
        transition: 'border-color 0.3s, box-shadow 0.3s',
    },
    inputError: {
        borderColor: '#ef4444', // Red border for errors
    },
    errorMessage: {
        color: '#ef4444',
        fontSize: '0.8rem', // Slightly smaller for error messages
        marginTop: '4px', // Small margin above
        display: 'block', // Ensures it's on a new line
    },
    userTypeToggle: {
        display: 'flex',
        gap: '10px', // Reduced gap for compactness
        marginBottom: '8px', // Small margin below toggle
    },
    toggleOption: {
        flex: 1,
        padding: '10px 15px', // Consistent padding
        border: '2px solid #0047AB', // Ministry blue border
        background: 'transparent',
        color: '#0047AB',
        fontWeight: '600',
        borderRadius: '6px', // Consistent border radius
        cursor: 'pointer',
        transition: 'background-color 0.3s ease, color 0.3s ease',
        fontSize: '14px', // Smaller font for toggle
    },
    toggleOptionActive: {
        backgroundColor: '#0047AB',
        color: 'white',
    },
    submitButton: { // Renamed from 'button' to 'submitButton' for clarity
        width: '100%',
        padding: '12px', // Consistent padding
        backgroundColor: '#0047AB', // Consistent Ministry blue
        color: '#fff',
        fontWeight: '600',
        fontSize: '16px', // Consistent font size
        border: 'none',
        borderRadius: '6px', // Consistent border radius
        cursor: 'pointer',
        marginTop: '15px', // Consistent margin
        transition: 'background-color 0.3s, transform 0.2s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    spinner: {
        width: '16px',
        height: '16px',
        border: '3px solid white',
        borderTop: '3px solid #0047AB', // Use Ministry blue for spinner top
        borderRadius: '50%',
        display: 'inline-block',
        animation: 'spin 1s linear infinite',
        marginRight: '8px',
        verticalAlign: 'middle',
    },
    '@keyframes spin': { // Define keyframes directly in style object (will need CSS module or styled-components for real application)
        from: { transform: 'rotate(0deg)' },
        to: { transform: 'rotate(360deg)' },
    },
    loginPrompt: { // Renamed from 'login-prompt'
        marginTop: '20px', // Consistent margin
        fontSize: '13px', // Consistent font size
        textAlign: 'center',
        color: '#64748b',
    },
    loginLink: { // Renamed from 'login-prompt a'
        color: '#0047AB', // Consistent Ministry blue
        textDecoration: 'none',
        fontWeight: '600',
        transition: 'color 0.3s',
    },
    serverError: { // Renamed from 'server-error'
        backgroundColor: '#fef2f2', // Lighter red background
        border: '1px solid #dc2626', // Red border
        color: '#dc2626', // Red text
        fontWeight: '500', // Slightly less bold
        padding: '10px 15px', // Consistent padding
        borderRadius: '6px', // Consistent border radius
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '18px',
        fontSize: '14px', // Consistent font size
    },
    successMessage: { // Renamed from 'success-message'
        textAlign: 'center',
        color: '#059669', // Consistent green
        padding: '20px',
        borderRadius: '10px',
        backgroundColor: '#ecfdf5', // Light green background
        boxShadow: '0 4px 10px rgba(5, 150, 105, 0.1)',
        marginBottom: '20px',
    },
};

export default Register;