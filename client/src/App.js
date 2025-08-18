import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './Context/AuthContext';
import { ThemeProvider } from './Context/ThemeContext';
import Navbar from './components/navbar';

// Pages
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import GovernmentDashboard from './pages/GovernmentDashboard';
import SupplierDashboard from './pages/SupplierDashboard';
import EvaluatorDashboard from './pages/EvaluatorDashboard';
import CreateTender from './pages/CreateTender';
import Bids from './pages/Bids';
import BidDetails from './pages/BidDetails';
import BidReview from './pages/BidReview';
import ReviewBids from './pages/ReviewBids';
import SupplierTenders from './pages/SupplierTenders';
import SupplierTenderDetails from './pages/SupplierTenderDetails';
import SupplierSubmitBid from './pages/SupplierSubmitBid';
import SupplierMyBids from './pages/SupplierMyBids';
import SupplierViewAward from './pages/SupplierViewAward';
import ProcurementManagement from './pages/ProcurementManagement';
import ContractManagement from './pages/ContractManagement';
import VendorManagement from './pages/VendorManagement';
import Vendors from './pages/Vendors';
import VendorApproval from './pages/VendorApproval';
import VendorDetails from './pages/VendorDetails';
import AccountManagement from './pages/AccountManagement';
import Analytics from './pages/Analytics';
import Reports from './pages/Reports';
import GenerateReport from './pages/GenerateReport';
import SettingsPage from './pages/SettingsPage';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '1.2rem',
        color: '#6b7280'
      }}>
        Loading...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Main App Component
const AppContent = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
        <Navbar />
        <div style={{ paddingTop: '80px' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<HomePage />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            {/* Government Routes */}
            <Route path="/government" element={
              <ProtectedRoute allowedRoles={['procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor', 'evaluator', 'auditor', 'legal_officer', 'government']}>
                <GovernmentDashboard />
              </ProtectedRoute>
            } />
            
            {/* Supplier Routes */}
            <Route path="/supplier" element={
              <ProtectedRoute allowedRoles={['supplier']}>
                <SupplierDashboard />
              </ProtectedRoute>
            } />
            
            {/* Evaluator Routes */}
            <Route path="/evaluator" element={
              <ProtectedRoute allowedRoles={['evaluator']}>
                <EvaluatorDashboard />
              </ProtectedRoute>
            } />
            
            {/* Common Routes */}
            <Route path="/create-tender" element={
              <ProtectedRoute allowedRoles={['admin', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor', 'government']}>
                <CreateTender />
              </ProtectedRoute>
            } />
            
            <Route path="/bids" element={
              <ProtectedRoute allowedRoles={['admin', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor', 'evaluator', 'auditor', 'legal_officer', 'government']}>
                <Bids />
              </ProtectedRoute>
            } />
            
            <Route path="/bid/:id" element={
              <ProtectedRoute allowedRoles={['admin', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor', 'evaluator', 'auditor', 'legal_officer', 'government']}>
                <BidDetails />
              </ProtectedRoute>
            } />
            
            <Route path="/bid-review/:id" element={
              <ProtectedRoute allowedRoles={['admin', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor', 'evaluator', 'auditor', 'legal_officer', 'government']}>
                <BidReview />
              </ProtectedRoute>
            } />
            
            <Route path="/review-bids" element={
              <ProtectedRoute allowedRoles={['admin', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor', 'evaluator', 'auditor', 'legal_officer', 'government']}>
                <ReviewBids />
              </ProtectedRoute>
            } />
            
            {/* Supplier Specific Routes */}
            <Route path="/supplier/tenders" element={
              <ProtectedRoute allowedRoles={['supplier']}>
                <SupplierTenders />
              </ProtectedRoute>
            } />
            
            <Route path="/supplier/tender/:id" element={
              <ProtectedRoute allowedRoles={['supplier']}>
                <SupplierTenderDetails />
              </ProtectedRoute>
            } />
            
            <Route path="/supplier/submit-bid/:tenderId" element={
              <ProtectedRoute allowedRoles={['supplier']}>
                <SupplierSubmitBid />
              </ProtectedRoute>
            } />
            
            <Route path="/supplier/my-bids" element={
              <ProtectedRoute allowedRoles={['supplier']}>
                <SupplierMyBids />
              </ProtectedRoute>
            } />
            
            <Route path="/supplier/award/:id" element={
              <ProtectedRoute allowedRoles={['supplier']}>
                <SupplierViewAward />
              </ProtectedRoute>
            } />
            
            {/* Management Routes */}
            <Route path="/procurement-management" element={
              <ProtectedRoute allowedRoles={['admin', 'government', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor']}>
                <ProcurementManagement />
              </ProtectedRoute>
            } />
            
            <Route path="/procurements" element={
              <ProtectedRoute allowedRoles={['admin', 'government', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor']}>
                <ProcurementManagement />
              </ProtectedRoute>
            } />
            
            <Route path="/tender/:id" element={
              <ProtectedRoute allowedRoles={['admin', 'government', 'supplier', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor']}>
                <BidDetails />
              </ProtectedRoute>
            } />
            
            <Route path="/contract-management" element={
              <ProtectedRoute allowedRoles={['admin', 'government', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor']}>
                <ContractManagement />
              </ProtectedRoute>
            } />
            
            <Route path="/vendor-management" element={
              <ProtectedRoute allowedRoles={['admin', 'government', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor']}>
                <VendorManagement />
              </ProtectedRoute>
            } />
            
            <Route path="/vendors" element={
              <ProtectedRoute allowedRoles={['admin', 'government', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor']}>
                <Vendors />
              </ProtectedRoute>
            } />
            
            <Route path="/vendor-approval" element={
              <ProtectedRoute allowedRoles={['admin', 'government', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor']}>
                <VendorApproval />
              </ProtectedRoute>
            } />
            
            <Route path="/vendors/:id" element={
              <ProtectedRoute allowedRoles={['admin', 'government', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor']}>
                <VendorDetails />
              </ProtectedRoute>
            } />
            
            <Route path="/account-management" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AccountManagement />
              </ProtectedRoute>
            } />
            
            {/* Analytics and Reports */}
            <Route path="/analytics" element={
              <ProtectedRoute allowedRoles={['admin', 'government', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor']}>
                <Analytics />
              </ProtectedRoute>
            } />
            
            <Route path="/reports" element={
              <ProtectedRoute allowedRoles={['admin', 'government', 'evaluator', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor']}>
                <Reports />
              </ProtectedRoute>
            } />
            
            <Route path="/generate-report" element={
              <ProtectedRoute allowedRoles={['admin', 'government', 'procurement_officer', 'head_of_department', 'director', 'permanent_secretary', 'commissioner', 'governor']}>
                <GenerateReport />
              </ProtectedRoute>
            } />
            
            {/* Settings */}
            <Route path="/settings" element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            } />
            
            {/* Catch all */}
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

// Main App with Providers
const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;