import React from 'react';
import { Link } from 'react-router-dom';
import './Page.css';

export default function NotFound() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', padding: '80px 40px' }}>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '120px', fontWeight: 800, lineHeight: 1, color: 'var(--gray100)', letterSpacing: '-0.04em' }}>404</p>
        <h1 className="display-md" style={{ marginTop: -20, marginBottom: 20 }}>Page not found</h1>
        <p className="body-lg" style={{ color: 'var(--gray700)', marginBottom: 40 }}>The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', background: 'var(--black)', color: 'var(--white)', borderRadius: '100px', fontSize: 15, fontWeight: 500 }}>
          Back to home →
        </Link>
      </div>
    </main>
  );
}
