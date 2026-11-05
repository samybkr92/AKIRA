import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';
import { 
  CheckCircle2, 
  X, 
  ArrowRight, 
  CreditCard, 
  Building2
} from 'lucide-react';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [enterpriseModalOpen, setEnterpriseModalOpen] = useState(false);
  const [chargilyModalOpen, setChargilyModalOpen] = useState(false);
  const [selectedPlanForUpgrade, setSelectedPlanForUpgrade] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const { user, upgradePlan } = useAkira();
  const navigate = useNavigate();

  const handleSelectPlan = (plan) => {
    if (plan.id === 'enterprise') {
      setEnterpriseModalOpen(true);
      return;
    }
    if (!user) {
      navigate('/register');
      return;
    }
    setSelectedPlanForUpgrade(plan);
    setChargilyModalOpen(true);
    setPaymentSuccess(false);
  };

  const handleConfirmChargilyPayment = () => {
    if (selectedPlanForUpgrade) {
      upgradePlan(selectedPlanForUpgrade.id, isAnnual ? 'annual' : 'monthly');
      setPaymentSuccess(true);
      setTimeout(() => {
        setChargilyModalOpen(false);
        navigate('/dashboard/billing');
      }, 1500);
    }
  };

  return (
    <div className="bg-[#050507] text-[#F5F5F7] min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 font-mono">
      
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <span className="text-[11px] uppercase tracking-widest text-[#0044FF] font-bold">
          01 / TARIFICATION TRANSPARENTE EN DINARS ALGÉRIENS
        </span>
        <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight">
          Abonnements & Forfaits AKIRA V4
        </h1>
        <p className="text-sm font-sans text-[#A1A1A6] max-w-xl leading-relaxed">
          Paiement sécurisé par carte Edahabia (BaridiMob) et CIB via Chargily Pay. 14 jours d'essai sans engagement.
        </p>

        {/* Annual Toggle */}
        <div className="inline-flex items-center gap-3 p-1 rounded-full bg-black border border-white/15 text-xs mt-4">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-5 py-2 rounded-full font-bold uppercase transition ${
              !isAnnual ? 'bg-[#0044FF] text-white' : 'text-[#6E6E73] hover:text-white'
            }`}
          >
            Facturation Mensuelle
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-5 py-2 rounded-full font-bold uppercase transition ${
              isAnnual ? 'bg-[#0044FF] text-white' : 'text-[#6E6E73] hover:text-white'
            }`}
          >
            Facturation Annuelle (-20%)
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = user?.planId === plan.id;
          const displayPrice = isAnnual ? Math.round(plan.priceAnnual / 12) : plan.priceMonthly;

          return (
            <div
              key={plan.id}
              className={`p-8 rounded-3xl flex flex-col justify-between transition-all ${
                plan.popular
                  ? 'bg-[#0A0A10] border-2 border-[#0044FF] shadow-[0_0_35px_-5px_rgba(0,68,255,0.4)]'
                  : 'bg-[#08080C] border border-white/10'
              }`}
            >
              <div className="space-y-5">
                <div>
                  <h3 className="text-2xl font-black font-display text-white uppercase">{plan.name}</h3>
                  <p className="text-xs text-[#A1A1A6] font-sans mt-1 min-h-[32px] leading-relaxed">{plan.tagline}</p>
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl font-black font-display text-white">
                    {plan.id === 'enterprise' ? 'Sur Devis' : displayPrice.toLocaleString()}
                    {plan.id !== 'enterprise' && <span className="text-xs text-[#6E6E73]"> DZD/m</span>}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-black border border-white/10 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#6E6E73]">Commandes :</span>
                    <strong className="text-white">{plan.orderLimit} / m</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E6E73]">WhatsApp :</span>
                    <strong className="text-[#0044FF]">{plan.whatsappLimit} / m</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E6E73]">Dépassement :</span>
                    <span className="text-[#00D2FF]">+{plan.overage?.orderPerUnit} DZD</span>
                  </div>
                </div>

                <ul className="space-y-2 text-xs font-sans text-[#A1A1A6] pt-2">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0044FF] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                {isCurrent ? (
                  <div className="w-full py-3 rounded-xl bg-white/10 text-center text-xs font-bold uppercase tracking-wider text-white">
                    Forfait Actuel ({user.billingCycle})
                  </div>
                ) : (
                  <button
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full py-3.5 rounded-xl text-center text-xs font-display font-black uppercase tracking-wider transition ${
                      plan.popular
                        ? 'bg-[#0044FF] text-white hover:bg-[#0038D1]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {plan.id === 'enterprise' ? 'Contacter l’Équipe' : `Passer au ${plan.name}`}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Simulated Chargily Pay Checkout Modal */}
      {chargilyModalOpen && selectedPlanForUpgrade && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-[#09090D] border-2 border-[#0044FF]/40 rounded-3xl max-w-md w-full p-8 space-y-6 shadow-2xl relative font-mono text-xs">
            <button 
              onClick={() => setChargilyModalOpen(false)} 
              className="absolute top-5 right-5 text-[#6E6E73] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0044FF]/20 border border-[#0044FF]/40 flex items-center justify-center text-[#00D2FF]">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold font-display text-white">Chargily Pay V2</h3>
                <p className="text-[10px] text-[#6E6E73]">Passerelle Officielle Algérie (Edahabia / CIB)</p>
              </div>
            </div>

            {paymentSuccess ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="text-lg font-bold font-display text-white">Paiement Validé avec Succès !</h4>
                <p className="text-xs text-[#A1A1A6]">
                  Transaction certifiée. Vos nouveaux quotas sont immédiatement appliqués.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-black border border-white/10 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#6E6E73]">Forfait Sélectionné :</span>
                    <strong className="text-white">{selectedPlanForUpgrade.name} ({isAnnual ? 'Annuel' : 'Mensuel'})</strong>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6E6E73]">Total à Régler :</span>
                    <strong className="text-emerald-400 font-bold">
                      {(isAnnual ? selectedPlanForUpgrade.priceAnnual : selectedPlanForUpgrade.priceMonthly).toLocaleString()} DZD
                    </strong>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-[11px] text-[#A1A1A6]">Choisir la carte de débit :</span>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-black border border-[#0044FF] text-center cursor-pointer">
                      <strong className="block text-amber-300">Carte Edahabia</strong>
                      <span className="text-[9px] text-[#6E6E73]">Algérie Poste</span>
                    </div>
                    <div className="p-3 rounded-xl bg-black border border-white/10 text-center cursor-pointer hover:border-white/30">
                      <strong className="block text-blue-300">Carte CIB</strong>
                      <span className="text-[9px] text-[#6E6E73]">Banques Algérie</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleConfirmChargilyPayment}
                  className="w-full py-4 rounded-xl bg-[#0044FF] hover:bg-[#0038D1] text-white font-display font-black text-xs uppercase tracking-wider shadow-lg transition"
                >
                  Confirmer le Règlement en Dinars (DZD)
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
