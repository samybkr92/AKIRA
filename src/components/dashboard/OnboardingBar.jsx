import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Sparkles, ChevronRight, X, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OnboardingBar() {
  const { onboardingSteps, language } = useAkira();
  const isAr = language === 'ar';
  const [dismissed, setDismissed] = useState(() => {
    return localStorage.getItem('akira_onboarding_dismissed') === 'true';
  });

  const steps = [
    { key: 'accountCreated', label: isAr ? 'الحساب' : 'Compte', done: onboardingSteps.accountCreated },
    { key: 'businessProfile', label: isAr ? 'الملف' : 'Profil', done: onboardingSteps.businessProfile },
    { key: 'firstProduct', label: isAr ? 'المنتجات' : 'Produits', done: onboardingSteps.firstProduct },
    { key: 'courierConfigured', label: isAr ? 'التوصيل' : 'Yalidine', done: onboardingSteps.courierConfigured },
    { key: 'whatsappConfigured', label: isAr ? 'واتساب' : 'WhatsApp', done: onboardingSteps.whatsappConfigured },
    { key: 'storefrontPublished', label: isAr ? 'المتجر' : 'Storefront', done: onboardingSteps.storefrontPublished },
    { key: 'firstOrderReceived', label: isAr ? 'المبيعات' : 'Vente', done: onboardingSteps.firstOrderReceived },
  ];

  const completedCount = steps.filter(s => s.done).length;
  const progressPercent = Math.round((completedCount / steps.length) * 100);

  if (dismissed || progressPercent === 100) {
    // When 100% completed or dismissed, do not clutter the page
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem('akira_onboarding_dismissed', 'true');
  };

  return (
    <div className="bg-[#120d09] border-b border-[#d6b8a4]/10 px-5 sm:px-8 py-2.5 flex items-center justify-between gap-4 font-sans text-xs">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#6b3d24]/20 border border-[#6b3d24]/40 text-[#d6b8a4] font-bold text-[11px] uppercase tracking-wider">
          <Sparkles className="w-3 h-3 text-[#b08468]" />
          <span>{isAr ? `إعداد المتجر: ${completedCount}/${steps.length}` : `Démarrage: ${completedCount}/${steps.length}`}</span>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          {steps.map((st) => (
            <span 
              key={st.key}
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                st.done 
                  ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20' 
                  : 'text-[#a69580] bg-[#18120c]'
              }`}
            >
              {st.done && <CheckCircle2 className="w-3 h-3" />}
              <span>{st.label}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/store/dzair-tech"
          target="_blank"
          className="text-xs font-semibold text-[#b08468] hover:text-[#fbf7f0] flex items-center gap-1 transition"
        >
          <span>{isAr ? 'معاينة المتجر' : 'Voir Storefront'}</span>
          <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
        </Link>
        <button
          onClick={handleDismiss}
          className="p-1 rounded-full text-[#a69580] hover:text-[#fbf7f0] hover:bg-white/[0.05] transition"
          title={isAr ? 'إخفاء' : 'Masquer'}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
