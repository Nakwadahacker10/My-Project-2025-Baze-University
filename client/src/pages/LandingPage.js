import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, Users, Award, FileText, BarChart2,
  CheckCircle, Phone, Mail, DollarSign, Lock, Eye, Gavel, BookOpen
} from 'lucide-react';
import ZamfaraLogo from '../components/ZamfaraLogo';

function LandingPage() {
  const procurementSteps = [
    { title: 'Advertisement', desc: 'Publicize procurement opportunities in at least two national newspapers for contracts above thresholds.', icon: <Eye style={{color:'#2563eb'}}/> },
    { title: 'Pre-Qualification', desc: 'Screen bidders based on technical and financial criteria (certificates, tax, VAT, experience, etc).', icon: <CheckCircle style={{color:'#16a34a'}}/> },
    { title: 'Invitation to Tender/Bid', desc: 'Issue tender documents to pre-qualified bidders with all requirements.', icon: <FileText style={{color:'#7c3aed'}}/> },
    { title: 'Opening of Tender/Bid', desc: 'Conduct public opening of bids with bidders, civil society, and press present.', icon: <Users style={{color:'#f59e42'}}/> },
    { title: 'Evaluation of Tender/Bid', desc: 'Evaluate technical and financial bids using a Tender Evaluation Committee.', icon: <BarChart2 style={{color:'#f43f5e'}}/> },
    { title: 'Selection of Winner', desc: 'Award contract to the best responsive bidder with the lowest evaluated cost.', icon: <Award style={{color:'#2563eb'}}/> },
    { title: 'Compliance Review', desc: 'Submit contract documents to BPP for compliance review and procurement certificate.', icon: <BookOpen style={{color:'#16a34a'}}/> },
    { title: 'Contract Award', desc: 'Obtain final approval from Governor/State Executive Council for high-value contracts.', icon: <Gavel style={{color:'#7c3aed'}}/> },
    { title: 'Execution and Monitoring', desc: 'Monitor contract implementation, conduct audits and inspections before payment.', icon: <Shield style={{color:'#f59e42'}}/> },
    { title: 'Payment', desc: 'Payments above N5M require co-signing and procurement certificate.', icon: <DollarSign style={{color:'#f43f5e'}}/> },
    { title: 'Transparency Measures', desc: 'Publish details of major contracts and maintain public records.', icon: <Eye style={{color:'#2563eb'}}/> },
    { title: 'Disposal of Public Property', desc: 'Use competitive bidding for disposal of public assets.', icon: <Lock style={{color:'#16a34a'}}/> },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'Inter, sans-serif' }}>
      {/* Header / Hero */}
      <header style={{ background: 'linear-gradient(90deg,#2563eb 0%,#7c3aed 100%)', color: 'white', padding: '2.5rem 0 2rem 0', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <ZamfaraLogo size="large" showText={true} variant="white" />
        </div>
        <p style={{ maxWidth: 600, margin: '0 auto', fontSize: '1.2rem', color: '#e0e7ef' }}>
          Transparent, efficient, and accountable procurement for all Zamfara State government contracts.
        </p>
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/login" style={{ background: 'white', color: '#2563eb', fontWeight: 600, borderRadius: 8, padding: '0.75rem 2rem', textDecoration: 'none', boxShadow: '0 2px 8px #0001' }}>Sign In</Link>
          <Link to="/register" style={{ background: '#7c3aed', color: 'white', fontWeight: 600, borderRadius: 8, padding: '0.75rem 2rem', textDecoration: 'none', boxShadow: '0 2px 8px #0001', border: '2px solid white' }}>Register</Link>
        </div>
      </header>

      {/* 12-Step Procurement Process */}
      <section style={{ maxWidth: 1100, margin: '3rem auto', background: 'white', borderRadius: 16, boxShadow: '0 4px 24px #0001', padding: '2.5rem 1.5rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 700, marginBottom: '2rem', color: '#1e293b' }}>
          Zamfara State Procurement Process
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '2rem' }}>
          {procurementSteps.map((step, idx) => (
            <div key={step.title} style={{ background: '#f1f5f9', borderRadius: 12, padding: '1.5rem 1rem', boxShadow: '0 1px 4px #0001', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', minHeight: 180 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <span style={{ fontSize: 22, fontWeight: 700, color: '#7c3aed', minWidth: 32 }}>{idx + 1}.</span>
                {step.icon}
                <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#1e293b' }}>{step.title}</span>
              </div>
              <div style={{ color: '#334155', fontSize: '1rem', marginLeft: 44 }}>{step.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#1e293b', color: 'white', padding: '2rem 0', textAlign: 'center', marginTop: 40 }}>
        <div style={{ marginBottom: 8 }}>
          <Shield style={{ width: 28, height: 28, color: 'white', verticalAlign: 'middle' }} />
          <span style={{ fontWeight: 700, marginLeft: 8 }}>Zamfara State APMS</span>
        </div>
        <div style={{ color: '#cbd5e1', fontSize: 15, marginBottom: 8 }}>
          Gusau, Zamfara State | <Phone style={{ width: 16, height: 16, verticalAlign: 'middle' }} /> +234 123 456 7890 | <Mail style={{ width: 16, height: 16, verticalAlign: 'middle' }} /> info@zamfara-apms.gov.ng
        </div>
        <div style={{ color: '#64748b', fontSize: 14 }}>&copy; 2024 Zamfara State APMS. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default LandingPage; 