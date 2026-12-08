import React from 'react';

export default function Footer({ name }) {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '36px 24px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14,
    }}>
      <img
        src="/favicon-32x32.png"
        alt="Logo"
        style={{
          width: 32,
          height: 32,
          opacity: 0.65,
          cursor: 'pointer',
          transition: 'opacity 0.2s ease, transform 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '1';
          e.currentTarget.style.transform = 'scale(1.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '0.65';
          e.currentTarget.style.transform = 'scale(1)';
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Back to top"
      />
      <p style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-muted)' }}>
        © {new Date().getFullYear()} {name} — built with React & Vite
      </p>
    </footer>
  );
}
