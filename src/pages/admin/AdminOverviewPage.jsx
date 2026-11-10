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
  Zap,
  Sparkles
} from 'lucide-react';

export default function AdminOverviewPage() {
  const stats = {
    totalMerchants: 248,
    activeMerchants: 194,
    payingMerchants: 162,
    mrrDZD: 2418000,
    arrDZD: 29016000,
    churnRate: "2.1%",
    trialConversionRate: "68.4%",
    arpaDZD: 14925,
    grossMargin: "86.2%",
    costs: {
      servers: 85000,
      aiTokens: 142000,
      whatsappMeta: 94000,
      supportStaff: 180000,
    }
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#6b3d24]/20 text-[#b08468] border border-[#6b3d24]/30 text-xs font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Pilotage Plateforme SaaS
            </span>
            <span className="text-xs text-[#a69580]">Écosystème National</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Vue d'Ensemble &amp; Métriques Commerciales AKIRA
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Unit economics consolidés, performance financière et supervision des flux marchands.
          </p>
        </div>

        <div className="px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2 self-start sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Plateforme 100% Opérationnelle</span>
        </div>
      </div>

      {/* Primary Financial Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#6b3d24]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium">MRR (Revenu Récurrent Mensuel)</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {stats.mrrDZD.toLocaleString()} <span className="text-sm font-normal text-emerald-400/70">DZD</span>
          </div>
          <span className="text-xs text-emerald-400 font-medium block">+14.8% vs mois précédent</span>
        </div>

        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#6b3d24]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium">ARR (Revenu Annualisé)</span>
          <div className="text-2xl sm:text-3xl font-black text-[#fbf7f0] font-mono tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {stats.arrDZD.toLocaleString()} <span className="text-sm font-normal text-[#a69580]">DZD</span>
          </div>
          <span className="text-xs text-[#a69580] block">Base abonnés réels</span>
        </div>

        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#6b3d24]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium">Marchands Payants</span>
          <div className="text-2xl sm:text-3xl font-black text-[#b08468] font-mono tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {stats.payingMerchants} <span className="text-sm font-normal text-[#a69580]">/ {stats.totalMerchants}</span>
          </div>
          <span className="text-xs text-emerald-400 font-medium block">68.4% conversion d'essai</span>
        </div>

        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#6b3d24]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium">Taux d'Étrition (Churn)</span>
          <div className="text-2xl sm:text-3xl font-black text-[#d6b8a4] font-mono tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {stats.churnRate}
          </div>
          <span className="text-xs text-[#a69580] block">Marge brute SaaS : {stats.grossMargin}</span>
        </div>
      </div>

      {/* Unit Economics Breakdown Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Unit Economics Card */}
        <div className="lg:col-span-7 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.1)] pb-4">
            <div>
              <h2 
                className="text-base font-bold text-[#fbf7f0] tracking-tight"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                Économie Unitaire &amp; Structure des Coûts
              </h2>
              <p className="text-xs text-[#a69580] mt-0.5">
                Dépenses réelles d'infrastructure et marge nette par compte marchand
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              Modèle Rentable
            </span>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] flex justify-between items-center">
              <div>
                <strong className="text-[#fbf7f0] block font-semibold text-sm">ARPA (Revenu Moyen par Compte) :</strong>
                <span className="text-[#a69580] text-[11px]">Moyenne pondérée Starter + Pro + Business</span>
              </div>
              <span className="text-base font-bold text-emerald-400 font-mono">+{stats.arpaDZD.toLocaleString()} DZD / mois</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-2.5">
              <span className="text-[#a69580] uppercase text-[10px] font-bold block">Détail des Coûts d'Exploitation :</span>
              <div className="flex justify-between text-[#ded2be]">
                <span>Infrastructure Cloud &amp; Base de Données</span>
                <span className="text-[#fbf7f0] font-mono">{stats.costs.servers.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-[#ded2be]">
                <span>API Jetons IA (Gemini / Claude Server)</span>
                <span className="text-[#fbf7f0] font-mono">{stats.costs.aiTokens.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-[#ded2be]">
                <span>Messagerie Meta WhatsApp Cloud API</span>
                <span className="text-[#fbf7f0] font-mono">{stats.costs.whatsappMeta.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-[#ded2be]">
                <span>Support &amp; Équipe Technique Alger</span>
                <span className="text-[#fbf7f0] font-mono">{stats.costs.supportStaff.toLocaleString()} DZD</span>
              </div>
              <div className="border-t border-[rgba(230,185,141,0.1)] pt-2.5 flex justify-between font-bold text-rose-400">
                <span>TOTAL DÉPENSES MENSUELLES :</span>
                <span className="font-mono">{(stats.costs.servers + stats.costs.aiTokens + stats.costs.whatsappMeta + stats.costs.supportStaff).toLocaleString()} DZD</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex justify-between items-center text-emerald-300 font-bold">
              <span>BÉNÉFICE NET OPÉRATIONNEL :</span>
              <span className="text-lg text-emerald-400 font-mono">
                +{(stats.mrrDZD - (stats.costs.servers + stats.costs.aiTokens + stats.costs.whatsappMeta + stats.costs.supportStaff)).toLocaleString()} DZD / mois
              </span>
            </div>
          </div>
        </div>

        {/* Plan Breakdown */}
        <div className="lg:col-span-5 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
          <h2 
            className="text-base font-bold text-[#fbf7f0] tracking-tight border-b border-[rgba(230,185,141,0.1)] pb-4"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Répartition des Abonnements Marchands
          </h2>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] flex items-center justify-between">
              <div>
                <strong className="text-[#fbf7f0] block font-semibold">Starter (4 900 DZD)</strong>
                <span className="text-[#a69580] text-[11px]">38 marchands actifs</span>
              </div>
              <span className="font-bold text-[#ded2be] font-mono">186 200 DZD</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#6b3d24]/20 border border-[#6b3d24]/35 flex items-center justify-between">
              <div>
                <strong className="text-[#b08468] block font-semibold">Pro (9 900 DZD)</strong>
                <span className="text-[#a69580] text-[11px]">96 marchands (Forfait Principal)</span>
              </div>
              <span className="font-bold text-emerald-400 font-mono">950 400 DZD</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] flex items-center justify-between">
              <div>
                <strong className="text-[#d6b8a4] block font-semibold">Business (21 900 DZD)</strong>
                <span className="text-[#a69580] text-[11px]">24 marchands</span>
              </div>
              <span className="font-bold text-[#ded2be] font-mono">525 600 DZD</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] flex items-center justify-between">
              <div>
                <strong className="text-amber-300 block font-semibold">Enterprise (Sur-mesure)</strong>
                <span className="text-[#a69580] text-[11px]">4 grands comptes distributeurs</span>
              </div>
              <span className="font-bold text-emerald-400 font-mono">755 800 DZD</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
