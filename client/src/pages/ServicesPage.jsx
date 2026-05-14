import React from 'react';
import Services from '../components/Services/Services';
import CTA      from '../components/CTA/CTA';
import './Page.css';

export default function ServicesPage() {
  return (
    <main>
      <div className="page-hero container">
        <span className="label">Our capabilities</span>
        <h1 className="display-xl page-hero__title">
          Systems that flex<br />as your future unfolds.
        </h1>
        <p className="body-lg page-hero__sub">
          We bring together strategy, design and technology — everything we do supports and informs the other.
        </p>
      </div>
      <Services />
      <CTA />
    </main>
  );
}
