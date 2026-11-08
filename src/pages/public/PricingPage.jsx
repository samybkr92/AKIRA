import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';
import { ArrowUpRight, Check, X, ShieldCheck, Sparkles, CreditCard, HelpCircle } from 'lucide-react';
import AkiraMascot from '../../components/common/AkiraMascot';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [enterpriseModalOpen, setEnterpriseModalOpen] = useState(false);
  const [chargilyModalOpen, setChargilyModalOpen] = useState(false);
  const [selectedPlanForUpgrade, setSelectedPlanForUpgrade] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('edahabia');
  const { user, upgradePlan, language, t } = useAkira();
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
    setTimeout(() => {
      setChargilyModalOpen(false);
      navigate('/dashboard/billing');
    }, 1500);
  };

  const visiblePlans = SUBSCRIPTION_PLANS.filter((plan) =>
    ['starter', 'pro', 'business'].includes(plan.id)
  );

  return (
    <div className="min-h-screen bg-[#0a0806] text-[#fbf7f0] font-sans selection:bg-[#804d2a] selection:text-[#fbf7f0] py-16 sm:py-24 px-5 sm:px-8">
      
      {/* Intro Header */}
      <section className="max-w-4xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#804d2a]/20 border border-[#c8864e]/35 text-[#c8864e] text-xs font-bold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#c8864e]" />
          <span>{language === 'ar' ? 'خطط أسعار واضحة وبالدينار الجزائري' : 'Tarifs Transparents en Dinar Algérien'}</span>
        </div>

        <h1 
          className="text-4xl sm:text-6xl font-black text-[#fbf7f0] tracking-tight leading-tight"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          {language === 'ar' ? 'اختر الخطة المناسبة' : 'Choisissez le forfait adapté'}<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e6b98d] via-[#c8864e] to-[#804d2a]">
            {language === 'ar' ? 'لنمو تجارتك في 58 ولاية.' : 'à votre rythme de vente.'}
          </span>
        </h1>

        <p className="text-sm sm:text-base text-[#ded2be] max-w-2xl mx-auto leading-relaxed">
          {language === 'ar'
            ? 'بدون رسوم خفية. دفع آمن عبر البطاقة الذهبية وبطاقات CIB مع فواتير تجارية رسمية.'
            : 'Sans frais cachés ni engagement. Règlement sécurisé via Chargily Pay (Edahabia et CIB) avec quittances fiscales déductibles.'}
        </p>

        {/* Discord-Style Annual / Monthly Toggle Pill */}
        <div className="flex items-center justify-center pt-2">
          <div className="inline-flex items-center p-1.5 rounded-full bg-[#18120c] border border-[rgba(230,185,141,0.18)] shadow-lg">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-200 ${
                !isAnnual
                  ? 'bg-gradient-to-r from-[#804d2a] to-[#c8864e] text-white shadow-md'
                  : 'text-[#ded2be] hover:text-[#fbf7f0]'
              }`}
            >
              {language === 'ar' ? 'شهري' : 'Mensuel'}
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-200 flex items-center gap-2 ${
                isAnnual
                  ? 'bg-gradient-to-r from-[#804d2a] to-[#c8864e] text-white shadow-md'
                  : 'text-[#ded2be] hover:text-[#fbf7f0]'
              }`}
            >
              <span>{language === 'ar' ? 'سنوي' : 'Annuel'}</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-extrabold uppercase">
                {language === 'ar' ? 'وفر 20%' : '-20%'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards Grid (Discord Bento) */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 items-stretch">
        {visiblePlans.map((plan) => {
          const isCurrent = user?.planId === plan.id;
          const displayPrice = isAnnual ? Math.round(plan.priceAnnual / 12) : plan.priceMonthly;
          const isFeatured = plan.id === 'pro';

          return (
            <article
              key={plan.id}
              className={`rounded-[32px] p-8 flex flex-col justify-between transition-all duration-300 shadow-2xl relative ${
                isFeatured
                  ? 'bg-gradient-to-b from-[#221711] via-[#1a120c] to-[#120e0a] border-2 border-[#c8864e] md:-translate-y-4 shadow-[#804d2a]/30'
                  : 'bg-[#140f0b] border border-[rgba(230,185,141,0.14)] hover:border-[#c8864e]/40'
              }`}
            >
              {isFeatured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#c8864e] to-[#804d2a] text-white text-[11px] font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? 'الخيار الأكثر شعبية' : 'Recommandé par Akira'}</span>
                </div>
              )}

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3
                      className="text-2xl font-bold text-[#fbf7f0] tracking-tight"
                      style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                    >
                      {plan.name}
                    </h3>
                    <p className="text-xs text-[#ded2be] mt-1">{plan.tagline}</p>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-lg">
                    {isFeatured ? '🦊' : '📦'}
                  </div>
                </div>

                <div className="pt-2">
                  <div className="flex items-baseline gap-2">
                    <span
                      className="text-4xl sm:text-5xl font-black text-[#fbf7f0] font-mono tracking-tight"
                      style={{ fontFamily: 'Syne, sans-serif' }}
                    >
                      {displayPrice.toLocaleString()}
                    </span>
                    <span className="text-xs font-semibold text-[#a69580] uppercase">DZD / mois</span>
                  </div>
                  {isAnnual && (
                    <div className="text-[11px] text-emerald-400 font-semibold mt-1">
                      Facturé {(plan.priceAnnual).toLocaleString()} DZD par an
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.1)] space-y-2 text-xs">
                  <div className="flex justify-between text-[#ded2be]">
                    <span>Volume de commandes :</span>
                    <strong className="text-[#fbf7f0] font-mono">{plan.orderLimit.toLocaleString()} / mois</strong>
                  </div>
                  <div className="flex justify-between text-[#ded2be]">
                    <span>Boutiques Storefront :</span>
                    <strong className="text-[#c8864e] font-mono">{plan.storefrontsLimit} boutique{plan.storefrontsLimit > 1 ? 's' : ''}</strong>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3 text-xs text-[#ded2be] pt-2">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                        ✓
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                {isCurrent ? (
                  <div className="w-full py-3.5 rounded-full bg-white/[0.05] border border-white/10 text-center text-xs font-bold text-emerald-400">
                    ✓ Forfait Actuel
                  </div>
                ) : (
                  <button
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full py-4 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                      isFeatured
                        ? 'bg-gradient-to-r from-[#c8864e] via-[#b06f3b] to-[#804d2a] hover:brightness-110 text-white shadow-xl shadow-[#804d2a]/40'
                        : 'bg-[#18120c] hover:bg-[#221810] text-[#fbf7f0] border border-[rgba(230,185,141,0.2)]'
                    }`}
                  >
                    <span>{language === 'ar' ? 'اختيار هذا العرض' : 'Choisir ce forfait'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* Trust Footnote Banner */}
      <section className="max-w-4xl mx-auto mt-16 p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs shadow-xl">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
          <span className="text-[#ded2be]">
            Tous les forfaits incluent la synchronisation API directe Yalidine Express &amp; ZR Express, le scoring Anti-Retour, et le support client basé à Alger.
          </span>
        </div>
        <Link
          to="/contact"
          className="text-[#c8864e] hover:text-[#fbf7f0] font-bold shrink-0 flex items-center gap-1 transition"
        >
          <span>Besoin d'un devis sur-mesure ?</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      {/* Chargily Payment Modal */}
      {chargilyModalOpen && selectedPlanForUpgrade && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#18120c] border border-[#c8864e]/40 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl relative text-[#fbf7f0]">
            <button
              onClick={() => setChargilyModalOpen(false)}
              className="absolute top-5 right-5 text-[#a69580] hover:text-white"
            >
              <X size={20} />
            </button>

            {paymentSuccess ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-bold">Paiement Validé avec Succès !</h3>
                <p className="text-xs text-[#ded2be]">
                  Votre forfait {selectedPlanForUpgrade.name} est maintenant actif. Redirection...
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#c8864e]">Chargily Pay Passerelle DZD</div>
                  <h3 className="text-2xl font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>
                    Souscrire à {selectedPlanForUpgrade.name}
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-[#140f0b] border border-[rgba(230,185,141,0.12)] flex justify-between items-center">
                  <span className="text-xs text-[#ded2be]">Montant à régler :</span>
                  <span className="text-2xl font-black text-emerald-400 font-mono">
                    {(isAnnual ? selectedPlanForUpgrade.priceAnnual : selectedPlanForUpgrade.priceMonthly).toLocaleString()} DZD
                  </span>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#ded2be]">Moyen de paiement sécurisé :</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('edahabia')}
                      className={`p-3 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1 ${
                        paymentMethod === 'edahabia' ? 'bg-[#804d2a]/30 border-[#c8864e] text-white ring-1 ring-[#c8864e]' : 'bg-[#140f0b] border-white/10 text-[#a69580]'
                      }`}
                    >
                      <CreditCard className="w-5 h-5 text-amber-400" />
                      <span>Carte Edahabia</span>
                      <span className="text-[10px] font-normal text-white/50">Algérie Poste</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cib')}
                      className={`p-3 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1 ${
                        paymentMethod === 'cib' ? 'bg-[#804d2a]/30 border-[#c8864e] text-white ring-1 ring-[#c8864e]' : 'bg-[#140f0b] border-white/10 text-[#a69580]'
                      }`}
                    >
                      <CreditCard className="w-5 h-5 text-[#c8864e]" />
                      <span>Carte CIB</span>
                      <span className="text-[10px] font-normal text-white/50">Banques Algériennes</span>
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleConfirmChargilyPayment}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-[#c8864e] to-[#804d2a] hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#804d2a]/30 transition"
                >
                  Confirmer et Payer en DZD 🔒
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Enterprise Inquiry Modal */}
      {enterpriseModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#18120c] border border-[#c8864e]/40 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl relative text-[#fbf7f0]">
            <button
              onClick={() => setEnterpriseModalOpen(false)}
              className="absolute top-5 right-5 text-[#a69580] hover:text-white"
            >
              <X size={20} />
            </button>
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#c8864e] uppercase">Grand Compte</span>
              <h3 className="text-2xl font-bold">Solution Entreprise &amp; Multi-Hubs</h3>
              <p className="text-xs text-[#ded2be]">
                Pour les marques expédiant plus de 5,000 colis par mois avec SLA dédié.
              </p>
            </div>
            <div className="space-y-3 text-xs">
              <input placeholder="Nom de l'entreprise" className="w-full p-3 rounded-xl bg-[#140f0b] border border-white/10 text-white outline-none" />
              <input placeholder="Numéro mobile (Algérie)" className="w-full p-3 rounded-xl bg-[#140f0b] border border-white/10 text-white outline-none" />
              <input placeholder="Email professionnel" className="w-full p-3 rounded-xl bg-[#140f0b] border border-white/10 text-white outline-none" />
            </div>
            <button
              onClick={() => setEnterpriseModalOpen(false)}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#c8864e] to-[#804d2a] text-white font-bold text-xs uppercase shadow-lg"
            >
              Envoyer la Demande ↗
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
