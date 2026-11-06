import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BarChart3,
  Boxes,
  Check,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
  Building,
  RotateCcw,
  Layers,
  Calculator,
  ExternalLink,
  Lock
} from 'lucide-react';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import HalftoneWaveBackground from '../../components/common/HalftoneWaveBackground';
import { AkiraMark } from '../../components/common/AkiraLogo';

export default function HomePage() {
  const [testPhone, setTestPhone] = useState('0550123489');
  const [testWilaya, setTestWilaya] = useState('16');
  const [testDeliveryType, setTestDeliveryType] = useState('Home');
  const [openFaq, setOpenFaq] = useState(0);

  // ROI Calculator states
  const [monthlyOrders, setMonthlyOrders] = useState(1200);
  const [currentReturnRate, setCurrentReturnRate] = useState(28);

  // Dynamic anti-retour scoring calculation
  const score = useMemo(() => {
    let value = 82;
    const cleanPhone = testPhone.replace(/\s/g, '');
    if (/^(05|06|07)\d{8}$/.test(cleanPhone)) {
      value += 12;
    } else if (/^(05|06|07)/.test(cleanPhone)) {
      value += 4;
    } else {
      value -= 34;
    }
    if (testDeliveryType === 'Stop-Desk') value += 8;
    if (['08', '11', '39', '47'].includes(testWilaya)) value -= 10;
    if (['16', '31', '25', '09'].includes(testWilaya)) value += 6;
    return Math.max(15, Math.min(99, value));
  }, [testPhone, testWilaya, testDeliveryType]);

  // Detected Algerian telecom carrier
  const phoneCarrier = useMemo(() => {
    const cleanPhone = testPhone.replace(/\s/g, '');
    if (/^05/.test(cleanPhone)) return 'Ooredoo DZ';
    if (/^06/.test(cleanPhone)) return 'Mobilis DZ';
    if (/^07/.test(cleanPhone)) return 'Djezzy DZ';
    return 'Opérateur Inconnu';
  }, [testPhone]);

  // Estimated ROI computation
  const estimatedSavings = useMemo(() => {
    const failedParcelsBefore = Math.round((monthlyOrders * currentReturnRate) / 100);
    // Akira reduces failed deliveries by 34%
    const parcelsSaved = Math.round(failedParcelsBefore * 0.34);
    // Average return delivery cost in Algeria: ~950 DZD (outbound + return fee)
    const dzdSaved = parcelsSaved * 950;
    return {
      parcelsSaved,
      dzdSaved
    };
  }, [monthlyOrders, currentReturnRate]);

  const faqs = [
    [
      'What makes Akira different from basic order trackers?',
      'Akira is an intelligence layer built specifically for Algerian Cash-on-Delivery commerce. It combines real-time buyer risk scoring, automated WhatsApp recovery, multi-carrier routing (Yalidine, ZR Express, Kazitour), and inventory quarantine in one calm dashboard.'
    ],
    [
      'Does Akira support both Yalidine and ZR Express simultaneously?',
      'Yes. You can connect both accounts simultaneously with your API keys. Akira automatically suggests the best carrier per wilaya based on historical delivery speed and return rates.'
    ],
    [
      'How does the Stop-Desk vs Home Delivery intelligence work?',
      'Stop-Desk (bureau) orders in Algeria consistently achieve 14-22% higher delivery rates than home delivery. Akira detects wilayas with low home-delivery success and encourages Stop-Desk fulfillment.'
    ],
    [
      'How does billing work in Algeria?',
      'Akira natively supports DZD billing via Chargily Pay, Edahabia cards, CIB, and bank transfers with official commercial invoices (NIF, NIS, RC).'
    ]
  ];

  return (
    <div className="akira-home">
      {/* Hero Section with Interactive Halftone Wave Background */}
      <HalftoneWaveBackground
        bgColor="#06070a"
        dotColor="245, 238, 230"
        accentColor="196, 124, 62"
        gap={16}
        speed={1.0}
        minRadius={1.1}
        maxRadius={5.6}
      >
        <section className="hero-dark-shell">
          <div className="hero-copy">
            <div className="hero-pill-badge">
              <i />
              <span>COMMERCE INTELLIGENCE FOR ALGERIA • 58 WILAYAS</span>
            </div>

            <h1 className="hero-dark-title">
              Make every<br />
              <span className="hero-brown">order count.</span>
            </h1>

            <p className="hero-lede">
              The automated Cash-on-Delivery operating system for Algerian merchants. Eliminate failed parcels with real-time phone scoring, automated WhatsApp recovery, and multi-carrier routing in one calm platform.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="brown-button">
                Build your workspace <ArrowUpRight size={17} />
              </Link>
              <Link to="/store/dzair-tech" className="outline-glass-button">
                See live store demo →
              </Link>
            </div>

            <div className="hero-dark-trust">
              <span><Check size={14} /> 14-day free trial</span>
              <span><Check size={14} /> No card required</span>
              <span><Check size={14} /> 58 wilayas calibrated</span>
              <span><Check size={14} /> Yalidine &amp; ZR Express direct API</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Akira live commerce intelligence preview">
            {/* Live Revenue Metric Card */}
            <div
              className="floating-card revenue-card"
              style={{
                transform: 'rotate(-4deg)',
                border: '1px solid rgba(196, 124, 62, 0.4)',
                background: 'rgba(14, 11, 8, 0.92)'
              }}
            >
              <div className="card-topline">
                <span style={{ color: 'rgba(245, 246, 248, 0.7)' }}>Live revenue</span>
                <span className="status-dot" />
              </div>
              <div className="revenue-value">
                480,000 <small>DZD</small>
              </div>
              <div className="chart">
                <i /><i /><i /><i /><i /><i /><i />
              </div>
              <div className="chart-labels">
                <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
              </div>
            </div>

            {/* Anti-Retour Confidence Card */}
            <div
              className="floating-card score-card"
              style={{
                transform: 'rotate(5deg)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                background: 'rgba(11, 14, 20, 0.92)'
              }}
            >
              <div className="card-topline">
                <span style={{ color: '#fff', fontWeight: 800 }}>Delivery confidence</span>
                <ShieldCheck size={17} style={{ color: 'var(--brown-light)' }} />
              </div>
              <div className="score-ring">
                <strong>94%</strong>
                <span>safe to ship</span>
              </div>
              <div className="mini-row">
                <span>Orders today</span>
                <b>128</b>
              </div>
              <div className="mini-row">
                <span>Return rate</span>
                <b className="brown-text">−34% verified</b>
              </div>
            </div>

            {/* Floating Quality Sticker */}
            <div className="hero-sticker">
              <Sparkles size={14} /> Built for momentum in Algeria
            </div>
          </div>
        </section>
      </HalftoneWaveBackground>

      {/* Proof Metric Band */}
      <section className="proof-band">
        <div className="proof-intro">
          <span className="section-kicker">The Akira signal</span>
          <h2>Less friction.<br />More fulfilled orders.</h2>
        </div>
        <div className="proof-item">
          <Zap size={22} />
          <div>
            <strong>Instant risk scoring</strong>
            <span>Flags duplicate, suspicious, or high-risk COD orders in under 1.8s.</span>
          </div>
        </div>
        <div className="proof-item">
          <MessageCircle size={22} />
          <div>
            <strong>Automated WhatsApp recovery</strong>
            <span>Convert abandoned checkouts into confirmed orders with 1-click templates.</span>
          </div>
        </div>
        <div className="proof-item">
          <Truck size={22} />
          <div>
            <strong>Multi-carrier routing</strong>
            <span>Smart dispatch between Yalidine, ZR Express, and local drivers.</span>
          </div>
        </div>
      </section>

      {/* Split Section 01: Revenue & Order Clarity */}
      <section className="section-pad split-section">
        <div className="section-copy">
          <span className="section-kicker">01 / Revenue clarity</span>
          <h2>Know where your profit is hiding.</h2>
          <p>
            One unified operating cockpit for orders, inventory levels, carrier tracking, and customer payment confidence. Akira turns messy COD spreadsheets into clear daily signals.
          </p>
          <Link to="/dashboard" className="dark-button">
            Explore the live dashboard <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-head">
            <div>
              <span className="muted-label">Performance Pulse</span>
              <h3>Monthly velocity</h3>
            </div>
            <span className="date-pill" style={{ borderColor: 'rgba(196, 124, 62, 0.4)', color: 'var(--brown-light)' }}>
              Live telemetry
            </span>
          </div>
          <div className="big-stat">
            <strong>1,284</strong>
            <span>orders processed <b className="brown-text">+18.6% this cycle</b></span>
          </div>
          <div className="bar-chart">
            <div style={{ height: '36%' }} />
            <div style={{ height: '54%' }} />
            <div style={{ height: '44%' }} />
            <div style={{ height: '70%' }} />
            <div style={{ height: '63%' }} />
            <div style={{ height: '92%' }} />
            <div style={{ height: '78%' }} />
            <div style={{ height: '100%' }} />
          </div>
          <div className="dashboard-footer">
            <span><i className="legend brown-bg" /> Delivered successfully</span>
            <span><i className="legend" style={{ background: '#8e5828' }} /> In transit</span>
            <span className="trend">+28.4% profit protected</span>
          </div>
        </div>
      </section>

      {/* Split Section 02: Interactive Anti-Retour Simulator */}
      <section className="section-pad simulator-section">
        <div className="section-copy">
          <span className="section-kicker">02 / Anti-retour intelligence</span>
          <h2>Ship with confidence, not guesswork.</h2>
          <p>
            Every returned parcel costs an Algerian merchant between 600 DZD and 1,400 DZD in wasted logistics fees. Akira analyzes buyer phone patterns, operator prefixes, wilaya trends, and delivery preferences before you print the shipping label.
          </p>
          <div className="signal-list">
            <span><ShieldCheck size={18} /> Algérie Télécom / Mobilis / Djezzy / Ooredoo detection</span>
            <span><PackageCheck size={18} /> Wilaya delivery benchmark (58 Wilayas calibrated)</span>
            <span><Truck size={18} /> Stop-Desk vs Home Delivery propensity scoring</span>
          </div>
        </div>

        <form className="simulator-card" onSubmit={(e) => e.preventDefault()}>
          <div className="simulator-head">
            <div>
              <span className="muted-label">Interactive Demo</span>
              <h3>Anti-retour simulator</h3>
            </div>
            <span className="pulse-label">
              <i /> Live scoring
            </span>
          </div>

          <label>
            Customer phone number (DZ)
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={testPhone}
                onChange={(e) => setTestPhone(e.target.value)}
                placeholder="e.g. 0550123489"
              />
              <span style={{
                position: 'absolute',
                right: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: 10,
                fontWeight: 800,
                color: 'var(--brown-light)',
                background: 'rgba(196, 124, 62, 0.15)',
                padding: '3px 8px',
                borderRadius: 999,
                letterSpacing: '0.05em'
              }}>
                {phoneCarrier}
              </span>
            </div>
          </label>

          <div className="field-grid">
            <label>
              Destination Wilaya
              <select
                value={testWilaya}
                onChange={(e) => setTestWilaya(e.target.value)}
              >
                {ALGERIA_WILAYAS.slice(0, 16).map((wilaya) => (
                  <option key={wilaya.code} value={wilaya.code}>
                    {wilaya.code} · {wilaya.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Delivery preference
              <select
                value={testDeliveryType}
                onChange={(e) => setTestDeliveryType(e.target.value)}
              >
                <option value="Home">Home Delivery (Domicile)</option>
                <option value="Stop-Desk">Stop-Desk (Bureau)</option>
              </select>
            </label>
          </div>

          <div className="result-panel">
            <div className="result-score">
              <strong>{score}</strong>
              <span>/ 100</span>
            </div>
            <div>
              <span className="result-status">
                {score >= 80 ? 'LOW RETURN RISK (SAFE TO SHIP)' : score >= 60 ? 'MANUAL REVIEW RECOMMENDED' : 'HIGH RETURN RISK'}
              </span>
              <p>
                {score >= 80
                  ? 'Strong customer signal. High probability of smooth delivery.'
                  : score >= 60
                  ? 'Send an automated WhatsApp confirmation message before dispatching.'
                  : 'Requires deposit or phone call verification to protect your shipping fees.'}
              </p>
            </div>
          </div>

          <button
            className="brown-button full-button"
            type="button"
            onClick={() => setTestPhone('0661' + Math.floor(100000 + Math.random() * 900000))}
          >
            Test another random order <ArrowUpRight size={17} />
          </button>
        </form>
      </section>

      {/* Carrier Intelligence Section */}
      <section className="section-pad" style={{ background: '#090b10', color: '#f5f6f8', maxWidth: 'none', paddingLeft: 'max(32px, calc((100vw - 1160px)/2))', paddingRight: 'max(32px, calc((100vw - 1160px)/2))', borderTop: '1px solid rgba(255, 255, 255, 0.08)', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24, marginBottom: 44 }}>
            <div>
              <span className="section-kicker">03 / Carrier Intelligence</span>
              <h2 style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif', fontSize: 'clamp(36px, 4.5vw, 60px)', letterSpacing: '-0.05em', margin: '12px 0 0', color: '#fff' }}>
                Yalidine or ZR Express?<br />
                <span style={{ color: 'var(--brown-light)' }}>Akira chooses the winner for every parcel.</span>
              </h2>
            </div>
            <p style={{ maxWidth: 440, fontSize: 14, lineHeight: 1.6, color: 'rgba(245, 246, 248, 0.7)', margin: 0 }}>
              Stop guessing which courier delivers faster to Adrar, Constantine, or Oran. Akira routes orders automatically to the carrier with the highest delivery rate in each wilaya.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            <div style={{ background: '#0c0f16', border: '1px solid rgba(196, 124, 62, 0.3)', borderRadius: 24, padding: 30, boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--brown-light)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Carrier 01</span>
                <span style={{ background: 'rgba(196, 124, 62, 0.15)', color: 'var(--brown-light)', padding: '4px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700 }}>Direct API</span>
              </div>
              <h3 style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif', fontSize: 24, margin: '0 0 10px', color: '#fff' }}>Yalidine Express</h3>
              <p style={{ fontSize: 13, color: 'rgba(245, 246, 248, 0.65)', lineHeight: 1.6, margin: '0 0 20px' }}>
                Ideal for Stop-Desk pickups and Northern urban centers. Fast hub processing with automated parcel slip generation.
              </p>
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: 16, display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ color: 'rgba(245, 246, 248, 0.5)' }}>Avg. Delivery</span>
                <strong style={{ color: '#fff' }}>24h – 48h</strong>
              </div>
            </div>

            <div style={{ background: '#0c0f16', border: '1px solid rgba(196, 124, 62, 0.3)', borderRadius: 24, padding: 30, boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--brown-light)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Carrier 02</span>
                <span style={{ background: 'rgba(196, 124, 62, 0.15)', color: 'var(--brown-light)', padding: '4px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700 }}>Direct API</span>
              </div>
              <h3 style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif', fontSize: 24, margin: '0 0 10px', color: '#fff' }}>ZR Express</h3>
              <p style={{ fontSize: 13, color: 'rgba(245, 246, 248, 0.65)', lineHeight: 1.6, margin: '0 0 20px' }}>
                Exceptional home delivery coverage across Highlands and Southern wilayas. Real-time courier telemetry sync.
              </p>
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: 16, display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ color: 'rgba(245, 246, 248, 0.5)' }}>Avg. Delivery</span>
                <strong style={{ color: '#fff' }}>48h – 72h</strong>
              </div>
            </div>

            <div style={{ background: '#0c0f16', border: '1px solid rgba(196, 124, 62, 0.3)', borderRadius: 24, padding: 30, boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--brown-light)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Custom Fleets</span>
                <span style={{ background: 'rgba(196, 124, 62, 0.15)', color: 'var(--brown-light)', padding: '4px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700 }}>Manual + Local</span>
              </div>
              <h3 style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif', fontSize: 24, margin: '0 0 10px', color: '#fff' }}>Local Delivery Drivers</h3>
              <p style={{ fontSize: 13, color: 'rgba(245, 246, 248, 0.65)', lineHeight: 1.6, margin: '0 0 20px' }}>
                Manage your in-house motorcycle delivery drivers in Algiers, Blida, or Oran with mobile manifest dispatch.
              </p>
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: 16, display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ color: 'rgba(245, 246, 248, 0.5)' }}>Avg. Delivery</span>
                <strong style={{ color: '#fff' }}>Same-day</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Algerian Merchant ROI Calculator (Interactive Feature 04) */}
      <section className="section-pad">
        <div style={{ maxWidth: 1000, margin: '0 auto', background: '#0c0e15', border: '1px solid rgba(196, 124, 62, 0.35)', borderRadius: 32, padding: '48px 40px', boxShadow: '0 24px 60px rgba(0,0,0,0.6)' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <span className="section-kicker">Interactive Profit Simulator</span>
            <h2 style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif', fontSize: 'clamp(32px, 4vw, 52px)', letterSpacing: '-0.05em', margin: '10px 0 12px', color: '#fff' }}>
              How much is cash-on-delivery <span style={{ color: 'var(--brown-light)' }}>costing you?</span>
            </h2>
            <p style={{ fontSize: 15, color: 'rgba(245, 246, 248, 0.65)', maxWidth: 600, margin: '0 auto' }}>
              Adjust your monthly order volume to see how many wasted return shipping fees Akira saves your business every month.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 36, alignItems: 'center' }}>
            <div style={{ display: 'grid', gap: 24 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, fontWeight: 700 }}>
                  <span style={{ color: 'rgba(245, 246, 248, 0.8)' }}>Monthly Shipped Orders</span>
                  <span style={{ color: 'var(--brown-light)', fontFamily: 'JetBrains Mono', fontSize: 16 }}>{monthlyOrders.toLocaleString()} orders</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="5000"
                  step="100"
                  value={monthlyOrders}
                  onChange={(e) => setMonthlyOrders(Number(e.target.value))}
                  style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--brown)' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, fontWeight: 700 }}>
                  <span style={{ color: 'rgba(245, 246, 248, 0.8)' }}>Current Return Rate</span>
                  <span style={{ color: 'var(--brown-light)', fontFamily: 'JetBrains Mono', fontSize: 16 }}>{currentReturnRate}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="45"
                  step="1"
                  value={currentReturnRate}
                  onChange={(e) => setCurrentReturnRate(Number(e.target.value))}
                  style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--brown)' }}
                />
              </div>
            </div>

            <div style={{ background: '#14100b', border: '1px solid rgba(196, 124, 62, 0.4)', borderRadius: 24, padding: 32, textAlign: 'center' }}>
              <span style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(245, 246, 248, 0.6)' }}>
                Estimated Monthly Savings
              </span>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 'clamp(36px, 4vw, 52px)', fontWeight: 900, color: 'var(--brown-light)', margin: '14px 0 8px', letterSpacing: '-0.05em' }}>
                +{estimatedSavings.dzdSaved.toLocaleString()} <span style={{ fontSize: 18, color: '#fff' }}>DZD</span>
              </div>
              <p style={{ fontSize: 13, color: 'rgba(245, 246, 248, 0.7)', margin: 0, lineHeight: 1.5 }}>
                ~<strong>{estimatedSavings.parcelsSaved} parcels</strong> saved from return fees every month.
              </p>
              <Link to="/register" className="brown-button" style={{ marginTop: 20, width: '100%' }}>
                Claim your savings <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Grid 05 */}
      <section className="section-pad modules-section">
        <div className="section-heading">
          <span className="section-kicker">05 / Unified SaaS Architecture</span>
          <h2>Everything your next<br /><em>growth decision</em> needs.</h2>
        </div>
        <div className="module-grid">
          <Link to="/dashboard/marketing/recovery" className="module-card">
            <MessageCircle />
            <span>Recover more carts</span>
            <p>Turn abandoned Algerian checkouts into verified orders via smart WhatsApp automation.</p>
            <ArrowUpRight />
          </Link>
          <Link to="/dashboard/inventory" className="module-card">
            <Boxes />
            <span>Protect your inventory</span>
            <p>Automated stock deduction, quarantine returns, and supplier re-order notifications.</p>
            <ArrowUpRight />
          </Link>
          <Link to="/dashboard/analytics/locations" className="module-card">
            <BarChart3 />
            <span>Wilaya intelligence</span>
            <p>Granular ROI, delivery velocity, and return rates analyzed across all 58 Algerian wilayas.</p>
            <ArrowUpRight />
          </Link>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section-pad faq-section">
        <div className="faq-intro">
          <span className="section-kicker">Merchant Questions</span>
          <h2>Clear answers<br />before you start.</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <div className="faq-item" key={question}>
              <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                <span>{question}</span>
                {openFaq === index ? <ChevronUp /> : <ChevronDown />}
              </button>
              {openFaq === index && <p>{answer}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA with Halftone Wave Topography */}
      <section style={{ margin: 0 }}>
        <HalftoneWaveBackground
          bgColor="#07090e"
          dotColor="230, 215, 200"
          accentColor="196, 124, 62"
          minRadius={1}
          maxRadius={4.4}
          gap={18}
        >
          <div className="cta-section" style={{ background: 'transparent' }}>
            <div>
              <AkiraMark size={34} />
              <span className="section-kicker" style={{ marginTop: 16 }}>Ready when you are</span>
              <h2>Make room for<br /><em>better commerce.</em></h2>
            </div>
            <Link to="/register" className="brown-button">
              Start with Akira <ArrowUpRight size={17} />
            </Link>
          </div>
        </HalftoneWaveBackground>
      </section>
    </div>
  );
}
