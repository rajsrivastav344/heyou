import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/work',     label: 'Work' },
    { to: '/services', label: 'Services' },
    { to: '/about',    label: 'About us' },
    { to: '/journal',  label: 'Journal' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">Heyou</Link>

        <nav className="navbar__links">
          {links.map(l => (
            <NavLink key={l.to} to={l.to}
              className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="navbar__cta">Let's talk</Link>

        <button
          className={`navbar__burger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile ${menuOpen ? 'open' : ''}`}>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} className="navbar__mobile-link"
            onClick={() => setMenuOpen(false)}>
            {l.label}
          </NavLink>
        ))}
        <Link to="/contact" className="navbar__mobile-cta" onClick={() => setMenuOpen(false)}>
          Let's talk →
        </Link>
      </div>
    </header>
  );
}
