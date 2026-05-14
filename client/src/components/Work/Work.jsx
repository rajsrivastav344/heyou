import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getProjects } from '../../utils/api';
import './Work.css';

const ACCENT_COLORS = ['#0A0A0A','#1C3D5A','#2D1B69','#1A3A2A','#3D1515','#0E2233'];
const PLACEHOLDER_GRADIENTS = [
  'linear-gradient(135deg, #0A0A0A 0%, #2A2A2A 100%)',
  'linear-gradient(135deg, #1C3D5A 0%, #0A1E2E 100%)',
  'linear-gradient(135deg, #2D1B69 0%, #1A0D40 100%)',
  'linear-gradient(135deg, #1A3A2A 0%, #0D1F16 100%)',
  'linear-gradient(135deg, #3D1515 0%, #1F0A0A 100%)',
  'linear-gradient(135deg, #0E2233 0%, #071119 100%)',
];

// Static fallback data for when API isn't running
const STATIC_PROJECTS = [
  { _id: '1', title: 'Nexus AI', subtitle: 'Making AI tangible for enterprises', tags: ['Strategy','Brand','Website','Development'], slug: 'nexus-ai', stats: [{ label: 'Partners since', value: '2024' }, { label: 'Raised', value: '$40M' }] },
  { _id: '2', title: 'Velo Finance', subtitle: 'Bringing flow and clarity to financial automation', tags: ['Strategy','Brand','Website'], slug: 'velo-finance', stats: [{ label: 'Conversion lift', value: '+27%' }, { label: 'Bounce drop', value: '21%' }] },
  { _id: '3', title: 'Orbit Platform', subtitle: 'Where enterprise strength meets startup agility', tags: ['Strategy','Brand','Website'], slug: 'orbit-platform', stats: [{ label: 'Assets delivered', value: '300+' }, { label: 'Duration', value: '8 months' }] },
  { _id: '4', title: 'Kova Sports', subtitle: 'Bringing the energy of sport into SaaS', tags: ['Strategy','Brand','Development'], slug: 'kova-sports', stats: [{ label: 'iOS rating', value: '4.7★' }, { label: 'Businesses', value: '200k+' }] },
  { _id: '5', title: 'Lumis Data', subtitle: 'Pushing the edge of what a data product could feel like', tags: ['Strategy','Product'], slug: 'lumis-data', stats: [{ label: 'Raised', value: '$663M' }, { label: 'Projects', value: '2' }] },
  { _id: '6', title: 'Helix Health', subtitle: 'Clarity as a competitive advantage', tags: ['Strategy','Brand','Website','Development'], slug: 'helix-health', stats: [{ label: 'Traffic growth', value: '+54%' }, { label: 'Sub-brands', value: '3' }] },
];

export default function Work({ limit, showCta = true }) {
  const { data, loading } = useFetch(getProjects);
  const projects = (data || STATIC_PROJECTS).slice(0, limit || 999);

  return (
    <section className="work">
      <div className="container">
        {/* Section header */}
        <div className="work__header">
          <span className="label">Selected work</span>
          {showCta && (
            <Link to="/work" className="work__all-link">
              View all projects
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          )}
        </div>

        {/* Projects grid */}
        <div className="work__grid">
          {(loading ? STATIC_PROJECTS : projects).map((project, i) => (
            <Link
              key={project._id || i}
              to={`/work/${project.slug}`}
              className={`work__card ${i === 0 ? 'work__card--featured' : ''}`}
              style={{ '--card-bg': PLACEHOLDER_GRADIENTS[i % PLACEHOLDER_GRADIENTS.length] }}>

              <div className="work__card-image">
                <div className="work__card-placeholder" />
                <div className="work__card-overlay" />
              </div>

              <div className="work__card-body">
                <div className="work__card-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="work__tag">{tag}</span>
                  ))}
                </div>

                <div className="work__card-bottom">
                  <div>
                    <h3 className="work__card-title">{project.title}</h3>
                    <p className="work__card-sub">{project.subtitle}</p>
                  </div>
                  <div className="work__card-stats">
                    {(project.stats || []).map(s => (
                      <div key={s.label} className="work__card-stat">
                        <span className="work__card-stat-val">{s.value}</span>
                        <span className="work__card-stat-lbl">{s.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="work__card-arrow">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M4 10h12M12 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
