import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

const STATIC_SERVICES = [
  {
    _id: '1', title: 'Strategy', order: 1,
    shortDesc: 'Clarity before anything gets built.',
    longDesc: 'We establish direction through discovery, benchmarking and alignment. We interrogate the brief, identify what\'s actually possible, and set a common thread that runs across the entire partnership. Grounded in insight, not assumptions.',
    slug: 'strategy',
  },
  {
    _id: '2', title: 'Brand', order: 2,
    shortDesc: 'Visual and verbal systems that resonate and endure.',
    longDesc: 'We design brand guidelines, component libraries, and assets built for consistency across every touchpoint — identities that have real strategic value, not just decorative purpose.',
    slug: 'brand',
  },
  {
    _id: '3', title: 'Website', order: 3,
    shortDesc: 'Marketing sites that work hard for your business.',
    longDesc: 'Clear messaging, smooth user journeys, and CMS systems with guardrails baked in. Sites your teams can update and evolve without breaking things or losing brand consistency.',
    slug: 'website',
  },
  {
    _id: '4', title: 'Product', order: 4,
    shortDesc: 'Platforms and digital products that solve real problems.',
    longDesc: 'We design interaction flows, interfaces, and component libraries. Prototyped and tested to validate direction early, tracked through analytics, with systems your team can grow.',
    slug: 'product',
  },
  {
    _id: '5', title: 'Development', order: 5,
    shortDesc: 'Robust development backing our designs.',
    longDesc: 'Product designers and back-end developers work hand-in-hand to build technology that\'s performance-ready and built for growth — not just launch day.',
    slug: 'development',
  },
];

export default function Services() {
  const [openId, setOpenId] = useState(STATIC_SERVICES[0]._id);

  return (
    <section className="services">
      <div className="container">
        <div className="services__header">
          <span className="label">What we do</span>
          <h2 className="display-lg services__title">
            Strategy, design and technology — built to flex as your future unfolds.
          </h2>
        </div>

        <div className="services__layout">
          {/* Accordion */}
          <div className="services__accordion">
            {STATIC_SERVICES.map((svc, i) => {
              const isOpen = openId === svc._id;
              return (
                <div key={svc._id}
                  className={`services__item ${isOpen ? 'open' : ''}`}
                  onClick={() => setOpenId(isOpen ? null : svc._id)}>
                  <div className="services__item-header">
                    <span className="services__item-num">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="services__item-title">{svc.title}</h3>
                    <p className="services__item-short">{svc.shortDesc}</p>
                    <div className="services__item-icon">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d={isOpen ? 'M3 9h12' : 'M9 3v12M3 9h12'}
                          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>
                  <div className="services__item-body">
                    <p className="body-md">{svc.longDesc}</p>
                    <Link to={`/services/${svc.slug}`} className="services__item-link">
                      Explore {svc.title}
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right panel - visual */}
          <div className="services__visual">
            <div className="services__visual-inner">
              <div className="services__visual-orb" />
              <div className="services__visual-card">
                <span className="label" style={{ color: 'var(--gray500)' }}>Our approach</span>
                <p className="display-md" style={{ marginTop: 16 }}>
                  Everything we do supports and informs the other.
                </p>
                <div className="services__visual-steps">
                  {['Discover', 'Define', 'Design', 'Deliver', 'Evolve'].map((step, i) => (
                    <div key={step} className="services__visual-step">
                      <span className="services__visual-step-n">{i + 1}</span>
                      <span className="services__visual-step-lbl">{step}</span>
                      {i < 4 && <div className="services__visual-step-line" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
