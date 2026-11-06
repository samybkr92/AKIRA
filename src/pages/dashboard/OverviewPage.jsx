import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { 
  ShoppingCart, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  ArrowUpRight, 
  Bot, 
  Store, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Zap
} from 'lucide-react';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';

export default function OverviewPage() {
  const { 
    user, 
    orders, 
    recoveryCampaigns
  } = useAkira();

  const netRevenueDZD = (orders || [])
    .filter(o => o.status === 'Delivered')
    .reduce((sum, o) => sum + (o.total || o.subtotal || 0), 0);
  const estimatedSavedByAntiRetour = 48500;

  const totalDelivered = (orders || []).filter(o => o.status === 'Delivered').length;
  const totalReturned = (orders || []).filter(o => o.status === 'Returned').length;
  const deliveryRate = Math.round((totalDelivered / (totalDelivered + totalReturned || 1)) * 100);
  const campaign = recoveryCampaigns?.[0];

  return (
    <div className="space-y-8 font-sans">
      
      {/* Top Status Bar Pill */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3 rounded-2xl bg-[#140f0b] border border-[#e6b98d]/10 text-xs shadow-lg">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#804d2a] animate-pulse" />
          <span className="text-[#fbf7f0] font-bold tracking-wider uppercase text-[11px]">Système Opérationnel</span>
          <span className="text-[#e6b98d]/20">•</span>
          <span className="text-[#ded2be]/70">58 Wilayas Connectées — Yalidine Express &amp; ZR Express</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-[#a69580]">
          <span>Marchand: <strong className="text-[#fbf7f0] font-medium">{user.businessName}</strong></span>
          <span>•</span>
          <span className="text-[#c8864e] font-semibold">Active Engine</span>
        </div>
      </div>

      {/* Hero Operational Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#24160e] via-[#16110c] to-[#0a0806] border border-[#804d2a]/35 p-8 sm:p-10 shadow-2xl">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#e6b98d] text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Commerce Intelligence V4.0</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight leading-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
              Salam, {user.name}
            </h1>
            <p className="text-sm sm:text-base text-[#ded2be] max-w-2xl leading-relaxed">
              Vos flux Cash On Delivery sont sous contrôle. L'intelligence anti-retour a sécurisé vos commandes et le moteur de récupération a relancé vos paniers abandonnés.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to={`/store/${user.storeSlug}`}
              target="_blank"
              className="px-5 py-3 rounded-full bg-[#18120c] hover:bg-[#241a12] text-[#fbf7f0] border border-[#e6b98d]/14 transition-all font-semibold text-xs flex items-center gap-2 shadow-sm"
            >
              <span>Boutique Publique</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#c8864e]" />
            </Link>
            <Link
              to="/dashboard/ai"
              className="px-5 py-3 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold transition-all text-xs flex items-center gap-2 shadow-lg shadow-[#804d2a]/30 border border-[#c8864e]/30"
            >
              <Bot className="w-4 h-4" />
              <span>Assistant IA</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* KPI 1: Chiffre d'Affaires Livré */}
        <div className="bg-[#16110c] border border-[#e6b98d]/10 hover:border-[#804d2a]/40 rounded-2xl p-6 space-y-3 transition-all duration-300 shadow-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-[#a69580] uppercase tracking-wider">
            <span>Chiffre d'Affaires</span>
            <div className="w-8 h-8 rounded-xl bg-white/[0.04] flex items-center justify-center text-[#c8864e]">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-[#fbf7f0] font-mono tabular-nums">
            {(netRevenueDZD || 0).toLocaleString()} <span className="text-sm font-normal text-[#a69580]">DZD</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
            <TrendingUp className="w-3 h-3" />
            <span>+18.4% ce mois</span>
          </div>
        </div>

        {/* KPI 2: Taux de Livraison COD */}
        <div className="bg-[#16110c] border border-[#e6b98d]/10 hover:border-[#804d2a]/40 rounded-2xl p-6 space-y-3 transition-all duration-300 shadow-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-[#a69580] uppercase tracking-wider">
            <span>Taux de Livraison</span>
            <div className="w-8 h-8 rounded-xl bg-white/[0.04] flex items-center justify-center text-emerald-400">
              <Truck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-[#fbf7f0] font-mono tabular-nums">
            {deliveryRate}%
          </div>
          <div className="text-xs text-[#a69580] font-medium">
            {totalDelivered} livrées / {totalReturned} retours
          </div>
        </div>

        {/* KPI 3: Économies Anti-Retour */}
        <div className="bg-[#221711] border border-[#804d2a]/40 hover:border-[#804d2a]/70 rounded-2xl p-6 space-y-3 transition-all duration-300 shadow-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-[#e6b98d] uppercase tracking-wider">
            <span>Économisé Anti-Retour</span>
            <div className="w-8 h-8 rounded-xl bg-[#804d2a]/20 flex items-center justify-center text-[#c8864e]">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-[#e6b98d] font-mono tabular-nums">
            {(estimatedSavedByAntiRetour || 0).toLocaleString()} <span className="text-sm font-normal text-[#ded2be]/60">DZD</span>
          </div>
          <div className="text-xs text-[#ded2be]/80">
            Frais d'aller-retour évités
          </div>
        </div>

        {/* KPI 4: Revenu Récupéré Paniers */}
        <div className="bg-[#16110c] border border-[#e6b98d]/10 hover:border-[#804d2a]/40 rounded-2xl p-6 space-y-3 transition-all duration-300 shadow-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-[#a69580] uppercase tracking-wider">
            <span>Paniers Récupérés</span>
            <div className="w-8 h-8 rounded-xl bg-white/[0.04] flex items-center justify-center text-[#ded2be]">
              <RotateCcw className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-[#fbf7f0] font-mono tabular-nums">
            {campaign?.stats?.recoveredRevenueDZD ? campaign.stats.recoveredRevenueDZD.toLocaleString() : '489,600'} <span className="text-sm font-normal text-[#a69580]">DZD</span>
          </div>
          <div className="text-xs text-emerald-400 font-semibold">
            43 ventes sauvées via WhatsApp
          </div>
        </div>

      </div>

      {/* Main Content Split: Live Orders + Carrier Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Live Scored Orders Table */}
        <div className="lg:col-span-2 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-[#c8864e]">Flux en Temps Réel</div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#fbf7f0] mt-1" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
                Dernières Expéditions COD
              </h2>
            </div>
            <Link
              to="/dashboard/orders"
              className="text-xs font-semibold text-[#c8864e] hover:text-[#fbf7f0] flex items-center gap-1 transition"
            >
              <span>Voir tout ({orders.length})</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#e6b98d]/10 text-[#a69580] uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-3">Réf</th>
                  <th className="py-3 px-3">Client</th>
                  <th className="py-3 px-3">Destination</th>
                  <th className="py-3 px-3">Montant</th>
                  <th className="py-3 px-3">Score Risque</th>
                  <th className="py-3 px-3">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6b98d]/08">
                {orders.slice(0, 6).map((order) => {
                  const isSafe = (order.riskScore || 85) >= 70;
                  return (
                    <tr key={order.id} className="hover:bg-[#221810]/50 transition-colors">
                      <td className="py-3.5 px-3 font-mono font-semibold text-[#c8864e]">{order.id}</td>
                      <td className="py-3.5 px-3 font-medium text-[#fbf7f0]">{order.customerName}</td>
                      <td className="py-3.5 px-3 text-[#ded2be]">
                        <div>Wilaya {order.wilayaCode}</div>
                        <div className="text-[10px] text-[#a69580]">{order.deliveryType}</div>
                      </td>
                      <td className="py-3.5 px-3 font-mono font-semibold text-[#fbf7f0]">
                        {(order.total || order.subtotal || 0).toLocaleString()} DZD
                      </td>
                      <td className="py-3.5 px-3">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                          isSafe 
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' 
                            : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                        }`}>
                          {order.riskScore || 88}/100
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          order.status === 'Delivered' ? 'bg-emerald-500/15 text-emerald-400' :
                          order.status === 'In Transit' ? 'bg-[#804d2a]/20 text-[#e6b98d]' :
                          order.status === 'Returned' ? 'bg-rose-500/15 text-rose-400' :
                          'bg-[#221810] text-[#ded2be]'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Carrier Routing Intelligence Card */}
        <div className="bg-[#16110c] border border-[#e6b98d]/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#c8864e]">Carrier Matrix</span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                Direct Sync
              </span>
            </div>

            <h3 className="text-xl font-bold text-[#fbf7f0]" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
              Routage Transporteurs
            </h3>
            <p className="text-xs text-[#ded2be] leading-relaxed">
              Akira répartit dynamiquement vos colis entre Yalidine Express et ZR Express selon les taux de livraison réels de chaque wilaya.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-2xl bg-[#1d1611] border border-[#e6b98d]/10 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#fbf7f0]">Yalidine Express</span>
                  <span className="text-[#c8864e] font-mono font-bold">94.2% succès</span>
                </div>
                <div className="w-full bg-[#241a12] rounded-full h-1.5 overflow-hidden">
                  <div className="bg-[#804d2a] h-full rounded-full" style={{ width: '94.2%' }} />
                </div>
                <div className="text-[10px] text-[#a69580] flex justify-between">
                  <span>Recommandé: Alger, Oran, Blida</span>
                  <span>Stop-Desk rapide</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#1d1611] border border-[#e6b98d]/10 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#fbf7f0]">ZR Express</span>
                  <span className="text-emerald-400 font-mono font-bold">89.8% succès</span>
                </div>
                <div className="w-full bg-[#241a12] rounded-full h-1.5 overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: '89.8%' }} />
                </div>
                <div className="text-[10px] text-[#a69580] flex justify-between">
                  <span>Recommandé: Sud &amp; Hauts Plateaux</span>
                  <span>Livraison Domicile</span>
                </div>
              </div>
            </div>
          </div>

          <Link
            to="/dashboard/couriers"
            className="w-full py-3 rounded-full bg-[#18120c] hover:bg-[#221810] text-[#fbf7f0] font-semibold text-xs transition text-center flex items-center justify-center gap-2 border border-[#e6b98d]/14 shadow-sm"
          >
            <span>Gérer les Comptes Transporteurs</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#a69580]" />
          </Link>
        </div>

      </div>

    </div>
  );
}
