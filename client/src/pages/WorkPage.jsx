import React from 'react';
import Work from '../components/Work/Work';
import CTA  from '../components/CTA/CTA';
import './Page.css';

export default function WorkPage() {
  return (
    <main>
      <div className="page-hero container">
        <span className="label">Selected work</span>
        <h1 className="display-xl page-hero__title">
          Work that<br />moves the needle.
        </h1>
        <p className="body-lg page-hero__sub">
          Every project starts with a strategic question and ends with something that works in the real world.
        </p>
      </div>
      <Work showCta={false} />
      <CTA />
    </main>
  );
}
