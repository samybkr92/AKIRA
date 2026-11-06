import React from 'react';
import { useAkira } from '../../context/AkiraContext';
import { DollarSign, TrendingUp, TrendingDown, CreditCard, ShieldCheck, Download, Sparkles } from 'lucide-react';

export default function FinancePage() {
  const { orders } = useAkira();

  const delivered = orders.filter(o => o.status === 'Delivered');
  const totalRev = delivered.reduce((s, o) => s + (o.subtotal || o.total || 0), 0);
  const totalShipping = delivered.reduce((s, o) => s + (o.shippingCost || 600), 0);
  const totalEstimatedCostOfGoods = delivered.length * 2800;
  const estimatedGrossProfit = totalRev - totalEstimatedCostOfGoods;

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5" />
              Consolidation Comptable
            </span>
            <span className="text-xs text-[#a69580]">DZD Cash Encaissement</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Rapports Financiers &amp; Rentabilité COD
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Encaissements effectifs, marges nettes déduites des retours transporteurs et rapprochements bancaires.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium">Chiffre d'Affaires Encaissé</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {(totalRev || 0).toLocaleString()} <span className="text-sm font-normal text-emerald-400/70">DZD</span>
          </div>
          <span className="text-xs text-emerald-400/80 font-medium block">Sur colis livrés avec succès</span>
        </div>

        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium">Coût d'Achat Marchandises</span>
          <div className="text-2xl sm:text-3xl font-black text-[#fbf7f0] tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {(totalEstimatedCostOfGoods || 0).toLocaleString()} <span className="text-sm font-normal text-[#a69580]">DZD</span>
          </div>
          <span className="text-xs text-[#a69580] block">Articles vendus (COGS)</span>
        </div>

        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium">Frais Port Décaissés</span>
          <div className="text-2xl sm:text-3xl font-black text-[#c8864e] tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {(totalShipping || 0).toLocaleString()} <span className="text-sm font-normal text-[#c8864e]/70">DZD</span>
          </div>
          <span className="text-xs text-[#a69580] block">Yalidine + ZR Express</span>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#24160f] to-[#140f0b] border border-[#804d2a]/40 shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/60 transition-all duration-300">
          <span className="text-xs text-[#c8864e] font-semibold">Marge Brute Réelle</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            +{(estimatedGrossProfit || 0).toLocaleString()} <span className="text-sm font-normal text-emerald-400/70">DZD</span>
          </div>
          <span className="text-xs text-emerald-400/90 font-medium block">Bénéfice opérationnel net</span>
        </div>
      </div>
    </div>
  );
}
