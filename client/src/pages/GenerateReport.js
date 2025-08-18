import { FileText, Download, Printer, Calendar } from 'lucide-react';

export default function Reports() {
  const reportCategories = [
    {
      name: 'Procurement Reports',
      reports: [
        { name: 'Monthly Procurement Summary', format: 'PDF', date: 'Aug 2023' },
        { name: 'Annual Procurement Plan', format: 'Excel', date: '2023' },
        { name: 'Emergency Procurements', format: 'PDF', date: 'Jul 2023' }
      ]
    },
    {
      name: 'Financial Reports',
      reports: [
        { name: 'Quarterly Expenditure', format: 'Excel', date: 'Q2 2023' },
        { name: 'Contract Awards Summary', format: 'PDF', date: 'Jul 2023' },
        { name: 'Vendor Payments', format: 'Excel', date: 'Jun 2023' }
      ]
    },
    {
      name: 'Compliance Reports',
      reports: [
        { name: 'PPA Compliance Audit', format: 'PDF', date: 'May 2023' },
        { name: 'Due Process Certification', format: 'PDF', date: 'Apr 2023' },
        { name: 'Vendor Performance', format: 'PDF', date: 'Mar 2023' }
      ]
    }
  ];

  return (
    <>
      {/* This <style jsx> block contains all the CSS for your component */}
      <style jsx>{`
        .reports-container {
          min-height: 100vh;
          background-color: #f3f4f6; /* A light grey background */
          padding: 2rem; /* Generous padding around the content */
          font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
        }

        .header-section {
          margin-bottom: 2.5rem; /* Space below the main heading */
        }

        .header-title {
          font-size: 2.25rem; /* Large, bold title */
          font-weight: 800;
          color: #1f2937; /* Dark text for prominence */
          margin-bottom: 0.75rem;
        }

        .header-subtitle {
          font-size: 1.125rem; /* Slightly smaller, descriptive text */
          color: #4b5563; /* Muted grey for supporting text */
        }

        .report-categories-section {
          display: flex;
          flex-direction: column;
          gap: 2rem; /* Space between report category cards */
        }

        .report-card {
          background-color: #ffffff; /* White background for cards */
          border-radius: 0.75rem; /* Rounded corners */
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); /* Soft shadow for depth */
          border: 1px solid #e5e7eb; /* Subtle border */
          overflow: hidden; /* Ensures content respects border-radius */
          transition: transform 0.3s ease-in-out; /* Smooth transition for hover effect */
        }

        .report-card:hover {
          transform: scale(1.005); /* Slight lift effect on hover */
        }

        .category-header {
          background-image: linear-gradient(to right, #2563eb, #1d4ed8); /* Blue gradient header */
          padding: 1rem 1.75rem; /* Padding inside the header */
          border-bottom: 1px solid #1e40af; /* Darker blue line below header */
        }

        .category-title {
          font-weight: 600;
          font-size: 1.25rem;
          color: #ffffff; /* White text for header */
        }

        .reports-list {
          display: flex;
          flex-direction: column;
        }

        .reports-list > div {
          border-bottom: 1px solid #e5e7eb; /* Divider line between report items */
        }

        .reports-list > div:last-child {
          border-bottom: none; /* No border for the last item in a category */
        }

        .report-item {
          padding: 1.25rem 1.75rem;
          transition: background-color 0.2s ease-in-out;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative; /* Needed for the hover-reveal effect on actions */
        }

        .report-item:hover {
          background-color: #eff6ff; /* Light blue background on hover */
        }

        .report-name {
          font-weight: 500;
          font-size: 1.125rem;
          color: #1f2937;
        }

        .report-details {
          display: flex;
          align-items: center;
          margin-top: 0.5rem;
          font-size: 0.875rem;
          color: #6b7280;
        }

        .report-details span {
          display: flex;
          align-items: center;
          margin-right: 1.5rem; /* Space between format and date */
        }

        .report-details span:last-child {
          margin-right: 0;
        }

        .report-details svg {
          margin-right: 0.5rem;
          color: #3b82f6; /* Blue icon color */
        }

        .report-actions {
          display: flex;
          gap: 0.75rem; /* Space between action buttons */
          opacity: 0; /* Hidden by default */
          transition: opacity 0.2s ease-in-out; /* Smooth reveal transition */
        }

        .report-item:hover .report-actions {
          opacity: 1; /* Visible on hover */
        }

        .action-button {
          padding: 0.5rem;
          color: #4b5563;
          border-radius: 9999px; /* Fully rounded buttons */
          transition: all 0.2s ease-in-out;
          outline: none; /* Remove default focus outline */
          border: none; /* Ensure no default button border */
          background: none; /* Ensure no default button background */
          cursor: pointer; /* Indicate interactivity */
        }

        .action-button:hover {
          color: #1d4ed8;
          background-color: #dbeafe; /* Light blue background on hover */
        }

        .action-button:focus {
          box-shadow: 0 0 0 2px #3b82f6; /* Blue focus ring for accessibility */
        }

        .generate-report-section {
          background-color: #ffffff;
          padding: 2rem;
          border-radius: 0.75rem;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border: 1px solid #e5e7eb;
          margin-top: 3rem; /* Space above the generation form */
        }

        .generate-report-title {
          font-weight: 700;
          font-size: 1.5rem;
          color: #1f2937;
          margin-bottom: 1.5rem;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr; /* Single column by default */
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        @media (min-width: 768px) { /* On medium screens and larger, use 3 columns */
          .form-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .form-label {
          display: block;
          font-size: 0.875rem;
          font-weight: 500;
          color: #374151;
          margin-bottom: 0.5rem;
        }

        .form-input, .form-select {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          padding: 0.625rem 1rem;
          font-size: 1rem;
          color: #1f2937;
          transition: all 0.2s ease-in-out;
          outline: none;
        }

        .form-input:focus, .form-select:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 2px #3b82f6; /* Blue focus ring */
        }

        .format-options {
          margin-bottom: 2rem;
        }

        .radio-group {
          display: flex;
          gap: 1.5rem; /* Space between radio buttons */
        }

        .radio-label {
          display: inline-flex;
          align-items: center;
          cursor: pointer; /* Indicate clickability */
        }

        .radio-input {
          height: 1.25rem;
          width: 1.25rem;
          color: #2563eb; /* Blue radio button color */
          outline: none;
        }

        .radio-input:focus {
          box-shadow: 0 0 0 2px #3b82f6; /* Blue focus ring for radio */
        }

        .radio-span {
          margin-left: 0.5rem;
          font-size: 1rem;
          color: #1f2937;
        }

        .generate-button {
          background-color: #2563eb;
          color: #ffffff;
          font-weight: 600;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease-in-out;
          outline: none;
          border: none;
          cursor: pointer;
        }

        .generate-button:hover {
          background-color: #1d4ed8; /* Darker blue on hover */
          transform: translateY(-0.125rem); /* Slight lift effect */
        }

        .generate-button:focus {
          box-shadow: 0 0 0 2px #3b82f6, 0 0 0 4px rgba(59, 130, 246, 0.5); /* Enhanced focus ring */
        }
      `}</style>

      <div className="reports-container">
        {/* Page Header */}
        <div className="header-section">
          <h1 className="header-title">Reports Overview</h1>
          <p className="header-subtitle">Access and generate comprehensive procurement and financial reports with ease.</p>
        </div>

        {/* Report Categories Section */}
        <div className="report-categories-section">
          {reportCategories.map((category, index) => (
            <div key={index} className="report-card">
              {/* Category Header */}
              <div className="category-header">
                <h3 className="category-title">{category.name}</h3>
              </div>
              {/* Reports List */}
              <div className="reports-list">
                {category.reports.map((report, idx) => (
                  <div key={idx} className="report-item group"> {/* 'group' class is just a semantic marker here */}
                    <div>
                      <p className="report-name">{report.name}</p>
                      <div className="report-details">
                        <span>
                          <FileText size={16} />
                          {report.format}
                        </span>
                        <span>
                          <Calendar size={16} />
                          {report.date}
                        </span>
                      </div>
                    </div>
                    <div className="report-actions">
                      <button
                        title="Download Report"
                        className="action-button"
                      >
                        <Download size={20} />
                      </button>
                      <button
                        title="Print Report"
                        className="action-button"
                      >
                        <Printer size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Report Generation Section */}
        <div className="generate-report-section">
          <h2 className="generate-report-title">Generate Custom Report</h2>
          <div className="form-grid">
            <div>
              <label htmlFor="report-type" className="form-label">Report Type</label>
              <select
                id="report-type"
                className="form-select"
              >
                <option value="">Select report type</option>
                <option value="procurement-summary">Procurement Summary</option>
                <option value="vendor-analysis">Vendor Analysis</option>
                <option value="financial-overview">Financial Overview</option>
              </select>
            </div>
            <div>
              <label htmlFor="start-date" className="form-label">Start Date</label>
              <input
                type="date"
                id="start-date"
                className="form-input"
              />
            </div>
            <div>
              <label htmlFor="end-date" className="form-label">End Date</label>
              <input
                type="date"
                id="end-date"
                className="form-input"
              />
            </div>
          </div>
          <div className="format-options">
            <label className="form-label">Format</label>
            <div className="radio-group">
              <label className="radio-label">
                <input type="radio" name="format" value="pdf" className="radio-input" defaultChecked />
                <span className="radio-span">PDF</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="format" value="excel" className="radio-input" />
                <span className="radio-span">Excel</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="format" value="csv" className="radio-input" />
                <span className="radio-span">CSV</span>
              </label>
            </div>
          </div>
          <button className="generate-button">
            Generate Report
          </button>
        </div>
      </div>
    </>
  );
}