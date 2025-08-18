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
      <style jsx>{`
        .reports-container {
          min-height: 100vh;
          background-color: #f3f4f6; /* bg-gray-100 */
          padding: 2rem; /* p-8 */
          font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
        }

        .header-section {
          margin-bottom: 2.5rem; /* mb-10 */
        }

        .header-title {
          font-size: 2.25rem; /* text-4xl */
          font-weight: 800; /* font-extrabold */
          color: #1f2937; /* text-gray-900 */
          margin-bottom: 0.75rem; /* mb-3 */
        }

        .header-subtitle {
          font-size: 1.125rem; /* text-lg */
          color: #4b5563; /* text-gray-600 */
        }

        .report-categories-section {
          display: flex;
          flex-direction: column;
          gap: 2rem; /* space-y-8 */
        }

        .report-card {
          background-color: #ffffff; /* bg-white */
          border-radius: 0.75rem; /* rounded-xl */
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); /* shadow-lg */
          border: 1px solid #e5e7eb; /* border border-gray-200 */
          overflow: hidden;
          transition: transform 0.3s ease-in-out; /* transform transition duration-300 */
        }

        .report-card:hover {
          transform: scale(1.005); /* hover:scale-[1.005] */
        }

        .category-header {
          background-image: linear-gradient(to right, #2563eb, #1d4ed8); /* from-blue-600 to-blue-700 */
          padding: 1rem 1.75rem; /* px-7 py-4 */
          border-bottom: 1px solid #1e40af; /* border-b border-blue-800 */
        }

        .category-title {
          font-weight: 600; /* font-semibold */
          font-size: 1.25rem; /* text-xl */
          color: #ffffff; /* text-white */
        }

        .reports-list {
          display: flex;
          flex-direction: column;
          border-top: 1px solid #e5e7eb; /* Added to simulate divide-y, though a direct divide-y in flexbox is simpler with Tailwind */
        }

        .reports-list > div {
          border-bottom: 1px solid #e5e7eb; /* divide-y divide-gray-200 */
        }

        .reports-list > div:last-child {
          border-bottom: none; /* No border for the last item */
        }

        .report-item {
          padding: 1.25rem 1.75rem; /* px-7 py-5 */
          transition: background-color 0.2s ease-in-out; /* transition duration-200 */
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative; /* For group-hover effect */
        }

        .report-item:hover {
          background-color: #eff6ff; /* hover:bg-blue-50 */
        }

        .report-name {
          font-weight: 500; /* font-medium */
          font-size: 1.125rem; /* text-lg */
          color: #1f2937; /* text-gray-800 */
        }

        .report-details {
          display: flex;
          align-items: center;
          margin-top: 0.5rem; /* mt-2 */
          font-size: 0.875rem; /* text-sm */
          color: #6b7280; /* text-gray-500 */
        }

        .report-details span {
          display: flex;
          align-items: center;
          margin-right: 1.5rem; /* mr-6 */
        }

        .report-details span:last-child {
          margin-right: 0;
        }

        .report-details svg {
          margin-right: 0.5rem; /* mr-2 */
          color: #3b82f6; /* text-blue-500 */
        }

        .report-actions {
          display: flex;
          gap: 0.75rem; /* space-x-3 */
          opacity: 0;
          transition: opacity 0.2s ease-in-out; /* transition-opacity duration-200 */
        }

        .report-item:hover .report-actions {
          opacity: 1; /* group-hover:opacity-100 */
        }

        .action-button {
          padding: 0.5rem; /* p-2 */
          color: #4b5563; /* text-gray-600 */
          border-radius: 9999px; /* rounded-full */
          transition: all 0.2s ease-in-out; /* transition duration-200 */
          outline: none;
        }

        .action-button:hover {
          color: #1d4ed8; /* hover:text-blue-700 */
          background-color: #dbeafe; /* hover:bg-blue-100 */
        }

        .action-button:focus {
          box-shadow: 0 0 0 2px #3b82f6; /* focus:ring-2 focus:ring-blue-500 */
        }

        .generate-report-section {
          background-color: #ffffff; /* bg-white */
          padding: 2rem; /* p-8 */
          border-radius: 0.75rem; /* rounded-xl */
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); /* shadow-lg */
          border: 1px solid #e5e7eb; /* border border-gray-200 */
          margin-top: 3rem; /* mt-12 */
        }

        .generate-report-title {
          font-weight: 700; /* font-bold */
          font-size: 1.5rem; /* text-2xl */
          color: #1f2937; /* text-gray-900 */
          margin-bottom: 1.5rem; /* mb-6 */
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr; /* grid-cols-1 */
          gap: 1.5rem; /* gap-6 */
          margin-bottom: 1.5rem; /* mb-6 */
        }

        @media (min-width: 768px) { /* md:grid-cols-3 */
          .form-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .form-label {
          display: block;
          font-size: 0.875rem; /* text-sm */
          font-weight: 500; /* font-medium */
          color: #374151; /* text-gray-700 */
          margin-bottom: 0.5rem; /* mb-2 */
        }

        .form-input, .form-select {
          width: 100%;
          border: 1px solid #d1d5db; /* border border-gray-300 */
          border-radius: 0.5rem; /* rounded-lg */
          padding: 0.625rem 1rem; /* px-4 py-2 */
          font-size: 1rem; /* text-base */
          color: #1f2937; /* text-gray-800 */
          transition: all 0.2s ease-in-out; /* transition duration-200 */
          outline: none;
        }

        .form-input:focus, .form-select:focus {
          border-color: #3b82f6; /* focus:border-blue-500 */
          box-shadow: 0 0 0 2px #3b82f6; /* focus:ring-2 focus:ring-blue-500 */
        }

        .format-options {
          margin-bottom: 2rem; /* mb-8 */
        }

        .radio-label {
          display: inline-flex;
          align-items: center;
          cursor: pointer;
        }

        .radio-label + .radio-label {
          margin-left: 1.5rem; /* space-x-6 */
        }

        .radio-input {
          height: 1.25rem; /* h-5 */
          width: 1.25rem; /* w-5 */
          color: #2563eb; /* text-blue-600 */
          outline: none;
        }

        .radio-input:focus {
          box-shadow: 0 0 0 2px #3b82f6; /* focus:ring-blue-500 */
        }

        .radio-span {
          margin-left: 0.5rem; /* ml-2 */
          font-size: 1rem; /* text-base */
          color: #1f2937; /* text-gray-800 */
        }

        .generate-button {
          background-color: #2563eb; /* bg-blue-600 */
          color: #ffffff; /* text-white */
          font-weight: 600; /* font-semibold */
          padding: 0.75rem 1.5rem; /* px-6 py-3 */
          border-radius: 0.5rem; /* rounded-lg */
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); /* shadow-md */
          transition: all 0.3s ease-in-out; /* transition duration-300 ease-in-out */
          outline: none;
          border: none;
        }

        .generate-button:hover {
          background-color: #1d4ed8; /* hover:bg-blue-700 */
          transform: translateY(-0.125rem); /* hover:-translate-y-0.5 */
        }

        .generate-button:focus {
          box-shadow: 0 0 0 2px #3b82f6, 0 0 0 4px rgba(59, 130, 246, 0.5); /* focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 */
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
                  <div key={idx} className="report-item group">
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
            <div style={{ display: 'flex', gap: '1.5rem' }}> {/* Adjusted for direct CSS gap */}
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