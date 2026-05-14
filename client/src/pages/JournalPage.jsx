import React from 'react';
import Journal from '../components/Journal/Journal';
import CTA     from '../components/CTA/CTA';
import './Page.css';

export default function JournalPage() {
  return (
    <main>
      <div className="page-hero container">
        <span className="label">Journal</span>
        <h1 className="display-xl page-hero__title">
          News, insights,<br />and things we're obsessing over.
        </h1>
        <p className="body-lg page-hero__sub">
          Thoughts on strategy, design, and building things that last.
        </p>
      </div>
      <Journal showHeader={false} limit={8} />
      <CTA />
    </main>
  );
}
