import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BarChart3, Boxes, Check, ChevronDown, ChevronUp, MessageCircle, PackageCheck, ShieldCheck, Sparkles, Truck, Zap } from 'lucide-react';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import HalftoneWaveBackground from '../../components/common/HalftoneWaveBackground';

function SignalMark({ size = 28 }) { 
  return (
    <span className="signal-mark" style={{ width: size, height: size }} aria-hidden="true">
      <span /><span /><span />
    </span>
  ); 
}

function FloatingMetricCard({ className = '', style = {}, children }) { 
  return <div className={`floating-card ${className}`} style={style}>{children}</div>; 
}

export default function HomePage() {
  const [testPhone, setTestPhone] = useState('0550123489');
  const [testWilaya, setTestWilaya] = useState('16');
  const [testDeliveryType, setTestDeliveryType] = useState('Home');
  const [openFaq, setOpenFaq] = useState(0);

  const score = useMemo(() => {
    let value = 82;
    if (/^(05|06|07)/.test(testPhone.replace(/\s/g, ''))) value += 10; else value -= 28;
    if (testDeliveryType === 'Stop-Desk') value += 6;
    if (['08', '11'].includes(testWilaya)) value -= 12;
    return Math.max(18, Math.min(98, value));
  }, [testPhone, testWilaya, testDeliveryType]);

  const faqs = [
    ['What makes Akira different?', 'Akira turns COD operations into a calm, measurable system: risk scoring, WhatsApp recovery, inventory intelligence, and courier decisions in one place.'],
    ['Does it work across Algeria?', 'Yes. Akira is built around all 58 wilayas and the delivery realities of Algerian commerce, including Stop-Desk and home delivery flows.'],
    ['Can I try it before subscribing?', 'Absolutely. Start a workspace, connect your first product, and see the operating picture before choosing a plan.'],
  ];

  return (
    <div className="akira-home">
      {/* Hero with Animated Halftone Wave Background */}
      <HalftoneWaveBackground bgColor="#060709" dotColor="255, 255, 255" accentColor="216, 255, 0">
        <section className="hero-dark-shell">
          <div className="hero-copy">
            <div className="hero-pill-badge">
              <i />
              <span>Commerce intelligence for Algeria • 58 Wilayas</span>
            </div>
            <h1 className="hero-dark-title">
              Make every<br />
              <span className="hero-lime">order count.</span>
            </h1>
            <p className="hero-dark-lede">
              Akira helps ambitious merchants reduce failed deliveries, recover lost checkouts, and protect COD margins with one intelligent operating system.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="lime-button">
                Build your workspace <ArrowUpRight size={17} />
              </Link>
              <Link to="/store/dzair-tech" className="outline-glass-button">
                See live demo →
              </Link>
            </div>
            <div className="hero-dark-trust">
              <span><Check size={14} /> 14-day trial</span>
              <span><Check size={14} /> No card required</span>
              <span><Check size={14} /> DZD-ready</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Akira revenue intelligence dashboard preview">
            <FloatingMetricCard className="revenue-card tilt-left" style={{ border: '2px solid rgba(255,255,255,0.18)', boxShadow: '0 24px 48px rgba(0,0,0,0.5)' }}>
              <div className="card-topline">
                <span>Live revenue</span>
                <span className="status-dot" />
              </div>
              <div className="revenue-value">
                480,000 <small>DZD</small>
              </div>
              <div className="chart"><i /><i /><i /><i /><i /><i /><i /></div>
              <div className="chart-labels"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span></div>
            </FloatingMetricCard>

            <FloatingMetricCard className="score-card tilt-right" style={{ border: '2px solid rgba(255,255,255,0.18)', boxShadow: '0 24px 48px rgba(0,0,0,0.5)' }}>
              <div className="card-topline">
                <span>Delivery confidence</span>
                <ShieldCheck size={15} style={{ color: '#809700' }} />
              </div>
              <div className="score-ring">
                <strong>94%</strong>
                <span>safe to ship</span>
              </div>
              <div className="mini-row"><span>Orders today</span><b>128</b></div>
              <div className="mini-row"><span>Return rate</span><b className="lime-text">−34%</b></div>
            </FloatingMetricCard>
            <div className="hero-sticker"><Sparkles size={15} /> Built for momentum</div>
          </div>
        </section>
      </HalftoneWaveBackground>

      {/* Proof Band */}
      <section className="proof-band">
        <div className="proof-intro">
          <span className="section-kicker lime-text">The Akira signal</span>
          <h2>Less noise.<br />More next moves.</h2>
        </div>
        <div className="proof-item">
          <Zap size={21} />
          <div>
            <strong>Faster decisions</strong>
            <span>See what needs attention before it becomes a cost.</span>
          </div>
        </div>
        <div className="proof-item">
          <MessageCircle size={21} />
          <div>
            <strong>Smarter recovery</strong>
            <span>Bring high-intent customers back through WhatsApp.</span>
          </div>
        </div>
        <div className="proof-item">
          <Truck size={21} />
          <div>
            <strong>Cleaner delivery</strong>
            <span>Choose the right route across 58 wilayas.</span>
          </div>
        </div>
      </section>

      {/* Split Section 01 */}
      <section className="section-pad split-section">
        <div className="section-copy">
          <span className="section-kicker">01 / Revenue clarity</span>
          <h2>Know where your growth is hiding.</h2>
          <p>
            One operating picture for orders, inventory, couriers, and customer intent. Akira makes the important signal impossible to miss.
          </p>
          <Link to="/dashboard" className="dark-button">
            Open the dashboard <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-head">
            <div>
              <span className="muted-label">This month</span>
              <h3>Business pulse</h3>
            </div>
            <span className="date-pill">Nov 2026</span>
          </div>
          <div className="big-stat">
            <strong>1,284</strong>
            <span>orders processed <b>+18.6%</b></span>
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
            <span><i className="legend lime-bg" /> Delivered</span>
            <span><i className="legend dark-bg" /> In transit</span>
            <span className="trend">+28.4% this month</span>
          </div>
        </div>
      </section>

      {/* Simulator Section 02 */}
      <section className="section-pad simulator-section">
        <div className="section-copy">
          <span className="section-kicker">02 / Anti-retour intelligence</span>
          <h2>Ship with a little more certainty.</h2>
          <p>
            Test the signal behind an order before you spend on delivery. This is the same thinking that powers every Akira workspace.
          </p>
          <div className="signal-list">
            <span><ShieldCheck size={17} /> Phone quality</span>
            <span><PackageCheck size={17} /> Wilaya context</span>
            <span><Truck size={17} /> Delivery preference</span>
          </div>
        </div>

        <form className="simulator-card" onSubmit={(event) => event.preventDefault()}>
          <div className="simulator-head">
            <div>
              <span className="muted-label">Live simulator</span>
              <h3>Order confidence</h3>
            </div>
            <span className="pulse-label"><i /> Running</span>
          </div>
          <label>
            Customer phone
            <input value={testPhone} onChange={(event) => setTestPhone(event.target.value)} />
          </label>
          <div className="field-grid">
            <label>
              Wilaya
              <select value={testWilaya} onChange={(event) => setTestWilaya(event.target.value)}>
                {ALGERIA_WILAYAS.slice(0, 12).map((wilaya) => (
                  <option key={wilaya.code} value={wilaya.code}>
                    {wilaya.code} · {wilaya.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Delivery
              <select value={testDeliveryType} onChange={(event) => setTestDeliveryType(event.target.value)}>
                <option>Home</option>
                <option>Stop-Desk</option>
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
                {score >= 80 ? 'LOW RISK' : score >= 60 ? 'REVIEW NEEDED' : 'HIGH RISK'}
              </span>
              <p>
                {score >= 80 
                  ? 'This order looks ready to move. Keep the momentum.' 
                  : 'Akira recommends a quick confirmation before shipping.'}
              </p>
            </div>
          </div>
          <button className="lime-button full-button" type="submit">
            Run another check <ArrowUpRight size={17} />
          </button>
        </form>
      </section>

      {/* Modules Grid 03 */}
      <section className="section-pad modules-section">
        <div className="section-heading">
          <span className="section-kicker">03 / One calm operating system</span>
          <h2>Everything your next<br /><em>good decision</em> needs.</h2>
        </div>
        <div className="module-grid">
          <Link to="/dashboard/marketing/recovery" className="module-card">
            <MessageCircle />
            <span>Recover more carts</span>
            <p>Turn abandoned checkouts into conversations that convert.</p>
            <ArrowUpRight />
          </Link>
          <Link to="/dashboard/inventory" className="module-card">
            <Boxes />
            <span>Protect your stock</span>
            <p>Know what is available, reserved, incoming, and at risk.</p>
            <ArrowUpRight />
          </Link>
          <Link to="/dashboard/analytics/locations" className="module-card">
            <BarChart3 />
            <span>Read your territory</span>
            <p>Compare delivery performance across every wilaya.</p>
            <ArrowUpRight />
          </Link>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section-pad faq-section">
        <div className="faq-intro">
          <span className="section-kicker">Good questions</span>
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

      {/* Bottom CTA with Halftone Wave Background Accent */}
      <section style={{ margin: '0 0 0 0' }}>
        <HalftoneWaveBackground bgColor="#0d1a0d" dotColor="216, 255, 0" minRadius={1} maxRadius={4.2} gap={20}>
          <div className="cta-section" style={{ background: 'transparent' }}>
            <div>
              <SignalMark size={28} />
              <span className="section-kicker">Ready when you are</span>
              <h2>Make room for<br /><em>better commerce.</em></h2>
            </div>
            <Link to="/register" className="lime-button">
              Start with Akira <ArrowUpRight size={17} />
            </Link>
          </div>
        </HalftoneWaveBackground>
      </section>
    </div>
  );
}
