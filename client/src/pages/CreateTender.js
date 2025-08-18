import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import {
  ArrowLeft, Save, Send, Eye, FileText, Calendar, 
  DollarSign, MapPin, Users, CheckCircle, AlertCircle,
  Upload, Trash2, Plus, Info
} from 'lucide-react';

const CreateTender = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    // Basic Information
    title: '',
    description: '',
    category: '',
    procurementType: 'Open Competitive Bidding',
    
    // Financial Information
    estimatedBudget: '',
    currency: 'NGN',
    
    // Location and Timeline
    projectLocation: '',
    localGovernmentArea: '',
    preBidMeetingDate: '',
    bidSubmissionDeadline: '',
    bidOpeningDate: '',
    
    // Technical Information
    technicalSpecifications: '',
    
    // Evaluation Criteria
    technicalWeight: 70,
    financialWeight: 30,
    technicalCriteria: [
      { criterion: 'Technical Experience', weight: 25, description: 'Relevant technical experience in similar projects' },
      { criterion: 'Technical Approach', weight: 20, description: 'Methodology and approach to project execution' },
      { criterion: 'Key Personnel', weight: 15, description: 'Qualification and experience of key personnel' },
      { criterion: 'Equipment and Resources', weight: 10, description: 'Availability of required equipment and resources' }
    ]
  });

  const [contractCategory, setContractCategory] = useState('');
  const [approvalChain, setApprovalChain] = useState([]);
  const [requiredDocuments, setRequiredDocuments] = useState([]);
  const [bidSecurity, setBidSecurity] = useState(0);

  // Zamfara State Contract Categories
  const contractCategories = [
    { 
      name: 'Category One - Chief Executive of Parastatals',
      range: 'Up to ₦5,000,000',
      maxAmount: 5000000,
      approvals: ['HOD']
    },
    { 
      name: 'Category Two - Board of a Parastatal/Corporation',
      range: '₦5,000,001 - ₦10,000,000',
      maxAmount: 10000000,
      approvals: ['HOD', 'Director']
    },
    { 
      name: 'Category Three - Permanent Secretary',
      range: '₦10,000,001 - ₦50,000,000',
      maxAmount: 50000000,
      approvals: ['HOD', 'Director', 'Permanent Secretary']
    },
    { 
      name: 'Category Four - SSG/HOS/Commissioner/Head of EMDs',
      range: '₦50,000,001 - ₦100,000,000',
      maxAmount: 100000000,
      approvals: ['HOD', 'Director', 'Permanent Secretary', 'Commissioner']
    },
    { 
      name: 'Category Five - Ministerial Tender Board',
      range: '₦100,000,001 - ₦200,000,000',
      maxAmount: 200000000,
      approvals: ['HOD', 'Director', 'Permanent Secretary', 'Commissioner']
    },
    { 
      name: 'Category Six - Finance and General Purpose Committee (FGPC)',
      range: '₦200,000,001 - ₦500,000,000',
      maxAmount: 500000000,
      approvals: ['HOD', 'Director', 'Permanent Secretary', 'Commissioner', 'FGPC']
    },
    { 
      name: 'Category Seven - State Executive Council (SEC)',
      range: 'Above ₦500,000,000',
      maxAmount: Infinity,
      approvals: ['HOD', 'Director', 'Permanent Secretary', 'Commissioner', 'FGPC', 'SEC']
    }
  ];

  // Categories
  const categories = [
    'Works', 'Goods', 'Services', 'Consultancy', 
    'Healthcare', 'Infrastructure', 'Agriculture', 
    'Energy', 'Education', 'Water & Sanitation', 
    'Transportation', 'Security', 'Information Technology', 
    'Environmental Services'
  ];

  // Procurement Types
  const procurementTypes = [
    'Open Competitive Bidding',
    'Selective Bidding', 
    'Direct Procurement',
    'Emergency Procurement',
    'Restricted Bidding'
  ];

  // Local Government Areas in Zamfara State
  const lgas = [
    'Anka', 'Bakura', 'Birnin Magaji/Kiyaw', 'Bukkuyum', 'Bungudu',
    'Chafe', 'Gummi', 'Gusau', 'Kaura Namoda', 'Maradun',
    'Maru', 'Shinkafi', 'Talata Mafara', 'Tsafe', 'Zurmi'
  ];

  useEffect(() => {
    if (formData.estimatedBudget) {
      const budget = parseFloat(formData.estimatedBudget);
      const category = contractCategories.find(cat => budget <= cat.maxAmount);
      if (category) {
        setContractCategory(category);
        setApprovalChain(category.approvals);
        setBidSecurity(budget * 0.025); // 2.5% bid security
        setRequiredDocuments(getRequiredDocuments(formData.category, budget));
      }
    }
  }, [formData.estimatedBudget, formData.category]);

  const getRequiredDocuments = (category, budget) => {
    const baseDocuments = [
      { name: 'Valid CAC Certificate', mandatory: true, description: 'Certificate of Incorporation' },
      { name: 'Tax Clearance Certificate', mandatory: true, description: 'Current year tax clearance' },
      { name: 'Financial Statement', mandatory: true, description: 'Audited financial statements for last 3 years' },
      { name: 'Bank Reference Letter', mandatory: true, description: 'Letter from bank confirming financial capability' }
    ];

    // Add category-specific documents
    if (category === 'Works' || category === 'Infrastructure') {
      baseDocuments.push(
        { name: 'Engineering License', mandatory: true, description: 'Valid engineering license' },
        { name: 'Equipment Certificate', mandatory: true, description: 'Certificate of equipment ownership' },
        { name: 'Insurance Certificate', mandatory: true, description: 'Comprehensive insurance coverage' }
      );
    }

    if (category === 'Services' || category === 'Consultancy') {
      baseDocuments.push(
        { name: 'Professional License', mandatory: true, description: 'Relevant professional license' },
        { name: 'Experience Certificate', mandatory: true, description: 'Certificate of relevant experience' }
      );
    }

    // Add budget-specific requirements
    if (budget > 100000000) {
      baseDocuments.push(
        { name: 'Affidavit of Disclosure', mandatory: true, description: 'Affidavit disclosing any conflicts of interest' },
        { name: 'Performance Bond', mandatory: true, description: 'Performance bond from recognized bank' }
      );
    }

    return baseDocuments;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTechnicalCriteriaChange = (index, field, value) => {
    const updatedCriteria = [...formData.technicalCriteria];
    updatedCriteria[index] = {
      ...updatedCriteria[index],
      [field]: value
    };
    setFormData(prev => ({
      ...prev,
      technicalCriteria: updatedCriteria
    }));
  };

  const addTechnicalCriterion = () => {
    setFormData(prev => ({
      ...prev,
      technicalCriteria: [
        ...prev.technicalCriteria,
        { criterion: '', weight: 0, description: '' }
      ]
    }));
  };

  const removeTechnicalCriterion = (index) => {
    setFormData(prev => ({
      ...prev,
      technicalCriteria: prev.technicalCriteria.filter((_, i) => i !== index)
    }));
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        return formData.title && formData.description && formData.category && formData.estimatedBudget;
      case 2:
        return formData.projectLocation && formData.localGovernmentArea && formData.bidSubmissionDeadline;
      case 3:
        return formData.technicalSpecifications;
      case 4:
        return formData.technicalCriteria.every(c => c.criterion && c.weight > 0);
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 5));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (action) => {
    setLoading(true);
    try {
      const submitData = {
        ...formData,
        contractCategory: contractCategory.name,
        approvals: approvalChain.map(level => ({ level, required: true })),
        requiredDocuments,
        bidSecurity,
        bidSecurityPercentage: 2.5
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Submitting procurement:', submitData);
      
      if (action === 'save') {
        // Save as draft
        alert('Procurement saved as draft successfully!');
      } else {
        // Submit for approval
        alert('Procurement submitted for approval successfully!');
      }
      
      navigate('/procurement-management');
    } catch (error) {
      console.error('Error submitting procurement:', error);
      alert('Error submitting procurement. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const steps = [
    { number: 1, title: 'Basic Information', description: 'Procurement details and category' },
    { number: 2, title: 'Location & Timeline', description: 'Project location and deadlines' },
    { number: 3, title: 'Technical Specifications', description: 'Technical requirements and scope' },
    { number: 4, title: 'Evaluation Criteria', description: 'Bid evaluation parameters' },
    { number: 5, title: 'Review & Submit', description: 'Review and submit for approval' }
  ];

  return (
    <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '32px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => navigate('/procurement-management')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '8px',
              color: '#6b7280'
            }}
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 style={{
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#1f2937',
              margin: '0 0 8px 0'
            }}>
              Create New Procurement
            </h1>
            <p style={{
              fontSize: '16px',
              color: '#6b7280',
              margin: 0
            }}>
              Create a new procurement following Zamfara State guidelines
            </p>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '32px',
        background: 'white',
        borderRadius: '12px',
        padding: '24px',
        border: '1px solid #e5e7eb'
      }}>
        {steps.map((step, index) => (
          <div key={step.number} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: currentStep >= step.number ? '#3b82f6' : '#e5e7eb',
              color: currentStep >= step.number ? 'white' : '#6b7280',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '16px'
            }}>
              {currentStep > step.number ? <CheckCircle size={20} /> : step.number}
            </div>
            <div>
              <div style={{
                fontSize: '14px',
                fontWeight: '600',
                color: currentStep >= step.number ? '#1f2937' : '#6b7280'
              }}>
                {step.title}
              </div>
              <div style={{
                fontSize: '12px',
                color: '#6b7280'
              }}>
                {step.description}
              </div>
            </div>
            {index < steps.length - 1 && (
              <div style={{
                width: '60px',
                height: '2px',
                background: currentStep > step.number ? '#3b82f6' : '#e5e7eb',
                marginLeft: '12px'
              }} />
            )}
          </div>
        ))}
      </div>

      {/* Contract Category Info */}
      {contractCategory && (
        <div style={{
          background: '#f0f9ff',
          border: '1px solid #0ea5e9',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '24px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <Info size={20} color="#0ea5e9" />
            <h3 style={{ margin: 0, color: '#0ea5e9', fontSize: '18px', fontWeight: '600' }}>
              Contract Category: {contractCategory.name}
            </h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Budget Range</div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>{contractCategory.range}</div>
            </div>
            <div>
              <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Bid Security</div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                {formatCurrency(bidSecurity)} (2.5%)
              </div>
            </div>
            <div>
              <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Approval Chain</div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                {approvalChain.join(' → ')}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Form Content */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '32px',
        border: '1px solid #e5e7eb'
      }}>
        {/* Step 1: Basic Information */}
        {currentStep === 1 && (
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>
              Basic Information
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                  Procurement Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                  placeholder="Enter procurement title"
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                >
                  <option value="">Select category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                  Procurement Type *
                </label>
                <select
                  value={formData.procurementType}
                  onChange={(e) => handleInputChange('procurementType', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                >
                  {procurementTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                  Estimated Budget (₦) *
                </label>
                <input
                  type="number"
                  value={formData.estimatedBudget}
                  onChange={(e) => handleInputChange('estimatedBudget', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                  placeholder="Enter estimated budget"
                />
              </div>
            </div>

            <div style={{ marginTop: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '14px',
                  resize: 'vertical'
                }}
                placeholder="Provide detailed description of the procurement"
              />
            </div>
          </div>
        )}

        {/* Step 2: Location & Timeline */}
        {currentStep === 2 && (
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>
              Location & Timeline
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                  Project Location *
                </label>
                <input
                  type="text"
                  value={formData.projectLocation}
                  onChange={(e) => handleInputChange('projectLocation', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                  placeholder="Enter project location"
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                  Local Government Area *
                </label>
                <select
                  value={formData.localGovernmentArea}
                  onChange={(e) => handleInputChange('localGovernmentArea', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                >
                  <option value="">Select LGA</option>
                  {lgas.map(lga => (
                    <option key={lga} value={lga}>{lga}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                  Pre-Bid Meeting Date
                </label>
                <input
                  type="date"
                  value={formData.preBidMeetingDate}
                  onChange={(e) => handleInputChange('preBidMeetingDate', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                  Bid Submission Deadline *
                </label>
                <input
                  type="date"
                  value={formData.bidSubmissionDeadline}
                  onChange={(e) => handleInputChange('bidSubmissionDeadline', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                  Bid Opening Date *
                </label>
                <input
                  type="date"
                  value={formData.bidOpeningDate}
                  onChange={(e) => handleInputChange('bidOpeningDate', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Technical Specifications */}
        {currentStep === 3 && (
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>
              Technical Specifications
            </h2>
            
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                Technical Specifications *
              </label>
              <textarea
                value={formData.technicalSpecifications}
                onChange={(e) => handleInputChange('technicalSpecifications', e.target.value)}
                rows={8}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '14px',
                  resize: 'vertical'
                }}
                placeholder="Provide detailed technical specifications, requirements, and scope of work..."
              />
            </div>
          </div>
        )}

        {/* Step 4: Evaluation Criteria */}
        {currentStep === 4 && (
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>
              Evaluation Criteria
            </h2>
            
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                    Technical Weight (%)
                  </label>
                  <input
                    type="number"
                    value={formData.technicalWeight}
                    onChange={(e) => handleInputChange('technicalWeight', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                    Financial Weight (%)
                  </label>
                  <input
                    type="number"
                    value={formData.financialWeight}
                    onChange={(e) => handleInputChange('financialWeight', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>Technical Criteria</h3>
                <button
                  onClick={addTechnicalCriterion}
                  style={{
                    background: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Plus size={16} />
                  Add Criterion
                </button>
              </div>

              {formData.technicalCriteria.map((criterion, index) => (
                <div key={index} style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '16px',
                  marginBottom: '16px'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: '16px', alignItems: 'end' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                        Criterion Name
                      </label>
                      <input
                        type="text"
                        value={criterion.criterion}
                        onChange={(e) => handleTechnicalCriteriaChange(index, 'criterion', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          border: '1px solid #e5e7eb',
                          borderRadius: '6px',
                          fontSize: '14px'
                        }}
                        placeholder="e.g., Technical Experience"
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                        Weight (%)
                      </label>
                      <input
                        type="number"
                        value={criterion.weight}
                        onChange={(e) => handleTechnicalCriteriaChange(index, 'weight', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          border: '1px solid #e5e7eb',
                          borderRadius: '6px',
                          fontSize: '14px'
                        }}
                        placeholder="25"
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                        Description
                      </label>
                      <input
                        type="text"
                        value={criterion.description}
                        onChange={(e) => handleTechnicalCriteriaChange(index, 'description', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          border: '1px solid #e5e7eb',
                          borderRadius: '6px',
                          fontSize: '14px'
                        }}
                        placeholder="Brief description"
                      />
                    </div>
                    <button
                      onClick={() => removeTechnicalCriterion(index)}
                      style={{
                        background: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '8px',
                        cursor: 'pointer'
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Review & Submit */}
        {currentStep === 5 && (
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>
              Review & Submit
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
              {/* Basic Information Review */}
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Basic Information</h3>
                <div style={{ background: '#f9fafb', padding: '16px', borderRadius: '8px' }}>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Title</div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>{formData.title}</div>
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Category</div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>{formData.category}</div>
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Budget</div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>{formatCurrency(formData.estimatedBudget)}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Contract Category</div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>{contractCategory?.name}</div>
                  </div>
                </div>
              </div>

              {/* Timeline Review */}
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Timeline</h3>
                <div style={{ background: '#f9fafb', padding: '16px', borderRadius: '8px' }}>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Location</div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>{formData.projectLocation}, {formData.localGovernmentArea}</div>
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Bid Deadline</div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>{formData.bidSubmissionDeadline}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Bid Opening</div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>{formData.bidOpeningDate}</div>
                  </div>
                </div>
              </div>

              {/* Required Documents */}
              <div style={{ gridColumn: 'span 2' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Required Documents</h3>
                <div style={{ background: '#f9fafb', padding: '16px', borderRadius: '8px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '12px' }}>
                    {requiredDocuments.map((doc, index) => (
                      <div key={index} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 12px',
                        background: 'white',
                        borderRadius: '6px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <FileText size={16} color="#6b7280" />
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: '500' }}>{doc.name}</div>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>{doc.description}</div>
                        </div>
                        {doc.mandatory && (
                          <span style={{
                            background: '#ef4444',
                            color: 'white',
                            fontSize: '10px',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            fontWeight: '500'
                          }}>
                            Required
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '32px',
          paddingTop: '24px',
          borderTop: '1px solid #e5e7eb'
        }}>
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            style={{
              background: currentStep === 1 ? '#f3f4f6' : 'white',
              color: currentStep === 1 ? '#9ca3af' : '#374151',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: currentStep === 1 ? 'not-allowed' : 'pointer'
            }}
          >
            Previous
          </button>

          <div style={{ display: 'flex', gap: '12px' }}>
            {currentStep < 5 ? (
              <button
                onClick={nextStep}
                disabled={!validateStep(currentStep)}
                style={{
                  background: !validateStep(currentStep) ? '#f3f4f6' : '#3b82f6',
                  color: !validateStep(currentStep) ? '#9ca3af' : 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 24px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: !validateStep(currentStep) ? 'not-allowed' : 'pointer'
                }}
              >
                Next
              </button>
            ) : (
              <>
                <button
                  onClick={() => handleSubmit('save')}
                  disabled={loading}
                  style={{
                    background: '#6b7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '12px 24px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Save size={16} />
                  Save as Draft
                </button>
                <button
                  onClick={() => handleSubmit('submit')}
                  disabled={loading}
                  style={{
                    background: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '12px 24px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Send size={16} />
                  {loading ? 'Submitting...' : 'Submit for Approval'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTender;