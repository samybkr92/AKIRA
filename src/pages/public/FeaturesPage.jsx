import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  MapPin, 
  Boxes, 
  MessageSquare, 
  Bot, 
  Truck, 
  BarChart3, 
  Check, 
  ArrowUpRight,
  Zap,
  Sparkles
} from 'lucide-react';

function SignalMark({ size = 18 }) {
  return (
    <span className="signal-mark" style={{ width: size, height: size }} aria-hidden="true">
      <span /><span /><span />
    </span>
  );
}

export default function FeaturesPage() {
  const [activeTab, setActiveTab] = useState('antiretour');

  const features = [
    {
      id: 'antiretour',
      icon: ShieldCheck,
      title: 'Anti-Retour Intelligence',
      badge: 'Core Engine',
      tagline: 'Eliminate phantom orders before paying shipping fees.',
      description: 'In Algeria, every rejected parcel costs between 800 and 1,400 DZD in return delivery fees. Akira analyzes operator prefixes (Mobilis, Djezzy, Ooredoo), postal matching across 58 wilayas, and buyer intent to calculate an instant 0–100 confidence score.',
      points: [
        'Algorithmic validation of incomplete and fake Algerian mobile numbers',
        'Cross-referencing with nationwide high-risk delivery patterns',
        'Mandatory WhatsApp bilingual confirmation for low-confidence orders',
        'Automatic Stop-Desk recommendation for high-friction wilayas',
        'Live tracking of net money saved in DZD before dispatch'
      ],
      metricNumber: '94%',
      metricLabel: 'Average Delivery Rate',
      metricNote: 'Based on verified merchant cohorts',
      ctaLink: '/dashboard',
      ctaText: 'Explore in Dashboard'
    },
    {
      id: 'checkout',
      icon: Zap,
      title: 'Smart COD Checkout',
      badge: 'High Conversion',
      tagline: 'The fastest, cleanest 1-page checkout for Algerian mobile shoppers.',
      description: 'Tailored specifically for local buyers on 3G and 4G networks: 3-step streamlined input, official 58-wilaya dropdown with real-time Stop-Desk vs Home shipping fee calculation, and integrated Chargily Pay for Edahabia and CIB card prepayments.',
      points: [
        'Ultra-light 1-page form designed for slow mobile connections',
        'Official 58 Wilaya selector with dynamic commune auto-population',
        'Transparent shipping costs per delivery mode (Stop-Desk vs Home)',
        'Built-in BaridiMob / Edahabia / CIB card prepayment incentive',
        'Compliant abandoned checkout capture for automated recovery'
      ],
      metricNumber: '< 20s',
      metricLabel: 'Average Checkout Time',
      metricNote: 'Mobile optimized experience',
      ctaLink: '/store/dzair-tech',
      ctaText: 'Test Live Checkout'
    },
    {
      id: 'whatsapp',
      icon: MessageSquare,
      title: 'WhatsApp Automation',
      badge: 'Retention & Speed',
      tagline: 'Automate order confirmations in Darija and French.',
      description: 'Send interactive WhatsApp messages with 1-click confirmation buttons. Free your phone operators from routine verification calls while keeping a verifiable audit trail for every single order before packing.',
      points: [
        'Interactive button templates: [Confirmer] & [Annuler]',
        'Native dynamic message variables in Algerian Darija & French',
        'Automatic tracking number dispatch for Yalidine & ZR Express',
        'Two-way reply syncing with real-time order status updates',
        'Strict WhatsApp business quota and opt-out compliance'
      ],
      metricNumber: '82%',
      metricLabel: 'Confirmation Rate',
      metricNote: 'Within 30 minutes of checkout',
      ctaLink: '/dashboard/marketing/recovery',
      ctaText: 'Open WhatsApp Recovery'
    },
    {
      id: 'logistics',
      icon: Truck,
      title: 'Logistics Automation',
      badge: 'Courier Integrations',
      tagline: 'Mass thermal waybill generation & multi-courier dispatch.',
      description: 'Connect your merchant accounts with Yalidine Express, ZR Express, Maystro, and Procolis. Generate official 100x150mm thermal labels in 1 click and automatically sync parcel statuses from pickup to final cash collection.',
      points: [
        'Bulk label printing in thermal 100x150mm and PDF A4 formats',
        'Intelligent courier selection based on historical wilaya delivery speed',
        'Real-time status tracking: Dispatched, At Hub, Delivered, Returned',
        'Automated daily pickup scheduling with courier partners',
        'Direct cash-on-delivery reconciliation against courier remittances'
      ],
      metricNumber: '1-Click',
      metricLabel: 'Bordereau Generation',
      metricNote: 'Official carrier barcodes',
      ctaLink: '/dashboard',
      ctaText: 'View Courier Integration'
    },
    {
      id: 'analytics',
      icon: BarChart3,
      title: 'Wilaya & Regional Intelligence',
      badge: '58 Wilayas',
      tagline: 'See exactly where your store is making and losing money.',
      description: 'Explore delivery performance across all 58 wilayas on an interactive map. Compare home vs stop-desk delivery success, isolate high-return zones, and fine-tune your TikTok and Meta ad spend by geographic profitability.',
      points: [
        'Interactive 58 Wilaya map with switchable metrics (orders, returns, margin)',
        'Commune-level drill down for high-volume urban centers',
        'Direct performance benchmarking: Yalidine vs ZR Express by zone',
        'Net profit calculation after factoring in courier and return fees',
        'Instant CSV export for finance and accounting reconciliations'
      ],
      metricNumber: '58',
      metricLabel: 'Supported Wilayas',
      metricNote: 'Including Southern territories',
      ctaLink: '/dashboard/analytics/locations',
      ctaText: 'Open Wilaya Analytics'
    },
    {
      id: 'inventory',
      icon: Boxes,
      title: 'Smart Inventory Intelligence',
      badge: 'Stock Protection',
      tagline: 'Prevent stockouts and inspect returned parcels safely.',
      description: 'Track available, reserved, incoming, and damaged inventory in real time. Incoming returns are placed in quarantine inspection rather than blindly returned to sellable stock, protecting your customer promise.',
      points: [
        'Real-time reservation upon checkout and immediate release on cancellation',
        'Quarantine return inspection workflow before restock',
        'Configurable low stock warning thresholds with alert notifications',
        'Demand forecasting based on historical sales and order velocity',
        'Supplier purchase order logging with unit cost tracking'
      ],
      metricNumber: '100%',
      metricLabel: 'Stock Accuracy',
      metricNote: 'Quarantine verification',
      ctaLink: '/dashboard/inventory',
      ctaText: 'Open Inventory Manager'
    },
    {
      id: 'assistant',
      icon: Bot,
      title: 'AI Merchant Assistant',
      badge: 'Operational Copilot',
      tagline: 'Ask questions about your data in French, Darija, or English.',
      description: 'Your 24/7 commerce copilot. Ask Akira about daily cash flow, which wilayas are driving returns this week, or which SKUs need immediate restocking—all backed by your live operational data.',
      points: [
        'Context-aware responses grounded in your actual orders and metrics',
        'Natural language queries in Darija, French, and English',
        'Automated weekly operational summaries and bottleneck alerts',
        'Fast actions: drafting WhatsApp recovery campaigns directly from chat',
        'Role-scoped security respecting merchant team permissions'
      ],
      metricNumber: '24/7',
      metricLabel: 'Operational Assistant',
      metricNote: 'Powered by Akira Engine',
      ctaLink: '/dashboard',
      ctaText: 'Launch Merchant Assistant'
    }
  ];

  const currentFeature = features.find(f => f.id === activeTab) || features[0];

  return (
    <div className="page-shell">
      {/* Intro */}
      <section className="page-intro">
        <div className="page-kicker">
          <i /> Akira Product Architecture
        </div>
        <h1>
          Engineered for the realities of<br />
          <em>Algerian commerce.</em>
        </h1>
        <p>
          Every module in Akira is built around a single priority: protecting your cash-on-delivery margins and turning operational friction into measurable momentum.
        </p>
      </section>

      {/* Feature Tab Selector */}
      <nav className="feature-nav-grid" aria-label="Product features">
        {features.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`feature-nav-btn ${isActive ? 'active' : ''}`}
            >
              <Icon size={14} />
              <span>{item.title}</span>
            </button>
          );
        })}
      </nav>

      {/* Featured Hero Card */}
      <section className="feature-hero-card">
        <div className="feature-hero-copy">
          <span className="feature-badge">{currentFeature.badge}</span>
          <h2>{currentFeature.title}</h2>
          <p className="feature-tagline">{currentFeature.tagline}</p>
          <p className="feature-desc">{currentFeature.description}</p>
          
          <ul className="feature-points">
            {currentFeature.points.map((point) => (
              <li key={point}>
                <Check size={16} />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <Link to={currentFeature.ctaLink} className="lime-button">
            {currentFeature.ctaText} <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="feature-visual-panel">
          <div className="feature-visual-header">
            <span>LIVE METRIC</span>
            <span>ALGERIA COD ENGINE</span>
          </div>
          <div className="feature-visual-metric">
            <strong>{currentFeature.metricNumber}</strong>
            <span>{currentFeature.metricLabel}</span>
          </div>
          <div className="feature-visual-footer">
            <span>{currentFeature.metricNote}</span>
            <span>V4.0 VERIFIED</span>
          </div>
        </div>
      </section>

      {/* Complete Product Grid */}
      <section className="section-pad" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <div className="section-heading">
          <span className="section-kicker">All 7 Modules</span>
          <h2>Complete operational coverage.</h2>
        </div>

        <div className="feature-cards-grid">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <article key={feat.id} className="feature-card-item">
                <div>
                  <div className="feature-card-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{feat.title}</h3>
                  <p>{feat.tagline}</p>
                </div>
                <button
                  onClick={() => {
                    setActiveTab(feat.id);
                    window.scrollTo({ top: 280, behavior: 'smooth' });
                  }}
                  className="card-link"
                  style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }}
                >
                  View full details <ArrowUpRight size={14} />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="cta-section" style={{ borderRadius: 28, marginTop: 40 }}>
        <div>
          <SignalMark size={28} />
          <span className="section-kicker">Get started today</span>
          <h2>
            Make your commerce<br />
            <em>calm and profitable.</em>
          </h2>
        </div>
        <Link to="/register" className="lime-button">
          Build your workspace <ArrowUpRight size={17} />
        </Link>
      </section>
    </div>
  );
}
