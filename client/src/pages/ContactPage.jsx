import React, { useState } from 'react';
import { submitContact } from '../utils/api';
import './Page.css';
import './Contact.css';

const BUDGETS = ['Under $10k', '$10k – $25k', '$25k – $50k', '$50k – $100k', '$100k+', "Let's talk"];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', budget: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errMsg, setErrMsg] = useState('');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitContact(form);
      setStatus('success');
      setForm({ name: '', email: '', company: '', budget: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrMsg(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <main>
      <div className="page-hero container">
        <span className="label">Contact</span>
        <h1 className="display-xl page-hero__title">
          Let's explore<br />what's next.
        </h1>
      </div>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Left info */}
            <div className="contact-info">
              <div className="contact-info-block">
                <span className="label">Say hello</span>
                <a href="mailto:hello@heyou.co" className="contact-email">hello@heyou.co</a>
              </div>
              <div className="contact-info-block">
                <span className="label">New business</span>
                <a href="mailto:work@heyou.co" className="contact-email">work@heyou.co</a>
              </div>
              <div className="contact-info-block">
                <span className="label">Follow us</span>
                <div className="contact-socials">
                  {['Instagram', 'LinkedIn', 'X / Twitter', 'Dribbble'].map(s => (
                    <a key={s} href="#" className="contact-social-link">{s}</a>
                  ))}
                </div>
              </div>

              <div className="contact-info-block contact-offices">
                <span className="label">Offices</span>
                <div className="contact-office">
                  <p className="contact-office-city">New York</p>
                  <p className="contact-office-addr">228 Park Ave S, NY 10003</p>
                </div>
                <div className="contact-office">
                  <p className="contact-office-city">London</p>
                  <p className="contact-office-addr">20 Eastbourne Terrace, W2 6LG</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-wrap">
              {status === 'success' ? (
                <div className="contact-success">
                  <div className="contact-success-icon">✓</div>
                  <h2 className="display-md">Thanks! We'll be in touch soon.</h2>
                  <p className="body-md" style={{ color: 'var(--gray700)', marginTop: 12 }}>
                    We typically respond within 24 hours.
                  </p>
                  <button className="contact-reset" onClick={() => setStatus('idle')}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-row">
                    <div className="contact-field">
                      <label className="label contact-label">Your name *</label>
                      <input name="name" value={form.name} onChange={handleChange}
                        placeholder="Full name" required className="contact-input" />
                    </div>
                    <div className="contact-field">
                      <label className="label contact-label">Email address *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange}
                        placeholder="you@company.com" required className="contact-input" />
                    </div>
                  </div>

                  <div className="contact-row">
                    <div className="contact-field">
                      <label className="label contact-label">Company</label>
                      <input name="company" value={form.company} onChange={handleChange}
                        placeholder="Your company" className="contact-input" />
                    </div>
                    <div className="contact-field">
                      <label className="label contact-label">Project budget</label>
                      <select name="budget" value={form.budget} onChange={handleChange} className="contact-input">
                        <option value="">Select range</option>
                        {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="contact-field">
                    <label className="label contact-label">Tell us about your project *</label>
                    <textarea name="message" value={form.message} onChange={handleChange}
                      placeholder="What are you looking to build? What problems are you trying to solve?"
                      required rows={6} className="contact-input contact-textarea" />
                  </div>

                  {status === 'error' && <p className="contact-error">{errMsg}</p>}

                  <button type="submit" className="contact-submit" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Sending...' : 'Send message →'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
