import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const LINKS = {
  Work:    [{ label: 'All Projects', to: '/work' }, { label: 'Case Studies', to: '/work' }, { label: 'Clients', to: '/clients' }],
  Services:[{ label: 'Strategy', to: '/services/strategy' }, { label: 'Brand', to: '/services/brand' }, { label: 'Website', to: '/services/website' }, { label: 'Product', to: '/services/product' }, { label: 'Development', to: '/services/development' }],
  Company: [{ label: 'About us', to: '/about' }, { label: 'Careers', to: '/careers' }, { label: 'Journal', to: '/journal' }, { label: 'Contact', to: '/contact' }],
};

const SOCIALS = [
  { label: 'Instagram', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  )},
  { label: 'LinkedIn', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
    </svg>
  )},
  { label: 'X / Twitter', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )},
  { label: 'Dribbble', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
    </svg>
  )},
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* Top */}
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">Heyou</Link>
            <p className="footer__tagline body-md">
              Partners in your digital journey. Strategy, brand, website, and product — built to last.
            </p>
            <div className="footer__socials">
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} className="footer__social" aria-label={s.label} target="_blank" rel="noreferrer">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer__nav">
            {Object.entries(LINKS).map(([group, items]) => (
              <div key={group} className="footer__nav-col">
                <span className="label footer__nav-title">{group}</span>
                <ul>
                  {items.map(link => (
                    <li key={link.label}>
                      <Link to={link.to} className="footer__nav-link">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact col */}
            <div className="footer__nav-col">
              <span className="label footer__nav-title">Get in touch</span>
              <a href="mailto:hello@heyou.co" className="footer__email">hello@heyou.co</a>
              <Link to="/contact" className="footer__contact-btn">
                Start a project →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">©Heyou 2012–{new Date().getFullYear()}. All Rights Reserved.</p>
          <div className="footer__legal">
            <Link to="/privacy" className="footer__legal-link">Privacy Policy</Link>
            <Link to="/cookies" className="footer__legal-link">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
