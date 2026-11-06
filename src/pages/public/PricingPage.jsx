import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';
import { ArrowUpRight, Check, X, ShieldCheck } from 'lucide-react';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [enterpriseModalOpen, setEnterpriseModalOpen] = useState(false);
  const [chargilyModalOpen, setChargilyModalOpen] = useState(false);
  const [selectedPlanForUpgrade, setSelectedPlanForUpgrade] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const { user, upgradePlan } = useAkira();
  const navigate = useNavigate();

  const handleSelectPlan = (plan) => {
    if (plan.id === 'enterprise') return setEnterpriseModalOpen(true);
    if (!user) return navigate('/register');
    setSelectedPlanForUpgrade(plan);
    setChargilyModalOpen(true);
    setPaymentSuccess(false);
  };
  const handleConfirmChargilyPayment = () => {
    if (!selectedPlanForUpgrade) return;
    upgradePlan(selectedPlanForUpgrade.id, isAnnual ? 'annual' : 'monthly');
    setPaymentSuccess(true);
    setTimeout(() => { setChargilyModalOpen(false); navigate('/dashboard/billing'); }, 1500);
  };
  const visiblePlans = SUBSCRIPTION_PLANS.filter((plan) => ['starter', 'pro', 'business'].includes(plan.id));

  return <div className="pricing-page">
    <section className="pricing-intro"><span className="pricing-kicker"><i /> Simple plans for serious commerce</span><h1>Simple, transparent<br /><em>pricing.</em></h1><p>Choose a plan that fits the way your business works. No hidden fees, no surprises—just straightforward pricing for better operations.</p><div className="billing-toggle"><button className={!isAnnual ? 'selected' : ''} onClick={() => setIsAnnual(false)}>Monthly</button><button className={isAnnual ? 'selected' : ''} onClick={() => setIsAnnual(true)}>Annual <span>Save 20%</span></button></div></section>
    <section className="pricing-grid">{visiblePlans.map((plan) => { const isCurrent = user?.planId === plan.id; const displayPrice = isAnnual ? Math.round(plan.priceAnnual / 12) : plan.priceMonthly; const featured = plan.id === 'pro'; return <article key={plan.id} className={`price-card ${featured ? 'featured' : ''}`}>
      <div><div className="price-card-head"><div className="price-icon">{featured ? '✦' : '●'}</div><h2>{plan.name}</h2>{featured && <span className="popular-tag">Most popular</span>}</div><p className="price-tagline">{plan.tagline}</p><div className="price-amount"><span>{plan.id === 'enterprise' ? 'Custom' : `${displayPrice.toLocaleString()} DZD`}</span>{plan.id !== 'enterprise' && <small>/ month</small>}</div><div className="ideal-label">Ideal for:</div><p className="ideal-copy">{plan.id === 'starter' ? 'Small businesses and first-time merchants.' : plan.id === 'pro' ? 'Growing brands ready to reduce returns.' : 'High-velocity brands and teams.'}</p><div className="plan-limit"><span>Up to <b>{plan.orderLimit.toLocaleString()}</b> orders / month</span><span><b>{plan.storefrontsLimit}</b> storefront{plan.storefrontsLimit > 1 ? 's' : ''}</span></div><ul>{plan.features.slice(0, featured ? 6 : 4).map((feature) => <li key={feature}><Check size={14} /> {feature}</li>)}</ul></div>
      <div className="price-card-action">{isCurrent ? <div className="current-plan">Current plan · {user.billingCycle}</div> : <button onClick={() => handleSelectPlan(plan)} className={featured ? 'price-cta bright' : 'price-cta'}>{plan.id === 'enterprise' ? 'Talk to us' : 'Get started'} <ArrowUpRight size={16} /></button>}</div>
    </article>; })}</section>
    <section className="pricing-footnote"><div><ShieldCheck size={19} /><span>All plans include secure DZD billing through Chargily Pay, Edahabia, and CIB.</span></div><Link to="/faq">Questions about plans? Read the FAQ <ArrowUpRight size={15} /></Link></section>

    {chargilyModalOpen && selectedPlanForUpgrade && <div className="pricing-modal-backdrop"><div className="pricing-modal"><button className="modal-close" onClick={() => setChargilyModalOpen(false)}><X /></button>{paymentSuccess ? <div className="payment-success"><ShieldCheck size={46} /><h3>Payment confirmed</h3><p>Your {selectedPlanForUpgrade.name} plan is active. Taking you to billing.</p></div> : <><span className="pricing-kicker"><i /> Secure DZD checkout</span><h3>Upgrade to {selectedPlanForUpgrade.name}</h3><div className="modal-price">{(isAnnual ? selectedPlanForUpgrade.priceAnnual : selectedPlanForUpgrade.priceMonthly).toLocaleString()} DZD <small>{isAnnual ? 'annual' : 'monthly'}</small></div><div className="payment-options"><button className="payment-option selected"><b>Edahabia</b><span>BaridiMob / Algérie Poste</span></button><button className="payment-option"><b>CIB</b><span>All Algerian banks</span></button></div><button className="price-cta bright full-price-cta" onClick={handleConfirmChargilyPayment}>Confirm and pay <ArrowUpRight size={16} /></button></>}</div></div>}
    {enterpriseModalOpen && <div className="pricing-modal-backdrop"><div className="pricing-modal"><button className="modal-close" onClick={() => setEnterpriseModalOpen(false)}><X /></button><span className="pricing-kicker"><i /> Enterprise plans</span><h3>Let’s build the right setup.</h3><p className="modal-description">For teams shipping more than 5,000 parcels a month or needing dedicated integrations and support.</p><div className="enterprise-fields"><input placeholder="Company name" /><input placeholder="Algerian contact number" /><input placeholder="Work email" /></div><button className="price-cta bright full-price-cta" onClick={() => setEnterpriseModalOpen(false)}>Send inquiry <ArrowUpRight size={16} /></button></div></div>}
  </div>;
}
