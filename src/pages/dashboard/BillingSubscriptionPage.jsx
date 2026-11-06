import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';
import { 
  CreditCard, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Printer,
  CheckCircle2,
  X
} from 'lucide-react';

export default function BillingSubscriptionPage() {
  const { user, currentPlan, usage, invoices, upgradePlan } = useAkira();
  const [selectedCycle, setSelectedCycle] = useState(user.billingCycle || 'monthly');
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [targetPlanId, setTargetPlanId] = useState('business');
  const [invoiceModal, setInvoiceModal] = useState(null);

  const ordersPct = Math.min(100, Math.round((usage.ordersUsed / (currentPlan.orderLimit || 1)) * 100));
  const whatsappPct = Math.min(100, Math.round((usage.whatsappUsed / (currentPlan.whatsappLimit || 1)) * 100));
  const aiPct = Math.min(100, Math.round((usage.aiRequestsUsed / (currentPlan.aiRequestsLimit || 1)) * 100));

  const handleUpgradeSubmit = () => {
    upgradePlan(targetPlanId, selectedCycle);
    setUpgradeModalOpen(false);
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5" />
              Facturation Sécurisée
            </span>
            <span className="text-xs text-[#a69580]">Chargily Pay • Edahabia / CIB</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Facturation &amp; Forfait d'Abonnement
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Suivi des consommations mensuelles, passerelle de paiement DZD et quittances fiscales conformes.
          </p>
        </div>

        <button
          onClick={() => setUpgradeModalOpen(true)}
          className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] text-xs font-semibold shadow-lg shadow-[#804d2a]/25 transition-all duration-200 shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Changer de Forfait</span>
        </button>
      </div>

      {/* Current Active Plan Banner */}
      <div className="bg-[#140f0b] border border-[#804d2a]/50 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#804d2a]/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/35 text-xs font-semibold">
                Forfait Actif
              </span>
              {user.isTrialActive && (
                <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-semibold">
                  Essai Gratuit : {user.trialDaysRemaining} jours restants
                </span>
              )}
            </div>

            <div className="flex items-baseline gap-3">
              <h2 
                className="text-3xl sm:text-4xl font-bold text-[#fbf7f0] tracking-tight"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                AKIRA {currentPlan.name}
              </h2>
              <span className="text-xs text-[#a69580]">
                ({selectedCycle === 'annual' ? 'Facturation Annuelle' : 'Facturation Mensuelle'})
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#ded2be] max-w-xl leading-relaxed">
              {currentPlan.tagline}. Règlements cryptés et automatisés par Chargily Pay (Edahabia et CIB).
            </p>
          </div>

          <div className="text-left md:text-right space-y-1.5 border-t md:border-t-0 md:border-l border-[rgba(230,185,141,0.1)] pt-4 md:pt-0 md:pl-8">
            <span className="text-xs text-[#a69580] font-medium">Tarif Souscrit</span>
            <div className="text-3xl sm:text-4xl font-black text-emerald-400 tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
              {((selectedCycle === 'annual' ? Math.round(currentPlan.priceAnnual / 12) : currentPlan.priceMonthly) || 0).toLocaleString()} <span className="text-sm font-normal text-emerald-400/70">DZD / mois</span>
            </div>
            <span className="text-xs text-[#a69580] block">
              Prochain renouvellement : 1er Décembre 2026
            </span>
          </div>
        </div>
      </div>

      {/* Usage Metering Bars */}
      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="border-b border-[rgba(230,185,141,0.1)] pb-4">
          <h3 
            className="text-base font-bold text-[#fbf7f0] tracking-tight"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Compteurs de Consommation Mensuelle
          </h3>
          <p className="text-xs text-[#a69580] mt-0.5">Réinitialisation des quotas le 1er de chaque mois civil</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Orders Meter */}
          <div className="p-5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#fbf7f0] font-medium">Commandes COD</span>
              <span className="font-mono text-[#ded2be]">{usage.ordersUsed} / {(currentPlan.orderLimit || 0).toLocaleString()}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#0a0806] overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#804d2a] to-[#c8864e] rounded-full transition-all duration-500"
                style={{ width: `${ordersPct}%` }}
              />
            </div>
            <span className="text-[11px] text-[#a69580] block">{ordersPct}% du plafond utilisé</span>
          </div>

          {/* WhatsApp Meter */}
          <div className="p-5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#fbf7f0] font-medium">Messages WhatsApp</span>
              <span className="font-mono text-[#ded2be]">{usage.whatsappUsed} / {(currentPlan.whatsappLimit || 0).toLocaleString()}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#0a0806] overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${whatsappPct}%` }}
              />
            </div>
            <span className="text-[11px] text-[#a69580] block">{whatsappPct}% du quota consommé</span>
          </div>

          {/* AI Requests Meter */}
          <div className="p-5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#fbf7f0] font-medium">Requêtes IA Marchand</span>
              <span className="font-mono text-[#ded2be]">{usage.aiRequestsUsed} / {(currentPlan.aiRequestsLimit || 0).toLocaleString()}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#0a0806] overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#b06f3b] to-[#e6b98d] rounded-full transition-all duration-500"
                style={{ width: `${aiPct}%` }}
              />
            </div>
            <span className="text-[11px] text-[#a69580] block">{aiPct}% de requêtes IA consommées</span>
          </div>
        </div>
      </div>

      {/* Invoice History Table */}
      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
        <div className="border-b border-[rgba(230,185,141,0.1)] pb-4">
          <h3 
            className="text-base font-bold text-[#fbf7f0] tracking-tight"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Historique des Factures Fiscales
          </h3>
          <p className="text-xs text-[#a69580] mt-0.5">Téléchargez vos quittances officielles conformes aux exigences comptables</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(230,185,141,0.1)] text-[#a69580] text-xs font-semibold uppercase tracking-wider bg-[#18130e]/60">
                <th className="py-3 px-4">Référence</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Forfait</th>
                <th className="py-3 px-4">Moyen de Paiement</th>
                <th className="py-3 px-4">Montant Payé</th>
                <th className="py-3 px-4">Statut</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(230,185,141,0.06)]">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#18130e]/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-[#fbf7f0] font-semibold">{inv.id}</td>
                  <td className="py-3.5 px-4 text-[#ded2be]">{inv.date}</td>
                  <td className="py-3.5 px-4 text-[#fbf7f0] font-medium">{inv.plan}</td>
                  <td className="py-3.5 px-4 text-[#ded2be]">{inv.paymentMethod}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-400 font-mono tabular-nums">
                    {(inv.amountDZD || 0).toLocaleString()} DZD
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Payé
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setInvoiceModal(inv)}
                      className="px-4 py-1.5 rounded-full bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] text-xs font-medium transition flex items-center gap-1.5 ml-auto cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-[#c8864e]" />
                      <span>Quittance</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Receipt Modal */}
      {invoiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.2)] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex justify-between items-start border-b border-[rgba(230,185,141,0.1)] pb-4">
              <div>
                <span className="text-xs text-[#a69580] block font-medium">Facture Numérique Officielle</span>
                <h3 
                  className="text-xl font-bold text-[#fbf7f0] tracking-tight mt-1"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  AKIRA Commerce Cloud
                </h3>
              </div>
              <div className="text-right">
                <span className="text-xs text-[#a69580] block">Numéro</span>
                <span className="text-[#c8864e] font-mono font-bold block">{invoiceModal.id}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)]">
                <span className="text-[#a69580] block text-[11px] mb-1">Facturé à :</span>
                <strong className="text-[#fbf7f0] block font-semibold">{user.businessName}</strong>
                <span className="text-[#ded2be] block mt-0.5">{user.name}</span>
                <span className="text-[#a69580] font-mono text-[11px] block mt-0.5">{user.phone}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] text-right">
                <span className="text-[#a69580] block text-[11px] mb-1">Règlement :</span>
                <span className="text-[#fbf7f0] block">{invoiceModal.paymentMethod}</span>
                <span className="text-emerald-400 font-semibold block mt-0.5">Statut : PAYÉ</span>
                <span className="text-[#a69580] text-[11px] block mt-0.5">{invoiceModal.date}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-2 text-xs">
              <div className="flex justify-between font-semibold text-[#fbf7f0]">
                <span>{invoiceModal.plan}</span>
                <span className="font-mono">{(invoiceModal.amountDZD || 0).toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-[11px] text-[#a69580]">
                <span>TVA (0% Export Numérique)</span>
                <span className="font-mono">0.00 DZD</span>
              </div>
              <div className="border-t border-[rgba(230,185,141,0.1)] pt-2.5 flex justify-between font-bold text-emerald-400 text-sm">
                <span>Total Encaissé :</span>
                <span className="font-mono">{(invoiceModal.amountDZD || 0).toLocaleString()} DZD</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setInvoiceModal(null)}
                className="px-5 py-2.5 rounded-full bg-[#18130e] hover:bg-[#221811] text-[#ded2be] hover:text-[#fbf7f0] text-xs font-medium transition cursor-pointer"
              >
                Fermer
              </button>
              <button
                onClick={() => { window.print(); }}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] text-[#fbf7f0] font-semibold text-xs flex items-center gap-2 shadow-lg shadow-[#804d2a]/25 hover:from-[#b06f3b] hover:to-[#804d2a] transition cursor-pointer"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.2)] rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.1)] pb-4">
              <h3 
                className="text-lg font-bold text-[#fbf7f0] tracking-tight"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                Modifier votre Forfait d'Abonnement
              </h3>
              <button 
                onClick={() => setUpgradeModalOpen(false)}
                className="p-1 rounded-full text-[#a69580] hover:text-[#fbf7f0] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {SUBSCRIPTION_PLANS.filter(p => p.id !== 'enterprise').map((pl) => (
                <div
                  key={pl.id}
                  onClick={() => setTargetPlanId(pl.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 flex items-center justify-between ${
                    targetPlanId === pl.id
                      ? 'bg-[#804d2a]/20 border-[#804d2a] text-[#fbf7f0] shadow-md shadow-[#804d2a]/20'
                      : 'bg-[#18130e] border-[rgba(230,185,141,0.1)] text-[#ded2be] hover:border-[rgba(230,185,141,0.3)]'
                  }`}
                >
                  <div>
                    <strong className="text-sm font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>
                      AKIRA {pl.name}
                    </strong>
                    <div className="text-xs text-[#a69580] mt-1">
                      {(pl.orderLimit || 0).toLocaleString()} commandes • {(pl.whatsappLimit || 0).toLocaleString()} WhatsApp
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-emerald-400 tabular-nums font-mono">
                      {(pl.priceMonthly || 0).toLocaleString()} DZD
                    </span>
                    <span className="text-[11px] text-[#a69580] block">/ mois</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setUpgradeModalOpen(false)}
                className="w-1/2 py-3 rounded-full bg-[#18130e] hover:bg-[#221811] text-[#ded2be] hover:text-[#fbf7f0] text-xs font-semibold transition cursor-pointer"
              >
                Annuler
              </button>
              <button
                onClick={handleUpgradeSubmit}
                className="w-1/2 py-3 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] font-semibold text-xs shadow-lg shadow-[#804d2a]/25 transition cursor-pointer"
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
