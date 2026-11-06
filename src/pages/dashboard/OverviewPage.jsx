import React from 'react';
import { Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { 
  ShoppingCart, 
  ShieldCheck, 
  MapPin, 
  RotateCcw, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Truck,
  Boxes,
  Sparkles,
  ExternalLink,
  Bot
} from 'lucide-react';
import KineticPosterVisual from '../../components/common/KineticPosterVisual';

export default function OverviewPage() {
  const { user, orders, products, abandonedCheckouts, recoveryCampaigns } = useAkira();

  const totalDelivered = orders.filter(o => o.status === 'Delivered').length;
  const totalReturned = orders.filter(o => o.status === 'Returned').length;
  const netRevenueDZD = orders
    .filter(o => o.status === 'Delivered')
    .reduce((sum, o) => sum + o.subtotal, 0);

  const estimatedSavedByAntiRetour = 48500;
  const campaign = recoveryCampaigns[0];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Top Protocol Status Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-black border border-white/10 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#c47c3e] animate-pulse" />
          <span className="text-white font-bold tracking-widest uppercase">SYSTÈME OPÉRATIONNEL</span>
          <span className="text-white/30">/</span>
          <span className="text-white/60">58 WILAYAS CONNECTÉES // YALIDINE + ZR EXPRESS</span>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-white/50">
          <span>MARCHAND: <strong className="text-white">{user.businessName}</strong></span>
          <span>EST. 2026</span>
        </div>
      </div>

      {/* Main Operational Banner */}
      <div className="bg-[#08080C] border border-white/15 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono text-[#c47c3e] uppercase font-bold tracking-widest">
            <span>[COMMERCE OS // V4.0]</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight leading-none">
            SALAM, {user.name}
          </h1>
          <p className="text-xs sm:text-sm text-[#A1A1A6] max-w-2xl font-mono leading-relaxed">
            Vos flux Cash On Delivery sont sous contrôle. L'intelligence anti-retour a filtré 14 commandes à risque cette semaine et le moteur de récupération a relancé 18 paniers abandonnés.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0 font-mono text-xs">
          <Link
            to={`/store/${user.storeSlug}`}
            target="_blank"
            className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/20 transition flex items-center gap-2"
          >
            <span>Boutique Publique</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#c47c3e]" />
          </Link>
          <Link
            to="/dashboard/ai"
            className="px-4 py-2.5 bg-[#c47c3e] hover:bg-[#d89052] text-white font-bold transition flex items-center gap-2"
          >
            <Bot className="w-4 h-4" />
            <span>Assistant IA</span>
          </Link>
        </div>
      </div>

      {/* Primary KPI Grid (4 Industrial Data Blocks) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Chiffre d'Affaires Livré */}
        <div className="bg-[#08080C] border border-white/15 p-5 space-y-3">
          <div className="flex justify-between items-center text-[10px] font-mono text-white/50 uppercase tracking-wider">
            <span>CHIFFRE D'AFFAIRES LIVRÉ</span>
            <ShoppingCart className="w-3.5 h-3.5 text-[#c47c3e]" />
          </div>
          <div className="text-3xl font-black text-white font-mono tabular-nums">
            {netRevenueDZD.toLocaleString()} <span className="text-xs font-normal text-white/40">DZD</span>
          </div>
          <div className="text-[10px] font-mono text-emerald-400">
            +18.4% vs mois précédent (Cash encaissé)
          </div>
        </div>

        {/* KPI 2: Taux de Livraison COD */}
        <div className="bg-[#08080C] border border-white/15 p-5 space-y-3">
          <div className="flex justify-between items-center text-[10px] font-mono text-white/50 uppercase tracking-wider">
            <span>TAUX DE LIVRAISON COD</span>
            <Truck className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-white font-mono tabular-nums">
            87.6%
          </div>
          <div className="text-[10px] font-mono text-white/60">
            {totalDelivered} livrées / {totalReturned} retours
          </div>
        </div>

        {/* KPI 3: Économies Anti-Retour */}
        <div className="bg-[#08080C] border border-white/15 p-5 space-y-3">
          <div className="flex justify-between items-center text-[10px] font-mono text-[#c47c3e] uppercase tracking-wider">
            <span>ÉCONOMISÉ VIA ANTI-RETOUR</span>
            <ShieldCheck className="w-3.5 h-3.5 text-[#c47c3e]" />
          </div>
          <div className="text-3xl font-black text-[#c47c3e] font-mono tabular-nums">
            {estimatedSavedByAntiRetour.toLocaleString()} <span className="text-xs font-normal text-[#c47c3e]/70">DZD</span>
          </div>
          <div className="text-[10px] font-mono text-white/60">
            Frais d'aller-retour transporteur évités
          </div>
        </div>

        {/* KPI 4: Revenu Récupéré Paniers */}
        <div className="bg-[#08080C] border border-white/15 p-5 space-y-3">
          <div className="flex justify-between items-center text-[10px] font-mono text-white/50 uppercase tracking-wider">
            <span>RÉCUPÉRATION PANIERS</span>
            <RotateCcw className="w-3.5 h-3.5 text-white/60" />
          </div>
          <div className="text-3xl font-black text-white font-mono tabular-nums">
            {campaign?.stats?.recoveredRevenueDZD ? campaign.stats.recoveredRevenueDZD.toLocaleString() : '489,600'} <span className="text-xs font-normal text-white/40">DZD</span>
          </div>
          <div className="text-[10px] font-mono text-emerald-400">
            {campaign?.stats?.recoveredOrders || 43} commandes réactivées sur WhatsApp
          </div>
        </div>

      </div>

      {/* Main Content Layout: Orders Table + Tactical Visual & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Commandes Récentes Table */}
        <div className="lg:col-span-8 bg-[#08080C] border border-white/15 p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <div>
              <div className="text-[10px] font-mono text-[#c47c3e] uppercase tracking-widest font-bold">
                [FLUX COMMANDES EN TEMPS RÉEL]
              </div>
              <h2 className="text-xl font-bold uppercase text-white tracking-tight">
                DERNIÈRES EXPÉDITIONS COD
              </h2>
            </div>
            <Link to="/dashboard/orders" className="text-xs font-mono text-white/60 hover:text-white flex items-center gap-1">
              <span>Voir tout ({orders.length})</span>
              <span>→</span>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-white/10 text-white/40 text-[10px] uppercase">
                  <th className="py-2.5 px-3">RÉF</th>
                  <th className="py-2.5 px-3">CLIENT</th>
                  <th className="py-2.5 px-3">DESTINATION</th>
                  <th className="py-2.5 px-3">MONTANT</th>
                  <th className="py-2.5 px-3">RISQUE</th>
                  <th className="py-2.5 px-3 text-right">STATUT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orders.slice(0, 6).map((order) => (
                  <tr key={order.id} className="hover:bg-white/[0.02] transition">
                    <td className="py-3 px-3 font-bold text-white">
                      {order.reference}
                    </td>
                    <td className="py-3 px-3">
                      <div className="text-white font-sans font-medium">{order.customerName}</div>
                      <div className="text-[10px] text-white/50">{order.customerPhone}</div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="text-white font-medium">{order.wilayaName} ({order.wilayaCode})</div>
                      <div className="text-[10px] text-white/50">{order.commune} • {order.deliveryType}</div>
                    </td>
                    <td className="py-3 px-3 tabular-nums font-bold text-white">
                      {order.total.toLocaleString()} DZD
                    </td>
                    <td className="py-3 px-3">
                      <span className={`inline-block px-1.5 py-0.5 text-[9px] uppercase font-bold ${
                        order.riskScore >= 80 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : order.riskScore >= 60 
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      }`}>
                        {order.riskScore}/100
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <span className={`inline-block px-2 py-0.5 text-[9px] uppercase font-bold ${
                        order.status === 'Delivered' ? 'bg-emerald-500/20 text-emerald-400' :
                        order.status === 'In Transit' ? 'bg-[#c47c3e]/20 text-[#c47c3e]' :
                        order.status === 'Returned' ? 'bg-rose-500/20 text-rose-400' :
                        'bg-white/10 text-white'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Mini Poster & Quick Action Cards */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Mini Kinetic Poster Widget */}
          <KineticPosterVisual variant="compact" />

          {/* Quick Shortcuts */}
          <div className="bg-[#08080C] border border-white/15 p-5 space-y-3 font-mono text-xs">
            <div className="text-[10px] uppercase text-white/40 tracking-wider">
              ACTIONS RAPIDES MARCHAND
            </div>
            
            <Link
              to="/dashboard/orders"
              className="w-full p-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-between transition"
            >
              <span>+ Créer Commande Manuelle</span>
              <span>→</span>
            </Link>

            <Link
              to="/dashboard/marketing/recovery"
              className="w-full p-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-between transition"
            >
              <span>Relancer Paniers Abandonnés</span>
              <span className="text-[#c47c3e] font-bold">18 en attente</span>
            </Link>

            <Link
              to="/dashboard/analytics/locations"
              className="w-full p-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-between transition"
            >
              <span>Analyser les 58 Wilayas</span>
              <span>→</span>
            </Link>

            <Link
              to="/dashboard/inventory"
              className="w-full p-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-between transition"
            >
              <span>Inspecter Retours Quarantaine</span>
              <span className="text-amber-400 font-bold">2 colis</span>
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
