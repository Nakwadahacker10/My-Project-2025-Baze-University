import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Users, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Building, 
  Award, 
  FileText,
  Edit,
  Save,
  X,
  ArrowLeft,
  CheckCircle,
  Clock,
  AlertTriangle,
  Shield,
  BarChart3,
  DollarSign
} from 'lucide-react';

const VendorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [message, setMessage] = useState(null);

  // Mock vendor data - create different data for different vendor IDs
  const getMockVendorData = (vendorId) => {
    const vendorData = {
      'V-10045': {
        id: vendorId,
        name: 'ABC Construction Ltd',
        email: 'info@abcconstruction.com',
        phone: '+234 803 123 4567',
        address: '123 Main Street, Gusau, Zamfara State',
        category: 'Construction',
        status: 'Verified',
        regDate: '15 Jan 2022',
        lastActivity: '2 hours ago',
        contactPerson: 'John Doe',
        contactPhone: '+234 803 123 4568',
        website: 'www.abcconstruction.com',
        taxId: 'TAX123456789',
        registrationNumber: 'RC123456',
        description: 'Leading construction company specializing in infrastructure development.',
        capabilities: ['Road Construction', 'Building Construction', 'Infrastructure Development'],
        certifications: ['ISO 9001:2015', 'OHSAS 18001', 'NIS Certificate'],
        financialInfo: {
          annualRevenue: '₦500M',
          creditRating: 'A+',
          bankGuarantee: '₦50M'
        },
        performance: {
          totalBids: 45,
          successfulBids: 23,
          completionRate: '95%',
          averageRating: 4.8
        },
        recentProjects: [
          {
            id: 'P-001',
            name: 'Gusau Road Network Expansion',
            value: '₦120M',
            status: 'Completed',
            completionDate: 'Dec 2023'
          },
          {
            id: 'P-002',
            name: 'State Secretariat Building',
            value: '₦85M',
            status: 'In Progress',
            completionDate: 'Mar 2024'
          }
        ]
      },
      'V-10044': {
        id: vendorId,
        name: 'XYZ Supplies Ltd',
        email: 'contact@xyzsupplies.com',
        phone: '+234 803 987 6543',
        address: '456 Business Avenue, Gusau, Zamfara State',
        category: 'Office Supplies',
        status: 'Verified',
        regDate: '10 Dec 2021',
        lastActivity: '1 day ago',
        contactPerson: 'Sarah Johnson',
        contactPhone: '+234 803 987 6544',
        website: 'www.xyzsupplies.com',
        taxId: 'TAX987654321',
        registrationNumber: 'RC654321',
        description: 'Premium office supplies and equipment provider serving government and private sectors.',
        capabilities: ['Office Equipment', 'Stationery', 'IT Supplies', 'Furniture'],
        certifications: ['ISO 9001:2015', 'NIS Certificate'],
        financialInfo: {
          annualRevenue: '₦200M',
          creditRating: 'A',
          bankGuarantee: '₦20M'
        },
        performance: {
          totalBids: 28,
          successfulBids: 18,
          completionRate: '92%',
          averageRating: 4.6
        },
        recentProjects: [
          {
            id: 'P-003',
            name: 'State Office Equipment Supply',
            value: '₦45M',
            status: 'Completed',
            completionDate: 'Jan 2024'
          }
        ]
      },
      'V-10043': {
        id: vendorId,
        name: 'MediCare Equipment',
        email: 'info@medicare.com',
        phone: '+234 803 555 1234',
        address: '789 Health Street, Gusau, Zamfara State',
        category: 'Medical',
        status: 'Pending',
        regDate: '5 Nov 2022',
        lastActivity: '3 days ago',
        contactPerson: 'Dr. Ahmed Musa',
        contactPhone: '+234 803 555 1235',
        website: 'www.medicare.com',
        taxId: 'TAX555123456',
        registrationNumber: 'RC555123',
        description: 'Specialized medical equipment and supplies provider for healthcare facilities.',
        capabilities: ['Medical Equipment', 'Hospital Supplies', 'Diagnostic Tools'],
        certifications: ['ISO 13485', 'NIS Certificate'],
        financialInfo: {
          annualRevenue: '₦150M',
          creditRating: 'B+',
          bankGuarantee: '₦15M'
        },
        performance: {
          totalBids: 12,
          successfulBids: 8,
          completionRate: '88%',
          averageRating: 4.4
        },
        recentProjects: [
          {
            id: 'P-004',
            name: 'Hospital Equipment Supply',
            value: '₦75M',
            status: 'In Progress',
            completionDate: 'Apr 2024'
          }
        ]
      },
      'V-10042': {
        id: vendorId,
        name: 'GreenTech Solutions',
        email: 'info@greentech.com',
        phone: '+234 803 777 8888',
        address: '321 Eco Street, Gusau, Zamfara State',
        category: 'Environmental',
        status: 'Verified',
        regDate: '25 Jul 2021',
        lastActivity: '5 hours ago',
        contactPerson: 'Fatima Hassan',
        contactPhone: '+234 803 777 8889',
        website: 'www.greentech.com',
        taxId: 'TAX777888999',
        registrationNumber: 'RC777888',
        description: 'Environmental solutions and green technology provider for sustainable development projects.',
        capabilities: ['Solar Energy', 'Waste Management', 'Water Treatment', 'Environmental Consulting'],
        certifications: ['ISO 14001', 'NIS Certificate'],
        financialInfo: {
          annualRevenue: '₦300M',
          creditRating: 'A-',
          bankGuarantee: '₦30M'
        },
        performance: {
          totalBids: 32,
          successfulBids: 25,
          completionRate: '96%',
          averageRating: 4.7
        },
        recentProjects: [
          {
            id: 'P-005',
            name: 'Solar Street Lighting Project',
            value: '₦90M',
            status: 'Completed',
            completionDate: 'Feb 2024'
          }
        ]
      },
      'V-10041': {
        id: vendorId,
        name: 'Urban Developers',
        email: 'contact@urbandevelopers.com',
        phone: '+234 803 444 5555',
        address: '654 City Road, Gusau, Zamfara State',
        category: 'Construction',
        status: 'Suspended',
        regDate: '30 Aug 2020',
        lastActivity: '1 week ago',
        contactPerson: 'Michael Okechukwu',
        contactPhone: '+234 803 444 5556',
        website: 'www.urbandevelopers.com',
        taxId: 'TAX444555666',
        registrationNumber: 'RC444555',
        description: 'Urban development and construction company specializing in residential and commercial projects.',
        capabilities: ['Residential Construction', 'Commercial Buildings', 'Urban Planning'],
        certifications: ['ISO 9001:2015', 'NIS Certificate'],
        financialInfo: {
          annualRevenue: '₦400M',
          creditRating: 'B',
          bankGuarantee: '₦40M'
        },
        performance: {
          totalBids: 38,
          successfulBids: 20,
          completionRate: '78%',
          averageRating: 3.9
        },
        recentProjects: [
          {
            id: 'P-006',
            name: 'Residential Complex Development',
            value: '₦150M',
            status: 'On Hold',
            completionDate: 'Jun 2024'
          }
        ]
      }
    };

    return vendorData[vendorId] || {
      id: vendorId,
      name: 'Unknown Vendor',
      email: 'info@unknown.com',
      phone: '+234 000 000 0000',
      address: 'Address not available',
      category: 'Unknown',
      status: 'Pending',
      regDate: 'Unknown',
      lastActivity: 'Unknown',
      contactPerson: 'Unknown',
      contactPhone: '+234 000 000 0000',
      website: 'www.unknown.com',
      taxId: 'TAX000000000',
      registrationNumber: 'RC000000',
      description: 'Vendor information not available.',
      capabilities: ['Unknown'],
      certifications: ['Unknown'],
      financialInfo: {
        annualRevenue: '₦0',
        creditRating: 'N/A',
        bankGuarantee: '₦0'
      },
      performance: {
        totalBids: 0,
        successfulBids: 0,
        completionRate: '0%',
        averageRating: 0
      },
      recentProjects: []
    };
  };

  const mockVendor = getMockVendorData(id);

  useEffect(() => {
    const fetchVendorDetails = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const vendorData = getMockVendorData(id);
        setVendor(vendorData);
        setEditData(vendorData);
      } catch (error) {
        console.error('Error fetching vendor details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVendorDetails();
  }, [id]);

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(vendor);
  };

  const handleSave = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setVendor(editData);
      setIsEditing(false);
      setMessage({ type: 'success', text: 'Vendor details updated successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update vendor details.' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData(vendor);
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const updatedVendor = { ...vendor, status: newStatus };
      setVendor(updatedVendor);
      setEditData(updatedVendor);
      setMessage({ type: 'success', text: `Vendor status updated to ${newStatus}` });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update vendor status.' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Verified': return '#10b981';
      case 'Pending': return '#f59e0b';
      case 'Suspended': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Verified': return <CheckCircle size={16} />;
      case 'Pending': return <Clock size={16} />;
      case 'Suspended': return <AlertTriangle size={16} />;
      default: return <Shield size={16} />;
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <div style={{ fontSize: '18px', color: '#6b7280' }}>Loading vendor details...</div>
      </div>
    );
  }

  if (!vendor) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <div style={{ fontSize: '18px', color: '#ef4444' }}>Vendor not found</div>
        <button
          onClick={() => navigate('/vendors')}
          style={{
            marginTop: '16px',
            padding: '8px 16px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Back to Vendors
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
          <button
            onClick={() => navigate('/vendors')}
            style={{
              background: 'none',
              border: 'none',
              color: '#6b7280',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <ArrowLeft size={20} />
            Back to Vendors
          </button>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', margin: '0 0 8px 0' }}>
              {vendor.name}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ fontSize: '16px', color: '#6b7280' }}>
                {vendor.id} • {vendor.category}
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 8px',
                borderRadius: '6px',
                background: getStatusColor(vendor.status) + '20',
                color: getStatusColor(vendor.status),
                fontSize: '12px',
                fontWeight: '500'
              }}>
                {getStatusIcon(vendor.status)}
                {vendor.status}
              </div>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            {!isEditing ? (
              <>
                <button
                  onClick={handleEdit}
                  style={{
                    background: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Edit size={16} />
                  Edit Details
                </button>
                <select
                  value={vendor.status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  style={{
                    padding: '12px 16px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    background: 'white',
                    cursor: 'pointer'
                  }}
                >
                  <option value="Verified">Verified</option>
                  <option value="Pending">Pending</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  style={{
                    background: '#10b981',
                    color: 'white',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Save size={16} />
                  Save Changes
                </button>
                <button
                  onClick={handleCancel}
                  style={{
                    background: '#6b7280',
                    color: 'white',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <X size={16} />
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div style={{
          padding: '16px',
          marginBottom: '24px',
          borderRadius: '12px',
          backgroundColor: message.type === 'success' ? '#d1fae5' : '#fee2e2',
          color: message.type === 'success' ? '#065f46' : '#991b1b',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          {message.type === 'success' ? <CheckCircle size={20} /> : <AlertTriangle size={20} />}
          {message.text}
        </div>
      )}

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
        {/* Left Column - Main Details */}
        <div>
          {/* Basic Information */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e5e7eb',
            marginBottom: '24px'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
              Basic Information
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                  Company Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({...editData, name: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                ) : (
                  <div style={{ fontSize: '14px', color: '#1f2937', fontWeight: '500' }}>{vendor.name}</div>
                )}
              </div>
              
              <div>
                <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                  Email
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({...editData, email: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                ) : (
                  <div style={{ fontSize: '14px', color: '#1f2937' }}>{vendor.email}</div>
                )}
              </div>
              
              <div>
                <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                  Phone
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editData.phone}
                    onChange={(e) => setEditData({...editData, phone: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                ) : (
                  <div style={{ fontSize: '14px', color: '#1f2937' }}>{vendor.phone}</div>
                )}
              </div>
              
              <div>
                <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                  Contact Person
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.contactPerson}
                    onChange={(e) => setEditData({...editData, contactPerson: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                ) : (
                  <div style={{ fontSize: '14px', color: '#1f2937' }}>{vendor.contactPerson}</div>
                )}
              </div>
              
              <div>
                <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                  Website
                </label>
                {isEditing ? (
                  <input
                    type="url"
                    value={editData.website}
                    onChange={(e) => setEditData({...editData, website: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                ) : (
                  <div style={{ fontSize: '14px', color: '#1f2937' }}>{vendor.website}</div>
                )}
              </div>
              
              <div>
                <label style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', display: 'block' }}>
                  Address
                </label>
                {isEditing ? (
                  <textarea
                    value={editData.address}
                    onChange={(e) => setEditData({...editData, address: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      minHeight: '60px',
                      resize: 'vertical'
                    }}
                  />
                ) : (
                  <div style={{ fontSize: '14px', color: '#1f2937' }}>{vendor.address}</div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e5e7eb',
            marginBottom: '24px'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
              Company Description
            </h2>
            {isEditing ? (
              <textarea
                value={editData.description}
                onChange={(e) => setEditData({...editData, description: e.target.value})}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '14px',
                  minHeight: '100px',
                  resize: 'vertical'
                }}
              />
            ) : (
              <div style={{ fontSize: '14px', color: '#374151', lineHeight: '1.6' }}>
                {vendor.description}
              </div>
            )}
          </div>

          {/* Capabilities */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e5e7eb',
            marginBottom: '24px'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
              Capabilities
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {vendor.capabilities.map((capability, index) => (
                <span
                  key={index}
                  style={{
                    background: '#f3f4f6',
                    color: '#374151',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '500'
                  }}
                >
                  {capability}
                </span>
              ))}
            </div>
          </div>

          {/* Recent Projects */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e5e7eb'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
              Recent Projects
            </h2>
            <div style={{ display: 'grid', gap: '12px' }}>
              {vendor.recentProjects.map((project) => (
                <div
                  key={project.id}
                  style={{
                    padding: '16px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    background: '#f9fafb'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                      {project.name}
                    </div>
                    <div style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '500',
                      background: project.status === 'Completed' ? '#d1fae5' : '#fef3c7',
                      color: project.status === 'Completed' ? '#065f46' : '#92400e'
                    }}>
                      {project.status}
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#6b7280' }}>
                    <span>Value: {project.value}</span>
                    <span>Completion: {project.completionDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Stats & Additional Info */}
        <div>
          {/* Performance Stats */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e5e7eb',
            marginBottom: '24px'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
              Performance Overview
            </h3>
            <div style={{ display: 'grid', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  background: '#3b82f6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <FileText size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
                    {vendor.performance.totalBids}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Total Bids</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  background: '#10b981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <Award size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
                    {vendor.performance.successfulBids}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Successful Bids</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  background: '#f59e0b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <BarChart3 size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
                    {vendor.performance.completionRate}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Completion Rate</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  background: '#8b5cf6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <DollarSign size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
                    {vendor.performance.averageRating}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Average Rating</div>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Information */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e5e7eb',
            marginBottom: '24px'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
              Financial Information
            </h3>
            <div style={{ display: 'grid', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>Annual Revenue</span>
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                  {vendor.financialInfo.annualRevenue}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>Credit Rating</span>
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                  {vendor.financialInfo.creditRating}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>Bank Guarantee</span>
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                  {vendor.financialInfo.bankGuarantee}
                </span>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', margin: '0 0 16px 0' }}>
              Certifications
            </h3>
            <div style={{ display: 'grid', gap: '8px' }}>
              {vendor.certifications.map((cert, index) => (
                <div
                  key={index}
                  style={{
                    padding: '8px 12px',
                    background: '#f3f4f6',
                    borderRadius: '6px',
                    fontSize: '14px',
                    color: '#374151'
                  }}
                >
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDetails; 