import React from 'react';
import './Clients.css';

const CLIENT_NAMES = [
  'AWS', 'Deloitte', 'ThoughtSpot', 'Rippling', 'Descartes',
  'Quillbot', 'ShipNow', 'Invoca', 'Teachable', 'Crisp',
  'CloudZero', 'Kinetik', 'Sendland', 'Ziina', 'Progressive',
];

export default function Clients() {
  const doubled = [...CLIENT_NAMES, ...CLIENT_NAMES];

  return (
    <section className="clients">
      <div className="clients__header container">
        <span className="label">Our clients</span>
        <p className="clients__desc body-md">
          We work closely with ambitious leaders seeking clarity, craft, and a true partner.
        </p>
      </div>

      <div className="clients__ticker-wrap">
        <div className="clients__ticker">
          {doubled.map((name, i) => (
            <span key={i} className="clients__name">
              {name}
              <span className="clients__sep">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div className="clients__stats container">
        {[
          { value: '54%', label: 'Avg. traffic growth post-launch' },
          { value: '27%', label: 'Avg. conversion lift' },
          { value: '21%', label: 'Avg. bounce rate reduction' },
          { value: '3+',  label: 'Years avg. client relationship' },
        ].map(s => (
          <div key={s.label} className="clients__stat">
            <span className="clients__stat-val">{s.value}</span>
            <span className="label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
