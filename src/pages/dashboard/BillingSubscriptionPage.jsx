import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';
import { 
  CreditCard, 
  Sparkles, 
  CheckCircle2, 
  Download, 
  AlertCircle, 
  ArrowUpRight, 
  Clock, 
  FileText,
  ShieldCheck,
  Zap,
  Building,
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
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-akira-blue/20 text-akira-cyan text-[10px] font-mono uppercase font-bold border border-akira-blue/30">
              Module V4 • Feature Four
            </span>
            <span className="text-xs font-mono text-akira-text-muted">/dashboard/billing</span>
          </div>
          <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight mt-1">
            Facturation & Moteur de Revenu SaaS
          </h1>
          <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
            Suivi des consommations mensuelles, passerelle Chargily Pay (Edahabia/CIB) et factures fiscales DZD.
          </p>
        </div>

        <button
          onClick={() => setUpgradeModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-akira-blue to-akira-cyan text-white text-xs font-mono font-bold shadow-lg shadow-akira-blue/30 hover:opacity-95 transition"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Changer de Forfait</span>
        </button>
      </div>

      {/* Current Active Plan Banner */}
      <div className="bg-gradient-to-r from-[#0d1222] via-akira-card to-[#090c14] border-2 border-akira-blue/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-widest text-akira-cyan font-bold">
                Forfait Actif
              </span>
              {user.isTrialActive && (
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-mono font-bold">
                  Période d'Essai : {user.trialDaysRemaining} jours restants
                </span>
              )}
            </div>

            <div className="flex items-baseline gap-3">
              <h2 className="text-3xl sm:text-4xl font-black font-display text-white">
                AKIRA {currentPlan.name}
              </h2>
              <span className="text-sm font-mono text-akira-text-secondary">
                ({selectedCycle === 'annual' ? 'Facturé Annuellement' : 'Facturé Mensuellement'})
              </span>
            </div>

            <p className="text-xs text-akira-text-secondary max-w-xl leading-relaxed">
              {currentPlan.tagline}. Paiements sécurisés opérés par Chargily Pay en Dinars Algériens.
            </p>
          </div>

          <div className="text-left md:text-right space-y-2 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-8">
            <span className="text-xs font-mono uppercase text-akira-text-muted">Tarif d'Abonnement</span>
            <div className="text-3xl font-black font-display text-emerald-400">
              {(selectedCycle === 'annual' ? Math.round(currentPlan.priceAnnual / 12) : currentPlan.priceMonthly).toLocaleString()} <span className="text-xs font-mono">DZD / mois</span>
            </div>
            <span className="text-[11px] font-mono text-akira-text-muted block">
              Prochain renouvellement : 1er Décembre 2026
            </span>
          </div>
        </div>
      </div>

      {/* Usage Metering Bars (Mandated by Section 29) */}
      <div className="bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <h3 className="text-lg font-bold font-display text-white uppercase">
              Compteurs de Consommation Mensuelle (Usage Metering)
            </h3>
            <p className="text-xs text-akira-text-secondary font-mono mt-0.5">
              Période en cours : 1 Nov 2026 au 30 Nov 2026 • Réinitialisation automatique
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-400 font-bold">
            Sous Quota Autorisé
          </span>
        </div>

        <div className="space-y-6">
          {/* Meter 1: Orders */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-semibold text-white flex items-center gap-2">
                <span>📦 Commandes COD Traitées</span>
                <span className="text-[10px] text-akira-text-muted">(Dépassement : +{currentPlan.overage?.orderPerUnit} DZD / cde)</span>
              </span>
              <span className="font-bold text-white">
                {usage.ordersUsed} / {currentPlan.orderLimit.toLocaleString()} commandes ({ordersPct}%)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${ordersPct > 90 ? 'bg-rose-500' : 'bg-akira-blue'}`}
                style={{ width: `${ordersPct}%` }}
              />
            </div>
          </div>

          {/* Meter 2: WhatsApp Messages */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-semibold text-white flex items-center gap-2">
                <span>💬 Messages WhatsApp Délivrés</span>
                <span className="text-[10px] text-akira-text-muted">(Dépassement : +{currentPlan.overage?.whatsappPerUnit} DZD / msg)</span>
              </span>
              <span className="font-bold text-akira-cyan">
                {usage.whatsappUsed} / {currentPlan.whatsappLimit.toLocaleString()} messages ({whatsappPct}%)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div 
                className="h-full bg-akira-cyan transition-all duration-500"
                style={{ width: `${whatsappPct}%` }}
              />
            </div>
          </div>

          {/* Meter 3: AI Requests */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-semibold text-white flex items-center gap-2">
                <span>🤖 Requêtes Assistant IA</span>
                <span className="text-[10px] text-akira-text-muted">(Dépassement : +{currentPlan.overage?.aiPerQuery} DZD / req)</span>
              </span>
              <span className="font-bold text-purple-400">
                {usage.aiRequestsUsed} / {currentPlan.aiRequestsLimit} requêtes ({aiPct}%)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div 
                className="h-full bg-purple-500 transition-all duration-500"
                style={{ width: `${aiPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Invoices History Table */}
      <div className="bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <h3 className="text-lg font-bold font-display text-white uppercase">
              Historique de Facturation & Quittances Chargily Pay
            </h3>
            <p className="text-xs text-akira-text-secondary font-mono mt-0.5">
              Toutes les transactions vérifiées côté serveur avec identifiant fiscal unique.
            </p>
          </div>
          <CreditCard className="w-5 h-5 text-akira-blue" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
                <th className="py-3.5 px-4">N° Facture</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Désignation</th>
                <th className="py-3.5 px-4">Montant DZD</th>
                <th className="py-3.5 px-4">Passerelle</th>
                <th className="py-3.5 px-4">ID Transaction</th>
                <th className="py-3.5 px-4">Statut</th>
                <th className="py-3.5 px-4 text-right">Télécharger</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-white/[0.02] transition">
                  <td className="py-3.5 px-4 font-bold text-white">{inv.id}</td>
                  <td className="py-3.5 px-4 text-akira-text-secondary">{inv.date}</td>
                  <td className="py-3.5 px-4 text-akira-cyan font-sans">{inv.plan}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-400">
                    {inv.amountDZD.toLocaleString()} DZD
                  </td>
                  <td className="py-3.5 px-4 text-akira-text-muted">{inv.paymentMethod}</td>
                  <td className="py-3.5 px-4 text-akira-text-muted text-[10px]">{inv.transactionId}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setInvoiceModal(inv)}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white text-[11px] font-mono transition border border-white/5 flex items-center gap-1 ml-auto"
                    >
                      <Download className="w-3 h-3 text-akira-cyan" />
                      <span>Reçu PDF</span>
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b0e17] border border-white/20 rounded-3xl max-w-lg w-full p-8 space-y-6 shadow-2xl relative text-xs font-mono">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="font-display font-black text-2xl text-white">akira<span className="text-akira-blue">.</span></span>
                <span className="text-[10px] text-akira-text-muted block">AKIRA TECHNOLOGIES ALGERIA SPA</span>
              </div>
              <div className="text-right">
                <span className="font-bold text-white text-sm">FACTURE OFFICIELLE</span>
                <span className="text-akira-cyan block">{invoiceModal.id}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-[11px]">
              <div>
                <span className="text-akira-text-muted block">Facturé à :</span>
                <strong className="text-white block">{user.businessName}</strong>
                <span className="text-akira-text-secondary">{user.name}</span>
                <span className="text-akira-text-muted block">{user.phone}</span>
              </div>
              <div className="text-right">
                <span className="text-akira-text-muted block">Détails Règlement :</span>
                <span className="text-white block">Mode : {invoiceModal.paymentMethod}</span>
                <span className="text-emerald-400 font-bold block">Statut : PAYÉ</span>
                <span className="text-akira-text-muted text-[10px]">Date : {invoiceModal.date}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#080a10] border border-white/5 space-y-2">
              <div className="flex justify-between font-bold text-white">
                <span>{invoiceModal.plan}</span>
                <span>{invoiceModal.amountDZD.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-[10px] text-akira-text-muted">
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
                className="px-4 py-2 rounded-xl bg-white/5 text-akira-text-muted hover:text-white"
              >
                Fermer
              </button>
              <button
                onClick={() => { window.print(); }}
                className="px-4 py-2 rounded-xl bg-akira-blue text-white font-bold flex items-center gap-1.5"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-[#0b0e17] border border-white/15 rounded-3xl max-w-xl w-full p-8 space-y-6 shadow-2xl">
            <h3 className="text-xl font-bold font-display text-white uppercase">
              Modifier Votre Forfait d'Abonnement
            </h3>

            <div className="space-y-3">
              {SUBSCRIPTION_PLANS.filter(p => p.id !== 'enterprise').map((pl) => (
                <div
                  key={pl.id}
                  onClick={() => setTargetPlanId(pl.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    targetPlanId === pl.id
                      ? 'bg-akira-blue/20 border-akira-blue text-white'
                      : 'bg-akira-card border-white/10 text-akira-text-secondary hover:border-white/20'
                  }`}
                >
                  <div>
                    <strong className="text-base font-display text-white">{pl.name}</strong>
                    <div className="text-xs font-mono text-akira-text-muted mt-0.5">
                      {pl.orderLimit.toLocaleString()} commandes • {pl.whatsappLimit.toLocaleString()} WhatsApp
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black font-display text-emerald-400">
                      {pl.priceMonthly.toLocaleString()} DZD
                    </span>
                    <span className="text-[10px] font-mono text-akira-text-muted block">/ mois</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button
                onClick={() => setUpgradeModalOpen(false)}
                className="w-1/2 py-3 rounded-xl bg-white/5 text-akira-text-muted hover:text-white text-xs font-mono"
              >
                Annuler
              </button>
              <button
                onClick={handleUpgradeSubmit}
                className="w-1/2 py-3 rounded-xl bg-gradient-to-r from-akira-blue to-akira-cyan text-white text-xs font-mono font-bold hover:opacity-95 transition"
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

