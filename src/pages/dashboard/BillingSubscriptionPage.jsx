import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';
import { 
  CreditCard, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Printer
} from 'lucide-react';

export default function BillingSubscriptionPage() {
  const { user, currentPlan, usage, invoices, upgradePlan } = useAkira();
  const [selectedCycle, setSelectedCycle] = useState(user.billingCycle || 'monthly');
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [targetPlanId, setTargetPlanId] = useState('business');
  const [invoiceModal, setInvoiceModal] = useState(null);

  const ordersPct = Math.min(100, Math.round((usage.ordersUsed / currentPlan.orderLimit) * 100));
  const whatsappPct = Math.min(100, Math.round((usage.whatsappUsed / currentPlan.whatsappLimit) * 100));
  const aiPct = Math.min(100, Math.round((usage.aiRequestsUsed / currentPlan.aiRequestsLimit) * 100));

  const handleUpgradeSubmit = () => {
    upgradePlan(targetPlanId, selectedCycle);
    setUpgradeModalOpen(false);
  };

  return (
    <div className="space-y-6 font-mono text-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-[#c47c3e] text-white text-[9px] uppercase font-bold tracking-wider">
              FEATURE FOUR // FACTURATION CHARGILY
            </span>
            <span className="text-white/40 text-[10px]">/dashboard/billing</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mt-1">
            FACTURATION & MOTEUR DE REVENU SAAS
          </h1>
          <p className="text-xs text-[#A1A1A6] font-sans mt-0.5">
            Suivi des consommations mensuelles, passerelle Chargily Pay (Edahabia/CIB) et factures fiscales DZD.
          </p>
        </div>

        <button
          onClick={() => setUpgradeModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#c47c3e] hover:bg-[#d89052] text-white text-xs uppercase font-bold tracking-wider transition"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>CHANGER DE FORFAIT</span>
        </button>
      </div>

      {/* Current Active Plan Banner */}
      <div className="bg-[#08080C] border-2 border-[#c47c3e] p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-widest text-[#c47c3e] font-bold">
                [FORFAIT ACTIF]
              </span>
              {user.isTrialActive && (
                <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[9px] font-bold uppercase">
                  Période d'Essai : {user.trialDaysRemaining} jours restants
                </span>
              )}
            </div>

            <div className="flex items-baseline gap-3">
              <h2 className="text-3xl font-black uppercase text-white">
                AKIRA {currentPlan.name}
              </h2>
              <span className="text-xs text-white/50">
                ({selectedCycle === 'annual' ? 'Facturé Annuellement' : 'Facturé Mensuellement'})
              </span>
            </div>

            <p className="text-xs text-white/70 max-w-xl font-sans leading-relaxed">
              {currentPlan.tagline}. Paiements sécurisés opérés par Chargily Pay en Dinars Algériens.
            </p>
          </div>

          <div className="text-left md:text-right space-y-1 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-8">
            <span className="text-[10px] uppercase text-white/40">Tarif d'Abonnement</span>
            <div className="text-3xl font-black text-emerald-400 tabular-nums">
              {(selectedCycle === 'annual' ? Math.round(currentPlan.priceAnnual / 12) : currentPlan.priceMonthly).toLocaleString()} <span className="text-xs text-white/60">DZD / mois</span>
            </div>
            <span className="text-[10px] text-white/40 block">
              Prochain renouvellement : 1er Décembre 2026
            </span>
          </div>
        </div>
      </div>

      {/* Usage Metering Bars (Mandated by Section 29) */}
      <div className="bg-[#08080C] border border-white/10 p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <h3 className="text-xs font-bold uppercase text-white tracking-wider">
              COMPTEURS DE CONSOMMATION MENSUELLE (USAGE METERING)
            </h3>
            <p className="text-[10px] text-white/50 mt-0.5">
              Période en cours : 1 Nov 2026 au 30 Nov 2026 • Réinitialisation automatique
            </p>
          </div>
          <span className="text-xs text-emerald-400 font-bold">
            SOUS QUOTA AUTORISÉ
          </span>
        </div>

        <div className="space-y-4">
          {/* Meter 1: Orders */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white flex items-center gap-2">
                <span>Commandes COD Traitées</span>
                <span className="text-[10px] text-white/40">(Dépassement : +{currentPlan.overage?.orderPerUnit} DZD / cde)</span>
              </span>
              <span className="font-bold text-white tabular-nums">
                {usage.ordersUsed} / {currentPlan.orderLimit.toLocaleString()} commandes ({ordersPct}%)
              </span>
            </div>
            <div className="w-full h-2 bg-black border border-white/10 overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${ordersPct > 90 ? 'bg-rose-500' : 'bg-[#c47c3e]'}`}
                style={{ width: `${ordersPct}%` }}
              />
            </div>
          </div>

          {/* Meter 2: WhatsApp Messages */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white flex items-center gap-2">
                <span>Messages WhatsApp Délivrés</span>
                <span className="text-[10px] text-white/40">(Dépassement : +{currentPlan.overage?.whatsappPerUnit} DZD / msg)</span>
              </span>
              <span className="font-bold text-[#c47c3e] tabular-nums">
                {usage.whatsappUsed} / {currentPlan.whatsappLimit.toLocaleString()} messages ({whatsappPct}%)
              </span>
            </div>
            <div className="w-full h-2 bg-black border border-white/10 overflow-hidden">
              <div 
                className="h-full bg-[#c47c3e] transition-all duration-300"
                style={{ width: `${whatsappPct}%` }}
              />
            </div>
          </div>

          {/* Meter 3: AI Requests */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white flex items-center gap-2">
                <span>Requêtes Assistant IA</span>
                <span className="text-[10px] text-white/40">(Dépassement : +{currentPlan.overage?.aiPerQuery} DZD / req)</span>
              </span>
              <span className="font-bold text-purple-400 tabular-nums">
                {usage.aiRequestsUsed} / {currentPlan.aiRequestsLimit} requêtes ({aiPct}%)
              </span>
            </div>
            <div className="w-full h-2 bg-black border border-white/10 overflow-hidden">
              <div 
                className="h-full bg-purple-500 transition-all duration-300"
                style={{ width: `${aiPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Invoices History Table */}
      <div className="bg-[#08080C] border border-white/10 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <h3 className="text-xs font-bold uppercase text-white tracking-wider">
              HISTORIQUE DE FACTURATION & QUITTANCES CHARGILY PAY
            </h3>
            <p className="text-[10px] text-white/50 mt-0.5">
              Toutes les transactions vérifiées côté serveur avec identifiant fiscal unique.
            </p>
          </div>
          <CreditCard className="w-4 h-4 text-[#c47c3e]" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-white/40 uppercase text-[10px] bg-black">
                <th className="py-2.5 px-3">N° Facture</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Désignation</th>
                <th className="py-2.5 px-3">Montant DZD</th>
                <th className="py-2.5 px-3">Passerelle</th>
                <th className="py-2.5 px-3">ID Transaction</th>
                <th className="py-2.5 px-3">Statut</th>
                <th className="py-2.5 px-3 text-right">Télécharger</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-white/[0.02] transition">
                  <td className="py-2.5 px-3 font-bold text-white">{inv.id}</td>
                  <td className="py-2.5 px-3 text-white/70">{inv.date}</td>
                  <td className="py-2.5 px-3 text-[#c47c3e]">{inv.plan}</td>
                  <td className="py-2.5 px-3 font-bold text-emerald-400 tabular-nums">
                    {inv.amountDZD.toLocaleString()} DZD
                  </td>
                  <td className="py-2.5 px-3 text-white/50">{inv.paymentMethod}</td>
                  <td className="py-2.5 px-3 text-white/40 text-[10px]">{inv.transactionId}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={() => setInvoiceModal(inv)}
                      className="px-2 py-0.5 bg-white/5 hover:bg-white hover:text-black text-white text-[10px] transition border border-white/10 flex items-center gap-1 ml-auto uppercase"
                    >
                      <Download className="w-3 h-3 text-[#c47c3e]" />
                      <span>Reçu</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Printable Invoice Modal */}
      {invoiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90">
          <div className="bg-[#09090D] border border-white/20 max-w-lg w-full p-6 space-y-4 relative text-xs font-mono">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <span className="font-black italic text-2xl text-white">akira<span className="text-[#c47c3e]">.</span></span>
                <span className="text-[10px] text-white/40 block">AKIRA TECHNOLOGIES ALGERIA SPA</span>
              </div>
              <div className="text-right">
                <span className="font-bold text-white text-xs uppercase">FACTURE OFFICIELLE</span>
                <span className="text-[#c47c3e] block">{invoiceModal.id}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-[11px]">
              <div>
                <span className="text-white/40 block uppercase text-[10px]">Facturé à :</span>
                <strong className="text-white block">{user.businessName}</strong>
                <span className="text-white/70">{user.name}</span>
                <span className="text-white/40 block">{user.phone}</span>
              </div>
              <div className="text-right">
                <span className="text-white/40 block uppercase text-[10px]">Détails Règlement :</span>
                <span className="text-white block">Mode : {invoiceModal.paymentMethod}</span>
                <span className="text-emerald-400 font-bold block">Statut : PAYÉ</span>
                <span className="text-white/40 text-[10px]">Date : {invoiceModal.date}</span>
              </div>
            </div>

            <div className="p-3 bg-black border border-white/10 space-y-1.5">
              <div className="flex justify-between font-bold text-white">
                <span>{invoiceModal.plan}</span>
                <span>{invoiceModal.amountDZD.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-[10px] text-white/40">
                <span>TVA (0% Export Numérique)</span>
                <span>0.00 DZD</span>
              </div>
              <div className="border-t border-white/10 pt-2 flex justify-between font-black text-emerald-400 text-sm">
                <span>TOTAL ENCAISSÉ :</span>
                <span>{invoiceModal.amountDZD.toLocaleString()} DZD</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setInvoiceModal(null)}
                className="px-4 py-2 bg-white/5 text-white/60 hover:text-white uppercase"
              >
                Fermer
              </button>
              <button
                onClick={() => { window.print(); }}
                className="px-4 py-2 bg-[#c47c3e] text-white font-bold flex items-center gap-1.5 uppercase hover:bg-[#d89052] transition"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimer la Quittance</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Plan Upgrade Modal */}
      {upgradeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90">
          <div className="bg-[#09090D] border border-white/20 max-w-xl w-full p-6 space-y-4">
            <h3 className="text-base font-bold uppercase text-white">
              MODIFIER VOTRE FORFAIT D'ABONNEMENT
            </h3>

            <div className="space-y-2">
              {SUBSCRIPTION_PLANS.filter(p => p.id !== 'enterprise').map((pl) => (
                <div
                  key={pl.id}
                  onClick={() => setTargetPlanId(pl.id)}
                  className={`p-3 border cursor-pointer transition flex items-center justify-between ${
                    targetPlanId === pl.id
                      ? 'bg-[#c47c3e]/20 border-[#c47c3e] text-white'
                      : 'bg-black border-white/10 text-white/60 hover:border-white/30'
                  }`}
                >
                  <div>
                    <strong className="text-sm font-bold uppercase text-white">{pl.name}</strong>
                    <div className="text-[11px] text-white/50 mt-0.5">
                      {pl.orderLimit.toLocaleString()} commandes • {pl.whatsappLimit.toLocaleString()} WhatsApp
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-bold text-emerald-400 tabular-nums">
                      {pl.priceMonthly.toLocaleString()} DZD
                    </span>
                    <span className="text-[9px] text-white/40 block">/ mois</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setUpgradeModalOpen(false)}
                className="w-1/2 py-2.5 bg-white/5 text-white/60 hover:text-white uppercase"
              >
                Annuler
              </button>
              <button
                onClick={handleUpgradeSubmit}
                className="w-1/2 py-2.5 bg-[#c47c3e] text-white font-bold uppercase hover:bg-[#d89052] transition"
              >
                Confirmer via Chargily Pay
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
