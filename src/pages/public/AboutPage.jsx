import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Shield, HeartHandshake, ArrowUpRight, MapPin, Check } from 'lucide-react';

function SignalMark({ size = 18 }) {
  return (
    <span className="signal-mark" style={{ width: size, height: size }} aria-hidden="true">
      <span /><span /><span />
    </span>
  );
}

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Algorithmic Precision',
      description: 'No guesswork or vague percentages. Akira risk scoring and carrier recommendations are rooted in empirical delivery signals across all 58 wilayas.'
    },
    {
      icon: Shield,
      title: 'Data Sovereignty',
      description: 'Every merchant workspace is strictly isolated. Your customer lists, margins, and courier records belong exclusively to you—never resold, never shared.'
    },
    {
      icon: HeartHandshake,
      title: 'Built for Algerian Reality',
      description: 'Designed from day one for Stop-Desk pickup habits, Darija language confirmation, Edahabia and CIB card prepayments, and direct courier APIs.'
    }
  ];

  return (
    <div className="page-shell">
      {/* Intro */}
      <section className="page-intro">
        <div className="page-kicker">
          <i /> Company & Mission
        </div>
        <h1>
          Building the infrastructure for<br />
          <em>serious Algerian commerce.</em>
        </h1>
        <p>
          Cash-on-delivery is the backbone of Algerian retail, but 25% to 35% return rates have quietly drained merchant profits for years. Akira exists to bring clarity, automation, and confidence to every order.
        </p>
      </section>

      {/* Hero Narrative Split */}
      <section className="section-pad" style={{ paddingTop: 20, paddingBottom: 60 }}>
        <div className="split-section">
          <div className="section-copy">
            <span className="section-kicker">Our Story</span>
            <h2>Born from real merchant struggles.</h2>
            <p>
              We watched talented merchants in Algiers, Oran, Constantine, and Sétif spend tens of thousands of dinars on TikTok and Meta ads, only to lose their margins to fake phone numbers, uncontactable buyers, and delayed courier reconciliations.
            </p>
            <p>
              Akira replaces disconnected spreadsheets and chaotic call logs with an integrated operating system. One place to verify buyers, dispatch couriers, recover lost checkouts, and forecast inventory.
            </p>
            <Link to="/features" className="dark-button">
              Explore the product <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="dashboard-card" style={{ background: 'var(--forest)', color: 'var(--paper-light)' }}>
            <div className="dashboard-head">
              <div>
                <span className="muted-label" style={{ color: 'var(--lime)' }}>Our Pledge</span>
                <h3 style={{ color: 'var(--paper-light)' }}>The Akira Standard</h3>
              </div>
              <span className="date-pill" style={{ borderColor: 'rgba(244,241,233,0.2)', color: 'var(--paper-light)' }}>Algiers, DZ</span>
            </div>

            <div style={{ marginTop: 32, display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Check size={18} style={{ color: 'var(--lime)' }} />
                <span style={{ fontSize: 14 }}>Real carrier synchronization with Yalidine and ZR Express</span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Check size={18} style={{ color: 'var(--lime)' }} />
                <span style={{ fontSize: 14 }}>Transparent DZD billing via Chargily Pay with no surprise fees</span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Check size={18} style={{ color: 'var(--lime)' }} />
                <span style={{ fontSize: 14 }}>Native support for all 58 Wilayas from day one</span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Check size={18} style={{ color: 'var(--lime)' }} />
                <span style={{ fontSize: 14 }}>Fast, dedicated customer support based locally in Algiers</span>
              </div>
            </div>

            <div style={{ marginTop: 40, paddingTop: 20, borderTop: '1px solid rgba(244,241,233,0.15)', display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(244,241,233,0.6)' }}>
              <span>ENGINEERED IN ALGIERS</span>
              <span style={{ color: 'var(--lime)', fontWeight: 700 }}>VERIFIED OPERATIONAL</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="section-pad" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <div className="section-heading">
          <span className="section-kicker">Core Principles</span>
          <h2>What guides every line of code.</h2>
        </div>

        <div className="values-grid">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <article key={v.title} className="value-card">
                <div className="value-icon">
                  <Icon size={22} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Location Banner */}
      <section className="location-banner">
        <div>
          <span className="section-kicker" style={{ color: 'var(--lime)' }}>Headquarters</span>
          <h2>Operating from Sidi Yahia, Algiers.</h2>
          <p>
            Our engineering, logistics, and merchant success teams are stationed in Hydra, Algiers, working closely with local couriers and merchant partners every day.
          </p>
        </div>
        <Link to="/contact" className="lime-button" style={{ flexShrink: 0 }}>
          Get in touch <ArrowUpRight size={17} />
        </Link>
      </section>

      {/* Bottom CTA */}
      <section className="cta-section" style={{ borderRadius: 28, marginTop: 40 }}>
        <div>
          <SignalMark size={28} />
          <span className="section-kicker">Ready when you are</span>
          <h2>
            Join the new standard of<br />
            <em>Algerian digital retail.</em>
          </h2>
        </div>
        <Link to="/register" className="lime-button">
          Start your workspace <ArrowUpRight size={17} />
        </Link>
      </section>
    </div>
  );
}
