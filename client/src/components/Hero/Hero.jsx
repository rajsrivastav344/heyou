import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.play().catch(() => {});
  }, []);

  return (
    <section className="hero">
      {/* Background ambient video / gradient */}
      <div className="hero__bg">
        <div className="hero__bg-orb hero__bg-orb--1" />
        <div className="hero__bg-orb hero__bg-orb--2" />
        <div className="hero__grain" />
      </div>

      <div className="hero__inner container">
        {/* Eyebrow */}
        <div className="hero__eyebrow fade-up fade-up-d1">
          <span className="hero__dot" />
          <span className="label">Digital Agency — Est. 2012</span>
        </div>

        {/* Headline */}
        <h1 className="hero__headline display-xl fade-up fade-up-d2">
          Partners in your<br />
          <span className="hero__headline--em">digital journey.</span>
        </h1>

        {/* Sub */}
        <p className="hero__sub body-lg fade-up fade-up-d3">
          Heyou creates the digital systems brilliant companies are built on.
          From strategy and identity, to web and product design — systems
          that work today and adapt to wherever your business goes next.
        </p>

        {/* Actions */}
        <div className="hero__actions fade-up fade-up-d4">
          <Link to="/work" className="hero__btn hero__btn--primary">
            Explore our work
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <Link to="/contact" className="hero__btn hero__btn--ghost">Let's collaborate</Link>
        </div>

        {/* Stats strip */}
        <div className="hero__stats fade-up fade-up-d4">
          {[
            { value: '13+', label: 'Years of craft' },
            { value: '200+', label: 'Projects shipped' },
            { value: '40+', label: 'Global clients' },
            { value: '27%', label: 'Avg. conversion lift' },
          ].map(stat => (
            <div key={stat.label} className="hero__stat">
              <span className="hero__stat-value">{stat.value}</span>
              <span className="hero__stat-label label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span className="label">Scroll</span>
      </div>
    </section>
  );
}
