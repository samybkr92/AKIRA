import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowUpRight } from 'lucide-react';

function SignalMark({ size = 18 }) {
  return (
    <span className="signal-mark" style={{ width: size, height: size }} aria-hidden="true">
      <span /><span /><span />
    </span>
  );
}

export function LegalLayout({ title, subtitle, lastUpdated = "4 Novembre 2026", children }) {
  return (
    <div className="page-shell">
      <section className="page-intro" style={{ marginBottom: 36 }}>
        <div className="page-kicker">
          <i /> Contractual Framework • Algeria
        </div>
        <h1>{title}</h1>
        <p>{subtitle} • Last revised: {lastUpdated}</p>
      </section>

      <div className="legal-shell">
        {/* Legal Warning Notice */}
        <div className="legal-warning-box">
          <strong>Mandatory Notice Prior to Commercial Launch</strong>
          This document represents standard contractual SaaS &amp; COD commerce architecture for Algeria. In accordance with the Akira commercial specification, all terms must be formally reviewed and approved by a qualified attorney registered with the Algiers Bar prior to mass commercial roll-out.
        </div>

        {/* Content */}
        <div className="legal-doc-content">
          {children}
        </div>

        {/* Legal links footer */}
        <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--line)', display: 'flex', flexWrap: 'wrap', gap: 18, fontSize: 12, color: '#77786c' }}>
          <Link to="/terms" style={{ color: 'var(--ink)', fontWeight: 700 }}>Terms of Service</Link>
          <span>•</span>
          <Link to="/privacy" style={{ color: 'var(--ink)', fontWeight: 700 }}>Privacy Policy</Link>
          <span>•</span>
          <Link to="/cookies" style={{ color: 'var(--ink)', fontWeight: 700 }}>Cookie Policy</Link>
          <span>•</span>
          <Link to="/acceptable-use" style={{ color: 'var(--ink)', fontWeight: 700 }}>Acceptable Use</Link>
          <span>•</span>
          <Link to="/refund-policy" style={{ color: 'var(--ink)', fontWeight: 700 }}>Subscriptions &amp; Refunds</Link>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <LegalLayout 
      title="Terms of Service"
      subtitle="Operating terms governing merchant access to the Akira SaaS platform"
    >
      <h2>1. Purpose and Scope</h2>
      <p>
        These Terms govern the subscription and operational use of the Akira software-as-a-service (SaaS) platform, developed to optimize Cash On Delivery (COD) e-commerce in Algeria through risk analysis, courier integration, and automated customer recovery.
      </p>

      <h2>2. Merchant Obligations and Consent</h2>
      <p>
        Merchants using Akira agree to conduct business in accordance with Algerian law (Law 18-05 on Electronic Commerce). Merchants warrant that all customer communication, including WhatsApp recovery reminders, is dispatched strictly with appropriate customer consent and opt-out capabilities.
      </p>

      <h2>3. Courier Integrations (Yalidine, ZR Express)</h2>
      <p>
        Akira facilitates automated waybill generation and API dispatch through merchant-provided API credentials for licensed courier services (e.g. Yalidine Express, ZR Express). Akira acts as a software intermediary and does not directly assume the physical transportation of goods.
      </p>

      <h2>4. Subscriptions, DZD Billing &amp; Fair Usage</h2>
      <p>
        Platform subscriptions are billed in Algerian Dinars (DZD) through authorized payment providers (Chargily Pay V2). Each plan specifies a monthly order allowance. Overage fees apply transparently if monthly order thresholds are exceeded.
      </p>
    </LegalLayout>
  );
}

export function PrivacyPage() {
  return (
    <LegalLayout 
      title="Privacy Policy"
      subtitle="How Akira protects and handles merchant and end-buyer data"
    >
      <h2>1. Commitment to Data Sovereignty</h2>
      <p>
        Akira operates on strict workspace isolation principles. Under no circumstances does Akira sell, rent, or monetize merchant customer lists, telephone records, or operational performance metrics.
      </p>

      <h2>2. Customer Contact and Recovery Data</h2>
      <p>
        Buyer phone numbers and addresses collected through Akira storefront checkouts are processed exclusively to fulfill the merchant's commercial transaction, score delivery feasibility, and dispatch automated WhatsApp delivery updates.
      </p>

      <h2>3. Security Architecture</h2>
      <p>
        All communications are secured via TLS encryption. Sensitive credentials, including courier API keys and webhook secrets, are stored in encrypted vaults and never exposed to client-side code.
      </p>
    </LegalLayout>
  );
}

export const PrivacyPolicyPage = PrivacyPage;

export function CookiesPage() {
  return (
    <LegalLayout 
      title="Cookie Policy"
      subtitle="Information on essential and operational cookies utilized across Akira"
    >
      <h2>1. What Cookies We Use</h2>
      <p>
        Akira uses strictly necessary session tokens and authentication cookies required to keep merchants logged in and to preserve abandoned checkout state for recovery purposes.
      </p>

      <h2>2. Analytics Cookies</h2>
      <p>
        Anonymized aggregate performance cookies help optimize platform load times across Algerian mobile carriers (Mobilis, Djezzy, Ooredoo). No third-party ad retargeting cookies are loaded on merchant stores.
      </p>
    </LegalLayout>
  );
}

export const CookiePolicyPage = CookiesPage;

export function AcceptableUsePage() {
  return (
    <LegalLayout 
      title="Acceptable Use Policy"
      subtitle="Permitted commercial uses and strict behavioral prohibitions"
    >
      <h2>1. Permitted Commerce</h2>
      <p>
        Akira is dedicated to lawful digital commerce within the 58 Wilayas of Algeria. Merchants must possess the required commercial registry (Registre du Commerce - CNRC) and fiscal identifiers where mandated by Algerian commercial legislation.
      </p>

      <h2>2. Prohibited Products and Services</h2>
      <p>
        The platform may not be used to sell prohibited substances, counterfeit merchandise, unlicensed pharmaceuticals, or any goods whose distribution violates Algerian public order and customs regulations.
      </p>
    </LegalLayout>
  );
}

export function RefundPolicyPage() {
  return (
    <LegalLayout 
      title="Subscription & Refund Policy"
      subtitle="Terms regarding plan billing, cancellations, and fee reconciliations"
    >
      <h2>1. 14-Day Free Evaluation Period</h2>
      <p>
        Every new merchant is entitled to a 14-day free trial with full feature access to test courier connections, anti-retour scoring, and storefront checkouts before any billing takes effect.
      </p>

      <h2>2. Subscription Cancellations</h2>
      <p>
        Merchants may cancel their monthly or annual subscription at any time directly through the Billing dashboard. Access remains active through the end of the current paid billing cycle.
      </p>

      <h2>3. DZD Invoicing</h2>
      <p>
        Official invoices in DZD compliant with Algerian tax standards are generated automatically for every processed payment and remain downloadable from the merchant dashboard.
      </p>
    </LegalLayout>
  );
}
