import React from 'react';
import { useAkira } from '../../context/AkiraContext';
import { CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OnboardingBar() {
  const { onboardingSteps } = useAkira();

  const steps = [
    { key: 'accountCreated', label: '1. Compte Marchand', done: onboardingSteps.accountCreated },
    { key: 'businessProfile', label: '2. Profil Boutique', done: onboardingSteps.businessProfile },
    { key: 'firstProduct', label: '3. Premier Produit', done: onboardingSteps.firstProduct },
    { key: 'courierConfigured', label: '4. Yalidine Express', done: onboardingSteps.courierConfigured },
    { key: 'whatsappConfigured', label: '5. WhatsApp COD', done: onboardingSteps.whatsappConfigured },
    { key: 'storefrontPublished', label: '6. Storefront Publié', done: onboardingSteps.storefrontPublished },
    { key: 'firstOrderReceived', label: '7. Première Vente', done: onboardingSteps.firstOrderReceived },
  ];

  const completedCount = steps.filter(s => s.done).length;
  const progressPercent = Math.round((completedCount / steps.length) * 100);

  return (
    <div className="bg-[#0e0a07] border-b border-[#e6b98d]/10 px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4 font-sans text-xs">
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#e6b98d] font-bold text-[11px] uppercase tracking-wider">
          <Sparkles className="w-3 h-3" />
          <span>Onboarding: {completedCount}/{steps.length} ({progressPercent}%)</span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto text-xs">
          {steps.map((st) => (
            <span 
              key={st.key}
              className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                st.done 
                  ? 'text-[#fbf7f0] bg-[#18120c] border border-[#e6b98d]/14' 
                  : 'text-[#a69580] bg-transparent'
              }`}
            >
              {st.label}
            </span>
          ))}
        </div>
      </div>

      <Link
        to="/store/dzair-tech"
        target="_blank"
        className="text-xs font-semibold text-[#c8864e] hover:text-[#fbf7f0] flex items-center gap-1 transition"
      >
        <span>Tester le Tunnel Client</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
