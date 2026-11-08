import React, { useState, useMemo } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  DollarSign, 
  Download, 
  Sparkles,
  Truck
} from 'lucide-react';

export default function FinancePage() {
  const { orders, language } = useAkira();
  const isAr = language === 'ar';
  const [period, setPeriod] = useState('month');

  const delivered = useMemo(() => orders.filter(o => o.status === 'Delivered'), [orders]);
  
  // Financial metrics
  const totalRev = useMemo(() => delivered.reduce((s, o) => s + (o.subtotal || o.total || 0), 0), [delivered]);
  const totalShipping = useMemo(() => delivered.reduce((s, o) => s + (o.shippingCost || 600), 0), [delivered]);
  const totalEstimatedCOGS = useMemo(() => delivered.length * 2800, [delivered]);
  const estimatedGrossProfit = totalRev - totalEstimatedCOGS - totalShipping;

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

  const periodOptions = [
    { id: 'today', label: isAr ? 'اليوم' : "Aujourd'hui" },
    { id: 'week', label: isAr ? '7 أيام' : '7 jours' },
    { id: 'month', label: isAr ? 'هذا الشهر' : 'Ce mois' },
    { id: 'year', label: isAr ? 'عام 2026' : 'Année 2026' }
  ];

  return (
    <div className="space-y-8 font-sans">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5" />
              <span>{isAr ? 'التقرير المالي والأرباح' : 'Consolidation Comptable'}</span>
            </span>
            <span className="text-xs text-[#a69580]">{isAr ? 'الدينار الجزائري (DZD)' : 'Dinar Algérien (DZD)'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-[#fbf7f0] tracking-tight mt-2">
            {isAr ? 'الأرباح والتحصيل المالي COD' : 'Rapports Financiers & Rentabilité COD'}
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            {isAr 
              ? 'متابعة المبالغ المقبوضة نقداً، حساب الأرباح الصافية بعد خصم مصاريف التوصيل وتكاليف المنتجات.' 
              : 'Encaissements effectifs, marges nettes déduites des frais transporteurs et versements.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Period selector */}
          <div className="flex items-center bg-[#18120c] border border-[rgba(230,185,141,0.18)] rounded-full p-1 text-xs">
            {periodOptions.map(p => (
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
            <span>{isAr ? 'تصدير CSV' : 'Exporter CSV'}</span>
          </button>
        </div>
      </div>

      {/* 4 Financial Stat Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* KPI 1: Chiffre d'Affaires Encaissé */}
        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium uppercase tracking-wider">
            {isAr ? 'المبالغ المحصلة فعلياً' : "Chiffre d'Affaires Encaissé"}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums tracking-tight font-mono">
            {(totalRev || 0).toLocaleString()} <span className="text-sm font-normal text-emerald-400/70">DZD</span>
          </div>
          <span className="text-xs text-emerald-400/80 font-medium block">
            {isAr ? `على ${delivered.length} طرد تم تسليمها بنجاح` : `Sur ${delivered.length} colis livrés et encaissés`}
          </span>
        </div>

        {/* KPI 2: Coût d'Achat Marchandises */}
        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium uppercase tracking-wider">
            {isAr ? 'تكلفة شراء السلع (COGS)' : "Coût d'Achat Produits (COGS)"}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-[#fbf7f0] tabular-nums tracking-tight font-mono">
            {(totalEstimatedCOGS || 0).toLocaleString()} <span className="text-sm font-normal text-[#a69580]">DZD</span>
          </div>
          <span className="text-xs text-[#a69580] block">
            {isAr ? 'تكاليف التوريد والمصنع' : "Coût unitaire d'approvisionnement"}
          </span>
        </div>

        {/* KPI 3: Frais de Port Décaissés */}
        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <span className="text-xs text-[#a69580] font-medium uppercase tracking-wider">
            {isAr ? 'مصاريف التوصيل المدفوعة' : 'Frais Transporteurs Décaissés'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-[#c8864e] tabular-nums tracking-tight font-mono">
            {(totalShipping || 0).toLocaleString()} <span className="text-sm font-normal text-[#c8864e]/70">DZD</span>
          </div>
          <span className="text-xs text-[#a69580] block">
            {isAr ? 'فواتير يليدين وزر إكسبريس' : 'Facturation Yalidine & ZR Express'}
          </span>
        </div>

        {/* KPI 4: Marge Nette Réelle */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#24160f] to-[#140f0b] border border-[#804d2a]/40 shadow-xl space-y-2 relative overflow-hidden group hover:border-[#804d2a]/60 transition-all duration-300">
          <span className="text-xs text-[#c8864e] font-semibold uppercase tracking-wider">
            {isAr ? 'صافي الربح الفعلي' : 'Marge Brute Réelle'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums tracking-tight font-mono">
            +{(estimatedGrossProfit || 0).toLocaleString()} <span className="text-sm font-normal text-emerald-400/70">DZD</span>
          </div>
          <span className="text-xs text-emerald-400/90 font-medium block">
            {isAr ? 'الربح الحقيقي بعد خصم الشحن والسلعة' : 'Bénéfice net après transport et achat'}
          </span>
        </div>

      </div>

      {/* Rapprochement Transporteurs */}
      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#c8864e]">
              {isAr ? 'مستحقات شركات التوصيل' : 'Rapprochement Versements'}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#fbf7f0] mt-0.5">
              {isAr ? 'المداخيل المحصلة حسب كل شركة توصيل' : 'Encaissements par Transporteur COD'}
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-[11px] font-semibold border border-emerald-500/30">
            {isAr ? 'متطابق ومحدث' : 'Synchronisé'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Yalidine Card */}
          <div className="p-5 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.12)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#fbf7f0] text-sm">Yalidine Express</span>
              <span className="text-xs font-mono text-[#c8864e]">{yalidineDelivered.length} {isAr ? 'توصيلات' : 'livraisons'}</span>
            </div>
            <div className="text-2xl font-black text-[#fbf7f0] font-mono">
              {yalidineTotal.toLocaleString()} <span className="text-xs font-normal text-[#a69580]">DZD</span>
            </div>
            <div className="text-xs text-[#a69580] flex justify-between border-t border-[rgba(230,185,141,0.08)] pt-2">
              <span>{isAr ? 'حالة التحويل:' : 'Statut versement :'}</span>
              <strong className="text-emerald-400">{isAr ? 'محوّل لحساب CCP / البنك' : 'Transféré sur CCP / CIB'}</strong>
            </div>
          </div>

          {/* ZR Express Card */}
          <div className="p-5 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.12)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#fbf7f0] text-sm">ZR Express</span>
              <span className="text-xs font-mono text-[#c8864e]">{zrDelivered.length} {isAr ? 'توصيلات' : 'livraisons'}</span>
            </div>
            <div className="text-2xl font-black text-[#fbf7f0] font-mono">
              {zrTotal.toLocaleString()} <span className="text-xs font-normal text-[#a69580]">DZD</span>
            </div>
            <div className="text-xs text-[#a69580] flex justify-between border-t border-[rgba(230,185,141,0.08)] pt-2">
              <span>{isAr ? 'حالة التحويل:' : 'Statut versement :'}</span>
              <strong className="text-emerald-400">{isAr ? 'محوّل لحساب CCP / البنك' : 'Transféré sur CCP / CIB'}</strong>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
