import React, { useState } from 'react';

function ZamfaraLogo({ size = 'medium', showText = true, variant = 'default', className = '' }) {
  const [imageError, setImageError] = useState(false);
  
  // Using absolute path with PUBLIC_URL and timestamp to force refresh
  const logoUrl = `${process.env.PUBLIC_URL}/zamfara-logo.svg?t=${Date.now()}`;
  
  // Size configurations
  const logoStyles = {
    small: { width: '32px', height: '32px' },
    medium: { width: '48px', height: '48px' },
    large: { width: '64px', height: '64px' },
    xlarge: { width: '120px', height: '120px' },
    xxlarge: { width: '180px', height: '180px' }
  };

  // Color variants for text
  const colors = {
    default: { color: '#1e40af' },
    light: { color: '#ffffff' },
    dark: { color: '#1e293b' }
  };

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    ...colors[variant]
  };

  const imgStyle = {
    ...logoStyles[size],
    objectFit: 'contain',
    display: 'block',
    maxWidth: '100%',
    height: 'auto',
    borderRadius: '50%',
    backgroundColor: '#2B2B2B'
  };

  // Fallback content if image fails to load
  const fallbackStyle = {
    ...logoStyles[size],
    backgroundColor: '#2B2B2B',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#F5F5DC',
    fontWeight: 'bold',
    fontSize: size === 'small' ? '8px' : 
             size === 'medium' ? '12px' : 
             size === 'large' ? '16px' : 
             size === 'xlarge' ? '24px' : '32px'
  };

  return (
    <div className={`zamfara-logo ${className}`} style={containerStyle}>
      {imageError ? (
        <div style={fallbackStyle}>ZS</div>
      ) : (
        <img 
          src={logoUrl} 
          alt="Government of Zamfara State" 
          style={imgStyle}
          onError={(e) => {
            console.error('Failed to load logo:', e.target.src);
            setImageError(true);
          }}
        />
      )}
      {showText && (
        <div className="logo-text" style={{ fontWeight: 600 }}>
          <div>Government of</div>
          <div>Zamfara State</div>
        </div>
      )}
    </div>
  );
}

export default ZamfaraLogo;