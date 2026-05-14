import React from 'react';
import { Link } from 'react-router-dom';
import './CTA.css';

export default function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta__inner">
          <div className="cta__bg-orb" />
          <div className="cta__content">
            <span className="label cta__eyebrow">Let's build something great</span>
            <h2 className="display-lg cta__headline">
              Let's explore<br />what's next.
            </h2>
            <p className="body-lg cta__sub">
              Whether you're just starting out or ready to evolve, we'd love to hear where you're headed.
            </p>
            <div className="cta__actions">
              <Link to="/contact" className="cta__btn cta__btn--primary">
                Let's collaborate
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link to="/work" className="cta__btn cta__btn--ghost">View our work</Link>
            </div>
          </div>

          {/* Decorative grid */}
          <div className="cta__deco">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="cta__deco-cell" style={{ animationDelay: `${i * .12}s` }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
