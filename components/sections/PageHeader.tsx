import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="page-title dark-background" style={{
      padding: '60px 0 40px 0',
      minHeight: '30vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#1e40af'
    }}>
      <div className="container">
        <h1 style={{
          fontSize: '48px',
          fontWeight: 700,
          color: '#fff',
          marginBottom: subtitle ? '10px' : 0
        }}>{title}</h1>
        {subtitle && (
          <p style={{
            fontSize: '18px',
            color: 'rgba(255, 255, 255, 0.8)',
            margin: 0
          }}>{subtitle}</p>
        )}
      </div>
    </section>
  );
}

