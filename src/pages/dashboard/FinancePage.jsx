import React, { useState, useMemo } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  ShieldCheck, 
  Download, 
  Sparkles,
  Calendar,
  Truck,
  ArrowUpRight,
  Filter,
  CheckCircle2
} from 'lucide-react';

export default function FinancePage() {
  const { orders } = useAkira();
  const [period, setPeriod] = useState('month');

  const delivered = useMemo(() => orders.filter(o => o.status === 'Delivered'), [orders]);
  const returned = useMemo(() => orders.filter(o => o.status === 'Returned'), [orders]);
  
  // Financial metrics
  const totalRev = useMemo(() => delivered.reduce((s, o) => s + (o.subtotal || o.total || 0), 0), [delivered]);
  const totalShipping = useMemo(() => delivered.reduce((s, o) => s + (o.shippingCost || 600), 0), [delivered]);
  const totalEstimatedCOGS = useMemo(() => delivered.length * 2800, [delivered]);
  const estimatedGrossProfit = totalRev - totalEstimatedCOGS - totalShipping;
  const estimatedSavedByAntiRetour = 48500;

  // Courier reconciliations
  const yalidineDelivered = delivered.filter(o => o.courier === 'Yalidine');
  const zrDelivered = delivered.filter(o => o.courier === 'ZR Express');
  const yalidineTotal = yalidineDelivered.reduce((s, o) => s + (o.total || 0), 0);
  const zrTotal = zrDelivered.reduce((s, o) => s + (o.total || 0), 0);

  const handleExportCSV = () => {
    const headers = "Date,Reference,Client,Wilaya,Transporteur,MontantBrutDZD,FraisPortDZD,COGS_EstimeDZD,MargeNetteDZD\n";
    const rows = delivered.map(o => {
      const cogs = 2800;
      const shipping = o.shippingCost || 600;
      const net = (o.total || 0) - cogs - shipping;
      return `${o.createdAt || '2026-11-05'},${o.id},"${o.customerName}","${o.wilayaName || 'Alger'}",${o.courier || 'Yalidine'},${o.total || 0},${shipping},${cogs},${net}`;
    }).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `akira-comptabilite-cod-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5" />
              Consolidation Comptable
            </span>
            <span className="text-xs text-[#a69580]">Dinar Algérien (DZD)</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Rapports Financiers &amp; Rentabilité COD
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Encaissements effectifs, marges nettes déduites des frais transporteurs et rapprochements des versements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Period selector */}
          <div className="flex items-center bg-[#18120c] border border-[rgba(230,185,141,0.18)] rounded-full p-1 text-xs">
            {[
              { id: 'today', label: "Aujourd'hui" },
              { id: 'week', label: '7 jours' },
              { id: 'month', label: 'Ce mois' },
              { id: 'year', label: 'Année 2026' }
            ].map(p => (
              <button
                key={p.id}
                onClick={() => setPeriod(p.id)}
                className={`px-3 py-1 rounded-full font-semibold transition ${
                  period === p.id 
                    ? 'bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] shadow-sm' 
                    : 'text-[#a69580] hover:text-[#fbf7f0]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#18120c] hover:bg-[#221810] border border-[rgba(230,185,141,0.2)] text-xs font-semibold text-[#fbf7f0] transition shadow-sm cursor-pointer shrink-0"
          >
            <Download className="w-3.5 h-3.5 text-[#c8864e]" />
            <span>Exporter CSV</span>
          </button>
        </div>
      </div>

      {/* 4 Financial Stat Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* KPI 1: Chiffre d'Affaires Encaissé */}
        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium uppercase tracking-wider">Chiffre d'Affaires Encaissé</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {(totalRev || 0).toLocaleString()} <span className="text-sm font-normal text-emerald-400/70">DZD</span>
          </div>
          <span className="text-xs text-emerald-400/80 font-medium block">
            Sur {delivered.length} colis livrés et encaissés
          </span>
        </div>

        {/* KPI 2: Coût d'Achat Marchandises */}
        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium uppercase tracking-wider">Coût d'Achat Produits (COGS)</span>
          <div className="text-2xl sm:text-3xl font-black text-[#fbf7f0] tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {(totalEstimatedCOGS || 0).toLocaleString()} <span className="text-sm font-normal text-[#a69580]">DZD</span>
          </div>
          <span className="text-xs text-[#a69580] block">
            Coût unitaire d'approvisionnement
          </span>
        </div>

        {/* KPI 3: Frais de Port Décaissés */}
        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium uppercase tracking-wider">Frais Transporteurs Décaissés</span>
          <div className="text-2xl sm:text-3xl font-black text-[#c8864e] tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {(totalShipping || 0).toLocaleString()} <span className="text-sm font-normal text-[#c8864e]/70">DZD</span>
          </div>
          <span className="text-xs text-[#a69580] block">
            Facturation Yalidine &amp; ZR Express
          </span>
        </div>

        {/* KPI 4: Marge Nette Réelle */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#24160f] to-[#140f0b] border border-[#804d2a]/40 shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/60 transition-all duration-300">
          <span className="text-xs text-[#c8864e] font-semibold uppercase tracking-wider">Marge Brute Réelle</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            +{(estimatedGrossProfit || 0).toLocaleString()} <span className="text-sm font-normal text-emerald-400/70">DZD</span>
          </div>
          <span className="text-xs text-emerald-400/90 font-medium block">
            Bénéfice net après transport et achat
          </span>
        </div>

      </div>

      {/* Rapprochement Transporteurs & Waterfall */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Courier Reconciliation */}
        <div className="lg:col-span-2 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#c8864e]">Rapprochement Versements</span>
              <h2 className="text-lg sm:text-xl font-bold text-[#fbf7f0] mt-0.5" style={{ fontFamily: 'Syne, sans-serif' }}>
                Encaissements par Transporteur COD
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-[11px] font-semibold border border-emerald-500/30">
              Synchronisé
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Yalidine Card */}
            <div className="p-5 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.12)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#fbf7f0] text-sm">Yalidine Express</span>
                <span className="text-xs font-mono text-[#c8864e]">{yalidineDelivered.length} livraisons</span>
              </div>
              <div className="text-2xl font-black text-[#fbf7f0] font-mono">
                {yalidineTotal.toLocaleString()} <span className="text-xs font-normal text-[#a69580]">DZD</span>
              </div>
              <div className="text-xs text-[#a69580] flex justify-between border-t border-[rgba(230,185,141,0.08)] pt-2">
                <span>Statut versement :</span>
                <strong className="text-emerald-400">Transféré sur CCP / CIB</strong>
              </div>
            </div>

            {/* ZR Express Card */}
            <div className="p-5 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.12)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#fbf7f0] text-sm">ZR Express</span>
                <span className="text-xs font-mono text-[#c8864e]">{zrDelivered.length} livraisons</span>
              </div>
              <div className="text-2xl font-black text-[#fbf7f0] font-mono">
                {zrTotal.toLocaleString()} <span className="text-xs font-normal text-[#a69580]">DZD</span>
              </div>
              <div className="text-xs text-[#a69580] flex justify-between border-t border-[rgba(230,185,141,0.08)] pt-2">
                <span>Statut versement :</span>
                <strong className="text-emerald-400">Transféré sur compte BNA</strong>
              </div>
            </div>
          </div>

          {/* Anti-retour savings callout */}
          <div className="p-4 rounded-2xl bg-[#221810] border border-[#804d2a]/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#c8864e] shrink-0" />
              <div className="text-xs text-[#ded2be]">
                <strong className="text-[#fbf7f0] block">Pertes évitées grâce au scoring anti-retour</strong>
                <span>38 expéditions à risque bloquées avant paiement des frais de retour.</span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="text-sm font-black font-mono text-emerald-400">+{estimatedSavedByAntiRetour.toLocaleString()} DZD</span>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Cost Structure breakdown */}
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#c8864e]">Structure des Coûts</span>
            <h3 className="text-lg font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>
              Répartition sur Ventes Réalisées
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-[#ded2be] mb-1">
                  <span>Marge Nette Réelle</span>
                  <strong className="text-emerald-400 font-bold">48.2%</strong>
                </div>
                <div className="h-2 rounded-full bg-[#18120c] overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '48.2%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#ded2be] mb-1">
                  <span>Achat Marchandises (COGS)</span>
                  <strong className="text-[#ded2be] font-bold">38.4%</strong>
                </div>
                <div className="h-2 rounded-full bg-[#18120c] overflow-hidden">
                  <div className="h-full bg-[#c8864e] rounded-full" style={{ width: '38.4%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#ded2be] mb-1">
                  <span>Frais Port &amp; Expéditions</span>
                  <strong className="text-[#a69580] font-bold">13.4%</strong>
                </div>
                <div className="h-2 rounded-full bg-[#18120c] overflow-hidden">
                  <div className="h-full bg-[#804d2a] rounded-full" style={{ width: '13.4%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.1)] text-xs text-[#ded2be]/80">
            Ratio de rentabilité net optimal sur le secteur e-commerce algérien.
          </div>
        </div>

      </div>

      {/* Recent Delivered Transactions Ledger */}
      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#c8864e]">Journal des Encaissements</span>
            <h2 className="text-xl font-bold text-[#fbf7f0] mt-0.5" style={{ fontFamily: 'Syne, sans-serif' }}>
              Détail des Colis Encaissés
            </h2>
          </div>
          <span className="text-xs text-[#a69580]">{delivered.length} transactions validées</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(230,185,141,0.1)] text-[#a69580] uppercase tracking-wider text-[10px]">
                <th className="py-3 px-3">Réf</th>
                <th className="py-3 px-3">Client</th>
                <th className="py-3 px-3">Wilaya</th>
                <th className="py-3 px-3">Transporteur</th>
                <th className="py-3 px-3">Montant Brut</th>
                <th className="py-3 px-3">Frais Port</th>
                <th className="py-3 px-3">Marge Estimée</th>
                <th className="py-3 px-3">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(230,185,141,0.06)]">
              {delivered.map(order => {
                const shipping = order.shippingCost || 600;
                const net = (order.total || 0) - 2800 - shipping;
                return (
                  <tr key={order.id} className="hover:bg-[#221810]/40 transition">
                    <td className="py-3.5 px-3 font-mono font-semibold text-[#c8864e]">{order.id}</td>
                    <td className="py-3.5 px-3 font-medium text-[#fbf7f0]">{order.customerName}</td>
                    <td className="py-3.5 px-3 text-[#ded2be]">{order.wilayaName || 'Alger (16)'}</td>
                    <td className="py-3.5 px-3 text-[#ded2be] font-medium">{order.courier || 'Yalidine'}</td>
                    <td className="py-3.5 px-3 font-mono font-bold text-[#fbf7f0]">
                      {(order.total || 0).toLocaleString()} DZD
                    </td>
                    <td className="py-3.5 px-3 font-mono text-[#c8864e]">-{shipping} DZD</td>
                    <td className="py-3.5 px-3 font-mono font-bold text-emerald-400">+{net.toLocaleString()} DZD</td>
                    <td className="py-3.5 px-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                        Encaissé
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
