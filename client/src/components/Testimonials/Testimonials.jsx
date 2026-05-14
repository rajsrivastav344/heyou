import React, { useState, useEffect, useCallback } from 'react';
import './Testimonials.css';

const TESTIMONIALS = [
  {
    id: 1,
    author: 'Maria Merkulova',
    role: 'Director of Growth Marketing',
    company: 'Nexus AI',
    quote: 'Heyou took us through a complete rebranding from scratch — logos, design system, and website — and has been evolving it with us ever since. Their team is perceptive, dependable, and delivers technical excellence. Having a partner that listens, suggests new directions thoughtfully, and grows with you as the market changes is invaluable.',
    stats: [{ label: 'Projects launched', value: '3' }, { label: 'Partnership', value: '1+ years' }],
  },
  {
    id: 2,
    author: 'Kristen Juven',
    role: 'Head of Brand & Digital Experience',
    company: 'Velo Finance',
    quote: 'Heyou is extremely authentic, and their subject matter expertise speaks for itself. What stands out is their ability to pivot, their effective communication, and their respectful and helpful nature. They talk us through possible scenarios, making the collaboration feel seamless and truly authentic.',
    stats: [{ label: 'Duration', value: '8 months' }, { label: 'Unique assets', value: '300+' }],
  },
  {
    id: 3,
    author: 'Tom Nolan',
    role: 'Head of Product',
    company: 'Lumis Data',
    quote: 'Had the pleasure of partnering with Heyou across multiple organisations over the past 7+ years. Every time they bring passion and a curiosity that has always been able to unlock design solutions that truly deliver results.',
    stats: [{ label: 'Teams collaborated', value: '5' }, { label: 'Partnership', value: '3+ years' }],
  },
  {
    id: 4,
    author: 'Casey Armstrong',
    role: 'Chief Marketing Officer',
    company: 'ShipNow',
    quote: 'The positive feedback from customers and prospective customers on the website was instantaneous. But it was the data on conversion rates that stood out — a 27% lift blended across all traffic sources within the first 30 days.',
    stats: [{ label: 'Raised post-launch', value: '$268M' }, { label: 'Conversion lift', value: '27%' }],
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((idx) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(idx);
      setAnimating(false);
    }, 300);
  }, [animating]);

  // Auto-advance
  useEffect(() => {
    const t = setInterval(() => {
      goTo((active + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(t);
  }, [active, goTo]);

  const t = TESTIMONIALS[active];

  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials__header">
          <span className="label">Client voices</span>
          <div className="testimonials__controls">
            {TESTIMONIALS.map((_, i) => (
              <button key={i}
                className={`testimonials__dot ${i === active ? 'active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className={`testimonials__body ${animating ? 'fade-out' : 'fade-in'}`}>
          {/* Large quote mark */}
          <div className="testimonials__quote-mark">"</div>

          <blockquote className="testimonials__quote">
            {t.quote}
          </blockquote>

          <div className="testimonials__footer">
            <div className="testimonials__author">
              <div className="testimonials__avatar">
                {t.author.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="testimonials__name">{t.author}</p>
                <p className="testimonials__meta">{t.role} — {t.company}</p>
              </div>
            </div>

            <div className="testimonials__stats">
              {t.stats.map(s => (
                <div key={s.label} className="testimonials__stat">
                  <span className="testimonials__stat-val">{s.value}</span>
                  <span className="label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        <div className="testimonials__nav">
          <button className="testimonials__arrow"
            onClick={() => goTo((active - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            aria-label="Previous">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M13 4l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <span className="testimonials__counter label">
            {String(active + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
          </span>
          <button className="testimonials__arrow"
            onClick={() => goTo((active + 1) % TESTIMONIALS.length)}
            aria-label="Next">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
