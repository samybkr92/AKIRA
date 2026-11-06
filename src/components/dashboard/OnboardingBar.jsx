import React from 'react';
import { useAkira } from '../../context/AkiraContext';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OnboardingBar() {
  const { onboardingSteps } = useAkira();

  const steps = [
    { key: 'accountCreated', label: '1. Compte Marchand', done: onboardingSteps.accountCreated },
    { key: 'businessProfile', label: '2. Profil Boutique', done: onboardingSteps.businessProfile },
    { key: 'firstProduct', label: '3. Premier Produit', done: onboardingSteps.firstProduct },
    { key: 'courierConfigured', label: '4. Transporteur (Yalidine)', done: onboardingSteps.courierConfigured },
    { key: 'whatsappConfigured', label: '5. WhatsApp COD', done: onboardingSteps.whatsappConfigured },
    { key: 'storefrontPublished', label: '6. Storefront Publié', done: onboardingSteps.storefrontPublished },
    { key: 'firstOrderReceived', label: '7. Première Commande', done: onboardingSteps.firstOrderReceived },
  ];

  const completedCount = steps.filter(s => s.done).length;
  const progressPercent = Math.round((completedCount / steps.length) * 100);

  return (
    <div className="bg-[#050507] border-b border-white/10 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
      <div className="flex items-center gap-3">
        <span className="text-[10px] uppercase tracking-wider text-white font-bold bg-[#c47c3e] px-2 py-0.5 rounded">
          ONBOARDING : {completedCount}/{steps.length} ({progressPercent}%)
        </span>
        <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto text-[10px] text-[#A1A1A6]">
          {steps.map((st) => (
            <span 
              key={st.key}
              className={`px-2 py-0.5 rounded ${
                st.done ? 'text-white bg-white/10' : 'text-[#6E6E73]'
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
        className="text-[10px] uppercase tracking-wider text-[#c47c3e] hover:underline font-bold flex items-center gap-1"
      >
        <span>Tester le Tunnel Storefront</span>
        <ChevronRight className="w-3 h-3" />
      </Link>
    </div>
  );
}
