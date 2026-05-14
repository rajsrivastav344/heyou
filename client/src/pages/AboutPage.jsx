import React from 'react';
import Testimonials from '../components/Testimonials/Testimonials';
import CTA          from '../components/CTA/CTA';
import './Page.css';
import './About.css';

const VALUES = [
  { title: 'Clarity first', desc: 'We interrogate the brief. We ask hard questions early so everything downstream has direction.' },
  { title: 'Craft in everything', desc: 'Details matter. From the brief to the build, we bring the same rigour to every decision.' },
  { title: 'True partnership', desc: 'We embed ourselves in your world. Your success metrics become our success metrics.' },
  { title: 'Built to evolve', desc: 'We design systems, not just deliverables. What we build today should adapt to what you need tomorrow.' },
];

const TEAM = [
  { name: 'Alex Rivera', role: 'Founder & Strategy Director', initials: 'AR' },
  { name: 'Sam Chen', role: 'Creative Director', initials: 'SC' },
  { name: 'Jordan Kim', role: 'Head of Development', initials: 'JK' },
  { name: 'Morgan Davis', role: 'Brand & Identity Lead', initials: 'MD' },
  { name: 'Taylor Walsh', role: 'Product Design Lead', initials: 'TW' },
  { name: 'Casey Park', role: 'Client Partnerships', initials: 'CP' },
];

export default function AboutPage() {
  return (
    <main>
      <div className="page-hero container">
        <span className="label">About us</span>
        <h1 className="display-xl page-hero__title">
          Thirteen years of craft,<br />deeper purpose.
        </h1>
        <p className="body-lg page-hero__sub">
          New name, same team. Heyou is a strategic partner for fast-growing companies who need more than an agency — they need a true partner who will grow with them.
        </p>
      </div>

      {/* Mission */}
      <section className="about-mission">
        <div className="container">
          <div className="about-mission__grid">
            <div className="about-mission__text">
              <span className="label">Our mission</span>
              <h2 className="display-md" style={{ marginTop: 16, marginBottom: 24 }}>
                We create digital systems brilliant companies are built on.
              </h2>
              <p className="body-md" style={{ color: 'var(--gray700)', marginBottom: 16 }}>
                Founded in 2012, we've spent over a decade building brand, web, and product systems for companies navigating change. We've worked with startups raising their seed rounds and enterprises expanding into new markets.
              </p>
              <p className="body-md" style={{ color: 'var(--gray700)' }}>
                What stays constant is our belief that strategy, design, and technology work best when they're inseparable — each informing and strengthening the other.
              </p>
            </div>
            <div className="about-mission__stat-grid">
              {[
                { val: '13+', lbl: 'Years in business' },
                { val: '200+', lbl: 'Projects shipped' },
                { val: '40+', lbl: 'Long-term clients' },
                { val: '12', lbl: 'Team members globally' },
              ].map(s => (
                <div key={s.lbl} className="about-stat">
                  <span className="about-stat-val">{s.val}</span>
                  <span className="label">{s.lbl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <div className="container">
          <span className="label">What we believe</span>
          <div className="about-values__grid">
            {VALUES.map((v, i) => (
              <div key={v.title} className="about-value">
                <span className="about-value-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="about-value-title">{v.title}</h3>
                <p className="about-value-desc body-md">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-team">
        <div className="container">
          <div className="about-team__header">
            <span className="label">The team</span>
            <h2 className="display-md">Small team,<br />big thinking.</h2>
          </div>
          <div className="about-team__grid">
            {TEAM.map(member => (
              <div key={member.name} className="about-member">
                <div className="about-member-avatar">{member.initials}</div>
                <div>
                  <p className="about-member-name">{member.name}</p>
                  <p className="about-member-role">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CTA />
    </main>
  );
}
