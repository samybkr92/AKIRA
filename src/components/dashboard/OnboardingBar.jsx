import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, X } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';

/** Thin setup strip under the top bar; disappears once every step is done or the merchant hides it. */
export default function OnboardingBar() {
  const { onboardingSteps, language } = useAkira();
  const L = (fr, en, ar) => (language === 'ar' ? ar : language === 'en' ? en : fr);
  const [dismissed, setDismissed] = useState(() => {
    try { return localStorage.getItem('akira_onboarding_dismissed') === 'true'; } catch { return false; }
  });

  const steps = [
    { key: 'businessProfile', to: '/dashboard/settings', label: L('Profil de la boutique', 'Store profile', 'ملف المتجر') },
    { key: 'firstProduct', to: '/dashboard/products', label: L('Premier produit', 'First product', 'أول منتج') },
    { key: 'courierConfigured', to: '/dashboard/couriers', label: L('Transporteur', 'Courier', 'شركة التوصيل') },
    { key: 'whatsappConfigured', to: '/dashboard/whatsapp', label: 'WhatsApp' },
    { key: 'storefrontPublished', to: '/dashboard/storefront', label: L('Boutique en ligne', 'Storefront', 'المتجر') },
    { key: 'firstOrderReceived', to: '/dashboard/orders', label: L('Première commande', 'First order', 'أول طلبية') },
  ];
  const done = steps.filter((s) => onboardingSteps[s.key]).length;
  const next = steps.find((s) => !onboardingSteps[s.key]);
  if (dismissed || !next) return null;

  const hide = () => {
    setDismissed(true);
    try { localStorage.setItem('akira_onboarding_dismissed', 'true'); } catch { /* storage unavailable */ }
  };

  return (
    <div className="ui-setup">
      <span className="ui-setup-txt">{L('Configuration', 'Setup', 'الإعداد')} <b>{done} / {steps.length}</b></span>
      <span className="ui-setup-bar"><i style={{ width: `${(done / steps.length) * 100}%` }} /></span>
      <Link to={next.to} className="ui-link">{L('Étape suivante', 'Next step', 'الخطوة التالية')} : {next.label}<ChevronRight size={14} /></Link>
      <button type="button" className="ui-icon-btn" onClick={hide} aria-label={L('Masquer', 'Hide', 'إخفاء')}><X size={15} /></button>
    </div>
  );
}
