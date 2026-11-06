import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Check, ArrowUpRight, MessageCircle, Clock, ShieldCheck } from 'lucide-react';

function SignalMark({ size = 18 }) {
  return (
    <span className="signal-mark" style={{ width: size, height: size }} aria-hidden="true">
      <span /><span /><span />
    </span>
  );
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'sales',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-shell">
      {/* Intro */}
      <section className="page-intro">
        <div className="page-kicker">
          <i /> Inquiries & Support
        </div>
        <h1>
          Talk with the team<br />
          <em>behind Akira.</em>
        </h1>
        <p>
          Have questions about plan limits, Yalidine or ZR Express setups, or high-volume enterprise onboarding? Our Algiers team answers within two hours during business hours.
        </p>
      </section>

      {/* Main Grid */}
      <div className="contact-layout">
        {/* Left: Form */}
        <div className="contact-form-card">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 10px' }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'var(--lime)', border: '2px solid var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <Check size={32} style={{ color: 'var(--ink)' }} />
              </div>
              <h2>Message received</h2>
              <p style={{ maxWidth: 360, margin: '10px auto 24px' }}>
                Thank you for reaching out. A senior product specialist will review your inquiry and follow up via WhatsApp or email shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="dark-button"
                style={{ cursor: 'pointer', border: 0 }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h2>Send an inquiry</h2>
              <p>Fill out the details below and we will get back to you promptly.</p>

              <div className="form-field-group">
                <div>
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Mohamed Amine"
                  />
                </div>

                <div className="field-grid">
                  <div>
                    <label htmlFor="email">Work Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.dz"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone">Algerian Phone</label>
                    <input
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0550 12 34 89"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiryType">Topic</label>
                  <select
                    id="inquiryType"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                  >
                    <option value="sales">Product demo & Sales</option>
                    <option value="couriers">Courier integration (Yalidine, ZR Express)</option>
                    <option value="enterprise">Enterprise volume (&gt;5,000 orders/mo)</option>
                    <option value="billing">Billing & Chargily Pay support</option>
                    <option value="support">Technical assistance</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message">How can we help?</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your store, daily order volume, and what you are looking to solve..."
                  />
                </div>

                <button type="submit" className="lime-button full-button" style={{ marginTop: 12 }}>
                  Submit inquiry <ArrowUpRight size={17} />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right: Info Cards */}
        <div className="contact-details-stack">
          <div className="contact-info-pill">
            <div className="contact-info-icon">
              <MapPin size={20} />
            </div>
            <div>
              <strong>Headquarters</strong>
              <p>Boulevard Sidi Yahia, Hydra, Algiers 16035, Algeria</p>
            </div>
          </div>

          <div className="contact-info-pill">
            <div className="contact-info-icon">
              <Phone size={20} />
            </div>
            <div>
              <strong>Phone & Direct WhatsApp</strong>
              <p>+213 (0) 550 12 34 89 — Direct line for registered merchants</p>
            </div>
          </div>

          <div className="contact-info-pill">
            <div className="contact-info-icon">
              <Mail size={20} />
            </div>
            <div>
              <strong>Email Inquiries</strong>
              <p>contact@akira.dz • support@akira.dz (guaranteed &lt;2h response)</p>
            </div>
          </div>

          <div className="contact-info-pill">
            <div className="contact-info-icon">
              <Clock size={20} />
            </div>
            <div>
              <strong>Working Hours</strong>
              <p>Sunday to Thursday: 09:00 – 18:00 (GMT+1) • Emergency on-call for active stores</p>
            </div>
          </div>

          <div className="contact-info-pill" style={{ background: 'var(--forest)', color: 'var(--paper-light)', borderColor: 'var(--forest)' }}>
            <div className="contact-info-icon" style={{ background: 'var(--lime)', color: 'var(--ink)' }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <strong style={{ color: 'var(--paper-light)' }}>Direct DZD Billing & Security</strong>
              <p style={{ color: 'rgba(244,241,233,0.7)' }}>
                Commercial invoicing with official Algerian fiscal numbers (NIF, NIS, RC) available upon request.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
