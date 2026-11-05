import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';
import { 
  CheckCircle2, 
  X, 
  ArrowRight, 
  CreditCard, 
  Building2,
  ShieldCheck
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
    <div className="bg-[#050507] text-[#F5F5F7] min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 font-sans">
      
      {/* Header */}
      <div className="max-w-3xl space-y-4 font-mono">
        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#0055FF] font-bold">
          <span>// TARIFICATION 100% DINARS ALGÉRIENS (DZD)</span>
        </div>
        <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white leading-none">
          ABONNEMENTS AKIRA V4<span className="text-[#0055FF]">.</span>
        </h1>
        <p className="text-sm font-sans text-[#A1A1A6] max-w-xl leading-relaxed">
          Paiement sécurisé par carte Edahabia (BaridiMob) et CIB via la passerelle officielle Chargily Pay. Facturation fiscale conforme.
        </p>

        {/* Annual Toggle */}
        <div className="inline-flex items-center gap-2 p-1 bg-black border border-white/20 text-xs mt-4">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-5 py-2 font-mono text-xs uppercase tracking-wider font-bold transition ${
              !isAnnual ? 'bg-[#0055FF] text-white' : 'text-white/50 hover:text-white'
            }`}
          >
            Facturation Mensuelle
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-5 py-2 font-mono text-xs uppercase tracking-wider font-bold transition ${
              isAnnual ? 'bg-[#0055FF] text-white' : 'text-white/50 hover:text-white'
            }`}
          >
            Facturation Annuelle (-20%)
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-mono">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = user?.planId === plan.id;
          const displayPrice = isAnnual ? Math.round(plan.priceAnnual / 12) : plan.priceMonthly;

          return (
            <div
              key={plan.id}
              className={`p-6 border flex flex-col justify-between transition-all ${
                plan.popular
                  ? 'bg-[#0A0A10] border-[#0055FF] shadow-[0_0_30px_rgba(0,85,255,0.25)] relative'
                  : 'bg-[#08080C] border-white/15 hover:border-white/40'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-6 px-2 py-0.5 bg-[#0055FF] text-white text-[9px] uppercase font-bold tracking-widest">
                  POPULAIRE
                </div>
              )}

              <div className="space-y-5">
                <div>
                  <h3 className="text-2xl font-black uppercase text-white tracking-wider">{plan.name}</h3>
                  <p className="text-xs text-[#A1A1A6] font-sans mt-1 min-h-[32px] leading-relaxed">{plan.tagline}</p>
                </div>

                <div className="border-t border-b border-white/10 py-3">
                  <div className="text-3xl sm:text-4xl font-black text-white tabular-nums">
                    {plan.id === 'enterprise' ? 'Sur Devis' : displayPrice.toLocaleString()}
                    {plan.id !== 'enterprise' && <span className="text-xs font-normal text-white/50"> DZD/m</span>}
                  </div>
                </div>

                <div className="p-3 bg-black border border-white/10 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/50">Commandes :</span>
                    <strong className="text-white">{plan.orderLimit} / m</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/50">WhatsApp :</span>
                    <strong className="text-[#0055FF]">{plan.whatsappLimit} / m</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/50">Dépassement :</span>
                    <span className="text-emerald-400">+{plan.overage?.orderPerUnit} DZD</span>
                  </div>
                </div>

                <ul className="space-y-2 text-xs font-sans text-[#A1A1A6] pt-2">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0055FF] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                {isCurrent ? (
                  <div className="w-full py-3 bg-white/10 text-center text-xs font-bold uppercase tracking-wider text-white border border-white/20">
                    FORFAIT ACTUEL ({user.billingCycle})
                  </div>
                ) : (
                  <button
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full py-3 text-center text-xs uppercase font-bold tracking-widest transition ${
                      plan.popular
                        ? 'bg-[#0055FF] text-white hover:bg-[#0044DD]'
                        : 'bg-white/10 text-white hover:bg-white hover:text-black'
                    }`}
                  >
                    {plan.id === 'enterprise' ? 'CONTACTER' : `CHOISIR ${plan.name}`}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Simulated Chargily Pay Checkout Modal */}
      {chargilyModalOpen && selectedPlanForUpgrade && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="bg-[#09090D] border-2 border-[#0055FF] max-w-md w-full p-6 space-y-6 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-white font-bold uppercase">PASSERELLE CHARGILY PAY // ALGERIE</span>
              </div>
              <button onClick={() => setChargilyModalOpen(false)} className="text-white/50 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            {paymentSuccess ? (
              <div className="py-8 text-center space-y-3">
                <ShieldCheck className="w-12 h-12 text-emerald-400 mx-auto" />
                <div className="text-lg font-bold text-white uppercase">PAIEMENT CONFIRMÉ</div>
                <div className="text-white/60">
                  Votre abonnement au forfait {selectedPlanForUpgrade.name} a été activé avec succès.
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-3 bg-black border border-white/10 space-y-1">
                  <div className="text-white/50 text-[10px] uppercase">RÉSUMÉ DE LA SOUSCRIPTION</div>
                  <div className="text-base font-bold text-white uppercase">{selectedPlanForUpgrade.name} — {isAnnual ? 'Annuel' : 'Mensuel'}</div>
                  <div className="text-[#0055FF] font-bold text-lg">
                    {(isAnnual ? selectedPlanForUpgrade.priceAnnual : selectedPlanForUpgrade.priceMonthly).toLocaleString()} DZD
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-[10px] text-white/50 uppercase">SÉLECTIONNEZ VOTRE MODE DE PAIEMENT</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="p-3 bg-white/5 border-2 border-[#0055FF] text-left hover:bg-white/10 transition">
                      <div className="font-bold text-white">CARTE EDAHABIA</div>
                      <div className="text-[9px] text-white/50">Algérie Poste / BaridiMob</div>
                    </button>
                    <button className="p-3 bg-white/5 border border-white/20 text-left hover:bg-white/10 transition">
                      <div className="font-bold text-white">CARTE CIB</div>
                      <div className="text-[9px] text-white/50">Toutes banques algériennes</div>
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleConfirmChargilyPayment}
                    className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-bold uppercase tracking-widest transition"
                  >
                    CONFIRMER ET PAYER EN DZD →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Enterprise Contact Modal */}
      {enterpriseModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="bg-[#09090D] border border-white/20 max-w-md w-full p-6 space-y-4 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <span className="font-bold text-white uppercase">OFFRE ENTERPRISE // VOLUMES ÉLEVÉS</span>
              <button onClick={() => setEnterpriseModalOpen(false)}>
                <X className="w-4 h-4 text-white/50" />
              </button>
            </div>
            <p className="text-white/70 font-sans leading-relaxed">
              Pour les marchands expédiant plus de 5,000 colis par mois ou nécessitant un accord SLA dédié et une intégration API sur mesure.
            </p>
            <div className="space-y-2">
              <input type="text" placeholder="Nom de l'entreprise" className="w-full p-2.5 bg-black border border-white/20 text-white outline-none" />
              <input type="tel" placeholder="Numéro de contact (Algérie)" className="w-full p-2.5 bg-black border border-white/20 text-white outline-none" />
              <input type="email" placeholder="Email professionnel" className="w-full p-2.5 bg-black border border-white/20 text-white outline-none" />
            </div>
            <button
              onClick={() => setEnterpriseModalOpen(false)}
              className="w-full py-3 bg-[#0055FF] text-white font-bold uppercase tracking-widest"
            >
              ENVOYER LA DEMANDE
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
