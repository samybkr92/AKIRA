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
    <div className="bg-[#080a0f] border-b border-white/[0.08] px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4 font-sans text-xs">
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#c47c3e]/15 border border-[#c47c3e]/30 text-[#d89052] font-bold text-[11px] uppercase tracking-wider">
          <Sparkles className="w-3 h-3" />
          <span>Onboarding: {completedCount}/{steps.length} ({progressPercent}%)</span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto text-xs">
          {steps.map((st) => (
            <span 
              key={st.key}
              className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                st.done 
                  ? 'text-white bg-white/[0.06] border border-white/10' 
                  : 'text-white/40 bg-transparent'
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
        className="text-xs font-semibold text-[#d89052] hover:text-white flex items-center gap-1 transition"
      >
        <span>Tester le Tunnel Client</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
