import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Search, ArrowUpRight } from 'lucide-react';

function SignalMark({ size = 18 }) {
  return (
    <span className="signal-mark" style={{ width: size, height: size }} aria-hidden="true">
      <span /><span /><span />
    </span>
  );
}

export default function FaqPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(0);

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'setup', label: 'Setup & Onboarding' },
    { id: 'logistics', label: 'Logistics & 58 Wilayas' },
    { id: 'billing', label: 'Billing & Chargily Pay' },
    { id: 'antiretour', label: 'Anti-Retour Intelligence' },
    { id: 'privacy', label: 'Data & Privacy' },
  ];

  const faqItems = [
    {
      category: 'setup',
      q: "How fast can I launch my first storefront on Akira?",
      a: "Under 10 minutes. Our guided onboarding takes you step-by-step: enter your merchant business name, add your first products with variants, connect your Yalidine or ZR Express credentials, and publish your branded checkout link immediately."
    },
    {
      category: 'setup',
      q: "Can I connect my own custom domain (.dz or .com)?",
      a: "Yes. From the Pro plan onwards, you can link your custom domain (e.g., store.brand.dz) with free, automatic SSL certificates and full CDN acceleration."
    },
    {
      category: 'logistics',
      q: "How does the automatic routing between Yalidine and ZR Express work?",
      a: "Akira maintains a historical performance index for all 58 wilayas. Depending on whether your buyer selects Home delivery or Stop-Desk agence pickup, the engine highlights or assigns the carrier that historically delivers faster and has the lowest return rate in that specific postal zone."
    },
    {
      category: 'logistics',
      q: "Are the 10 newly created Southern Wilayas fully supported?",
      a: "Yes. Akira V4.0 supports the complete official administrative structure of Algeria, from Adrar 01 through El Meniaa 58, including Timimoun, In Salah, Djanet, Bordj Badji Mokhtar, In Guezzam, Touggourt, and Béni Abbès with distinct carrier fee matrices."
    },
    {
      category: 'billing',
      q: "How do subscription payments work in Algerian Dinars (DZD)?",
      a: "Payments are processed securely in DZD via the official Chargily Pay V2 gateway. You can pay with your Algérie Poste Edahabia card (BaridiMob) or any local CIB interbank card with instant server-side verification and downloadable invoices."
    },
    {
      category: 'billing',
      q: "What happens if my store exceeds its monthly order allowance?",
      a: "Your storefront never stops accepting orders. Akira switches to transparent, pay-as-you-go overage (e.g. +10 DZD per extra order on Pro), and sends proactive notifications once you hit 80% and 100% of your allowance."
    },
    {
      category: 'antiretour',
      q: "Does the anti-retour engine automatically cancel suspicious orders?",
      a: "No. Akira never cancels an order arbitrarily. Instead, orders are tagged with confidence scores (Safe, Review, High-Risk) and routed into protective workflows: requiring a WhatsApp confirmation click, suggesting Stop-Desk pickup, or flagging the order for your call team before packing."
    },
    {
      category: 'antiretour',
      q: "How does quarantine inspection work for returned parcels?",
      a: "When a courier returns an undelivered parcel, Akira places it in quarantine inventory instead of automatically returning it to sellable stock. A member of your team inspects the packaging, notes any damage, and approves restock with full audit accountability."
    },
    {
      category: 'privacy',
      q: "Is my customer data and sales volume kept confidential?",
      a: "Strictly. Every merchant database is logically isolated. Akira never aggregates, trades, or exposes your customer phone numbers, margin data, or top-selling product details to third parties."
    }
  ];

  const filteredItems = faqItems.filter(item => {
    const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchSearch = item.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        item.a.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="page-shell">
      {/* Intro */}
      <section className="page-intro">
        <div className="page-kicker">
          <i /> Knowledge Base
        </div>
        <h1>
          Clear answers<br />
          <em>before you start.</em>
        </h1>
        <p>
          Everything you need to know about setting up your workspace, courier integrations, DZD billing, and order risk intelligence.
        </p>

        {/* Search Input */}
        <div style={{ maxWidth: 460, margin: '28px auto 0', position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#77786c' }} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions by keyword..."
            style={{
              width: '100%',
              padding: '13px 16px 13px 44px',
              borderRadius: 999,
              border: '1px solid var(--line)',
              background: 'white',
              fontSize: 14,
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>
      </section>

      {/* Category Pills */}
      <nav className="feature-nav-grid" aria-label="FAQ categories">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`feature-nav-btn ${selectedCategory === cat.id ? 'active' : ''}`}
          >
            {cat.label}
          </button>
        ))}
      </nav>

      {/* Accordion List */}
      <section style={{ maxWidth: 840, margin: '0 auto', background: '#f7f5ee', border: '1px solid var(--line)', borderRadius: 24, padding: '10px 32px' }}>
        {filteredItems.length === 0 ? (
          <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--muted)' }}>
            No questions matching your query.
          </div>
        ) : (
          filteredItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="faq-item">
                <button onClick={() => setOpenIndex(isOpen ? -1 : idx)}>
                  <span>{item.q}</span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {isOpen && <p>{item.a}</p>}
              </div>
            );
          })
        )}
      </section>

      {/* Footnote Card */}
      <section className="location-banner" style={{ marginTop: 60 }}>
        <div>
          <span className="section-kicker" style={{ color: 'var(--lime)' }}>Need more guidance?</span>
          <h2>Have a question not listed here?</h2>
          <p>
            Our merchant operations specialists are available by phone, WhatsApp, and email to guide your team through any setup scenario.
          </p>
        </div>
        <Link to="/contact" className="lime-button" style={{ flexShrink: 0 }}>
          Contact support <ArrowUpRight size={17} />
        </Link>
      </section>
    </div>
  );
}
