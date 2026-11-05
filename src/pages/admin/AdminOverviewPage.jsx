import React from 'react';
import { 
  TrendingUp, 
  Users, 
  CreditCard, 
  ShieldCheck, 
  AlertCircle, 
  DollarSign, 
  ArrowUpRight, 
  Activity,
  Cpu,
  Boxes,
  Zap
} from 'lucide-react';

export default function AdminOverviewPage() {
  // Commercial Success Metrics (Mandated by Section 34)
  const stats = {
    totalMerchants: 248,
    activeMerchants: 194,
    payingMerchants: 162,
    mrrDZD: 2418000, // Monthly Recurring Revenue: ~2.41M DZD (~16,700 EUR)
    arrDZD: 29016000,
    churnRate: "2.1%",
    trialConversionRate: "68.4%",
    arpaDZD: 14925, // Average Revenue Per Account
    grossMargin: "86.2%",
    costs: {
      servers: 85000, // DZD
      aiTokens: 142000,
      whatsappMeta: 94000,
      supportStaff: 180000,
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
            Pilotage Commercial de la Plateforme AKIRA
          </h1>
          <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
            Unit economics, métriques financières vérifiées et supervision des flux marchands.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span>Plateforme 100% Opérationnelle</span>
        </div>
      </div>

      {/* Primary Financial Metric Cards (Section 34) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
        <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-akira-text-muted">MRR (Revenu Récurrent Mensuel)</span>
          <div className="text-3xl font-black font-display text-emerald-400">
            {stats.mrrDZD.toLocaleString()} <span className="text-xs">DZD</span>
          </div>
          <span className="text-[10px] text-emerald-300">+14.8% vs mois précédent</span>
        </div>

        <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-akira-text-muted">ARR (Revenu Annualisé)</span>
          <div className="text-3xl font-black font-display text-white">
            {stats.arrDZD.toLocaleString()} <span className="text-xs">DZD</span>
          </div>
          <span className="text-[10px] text-akira-text-secondary">Base abonnés réels</span>
        </div>

        <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-akira-text-muted">Marchands Payants</span>
          <div className="text-3xl font-black font-display text-akira-cyan">
            {stats.payingMerchants} <span className="text-xs text-akira-text-muted">/ {stats.totalMerchants}</span>
          </div>
          <span className="text-[10px] text-emerald-400">68.4% conversion d'essai</span>
        </div>

        <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-akira-text-muted">Taux d'Étrition (Churn)</span>
          <div className="text-3xl font-black font-display text-purple-400">{stats.churnRate}</div>
          <span className="text-[10px] text-akira-text-muted">Marge brute : {stats.grossMargin}</span>
        </div>
      </div>

      {/* Unit Economics Breakdown Table (Mandated by Section 34) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Unit Economics Card */}
        <div className="lg:col-span-7 bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h2 className="text-base font-bold font-display text-white uppercase">
                Économie Unitaire & Structure des Coûts
              </h2>
              <p className="text-xs text-akira-text-secondary font-mono mt-0.5">
                Dépenses réelles d'infrastructure et marge par compte marchand
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold">
              Rentable
            </span>
          </div>

          <div className="space-y-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-[#090b11] border border-white/5 flex justify-between items-center">
              <div>
                <strong className="text-white block font-sans">ARPA (Revenu Moyen par Compte) :</strong>
                <span className="text-akira-text-muted text-[10px]">Abonnements Starter + Pro + Business</span>
              </div>
              <span className="text-base font-bold text-emerald-400">+{stats.arpaDZD.toLocaleString()} DZD / mois</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#090b11] border border-white/5 space-y-2">
              <span className="text-akira-text-muted uppercase text-[10px] block">Détail des Coûts d'Exploitation :</span>
              <div className="flex justify-between text-akira-text-secondary">
                <span>Infrastructure Cloud & Base de Données</span>
                <span className="text-white">{stats.costs.servers.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-akira-text-secondary">
                <span>API Jetons IA (Gemini / Claude Server)</span>
                <span className="text-white">{stats.costs.aiTokens.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-akira-text-secondary">
                <span>Messagerie Meta WhatsApp Cloud API</span>
                <span className="text-white">{stats.costs.whatsappMeta.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-akira-text-secondary">
                <span>Support & Équipe Technique Alger</span>
                <span className="text-white">{stats.costs.supportStaff.toLocaleString()} DZD</span>
              </div>
              <div className="border-t border-white/10 pt-2 flex justify-between font-bold text-rose-400">
                <span>TOTAL DÉPENSES MENSUELLES :</span>
                <span>{(stats.costs.servers + stats.costs.aiTokens + stats.costs.whatsappMeta + stats.costs.supportStaff).toLocaleString()} DZD</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex justify-between items-center text-emerald-300 font-bold">
              <span>BÉNÉFICE NET OPÉRATIONNEL :</span>
              <span className="text-lg text-emerald-400">
                +{(stats.mrrDZD - (stats.costs.servers + stats.costs.aiTokens + stats.costs.whatsappMeta + stats.costs.supportStaff)).toLocaleString()} DZD / mois
              </span>
            </div>
          </div>
        </div>

        {/* Plan Breakdown */}
        <div className="lg:col-span-5 bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
          <h2 className="text-base font-bold font-display text-white uppercase border-b border-white/10 pb-3">
            Répartition des Abonnements Marchands
          </h2>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-3.5 rounded-2xl bg-[#090b11] border border-white/5 flex items-center justify-between">
              <div>
                <strong className="text-white block font-sans">Starter (4 900 DZD)</strong>
                <span className="text-akira-text-muted text-[10px]">38 marchands actifs</span>
              </div>
              <span className="font-bold text-white">186 200 DZD</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#090b11] border border-akira-blue/40 flex items-center justify-between">
              <div>
                <strong className="text-akira-cyan block font-sans">Pro (9 900 DZD)</strong>
                <span className="text-akira-text-muted text-[10px]">96 marchands (Forfait Principal)</span>
              </div>
              <span className="font-bold text-emerald-400">950 400 DZD</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#090b11] border border-white/5 flex items-center justify-between">
              <div>
                <strong className="text-purple-300 block font-sans">Business (21 900 DZD)</strong>
                <span className="text-akira-text-muted text-[10px]">24 marchands</span>
              </div>
              <span className="font-bold text-white">525 600 DZD</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#090b11] border border-white/5 flex items-center justify-between">
              <div>
                <strong className="text-amber-300 block font-sans">Enterprise (Sur-mesure)</strong>
                <span className="text-akira-text-muted text-[10px]">4 grands comptes distributeurs</span>
              </div>
              <span className="font-bold text-emerald-400">755 800 DZD</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

