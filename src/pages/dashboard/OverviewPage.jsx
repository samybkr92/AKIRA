import React from 'react';
import { Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { 
  TrendingUp, 
  TrendingDown, 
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
  ExternalLink
} from 'lucide-react';
import KineticPosterVisual from '../../components/common/KineticPosterVisual';

export default function OverviewPage() {
  const { user, orders, products, abandonedCheckouts, recoveryCampaigns } = useAkira();

  const totalDelivered = orders.filter(o => o.status === 'Delivered').length;
  const totalReturned = orders.filter(o => o.status === 'Returned').length;
  const netRevenueDZD = orders
    .filter(o => o.status === 'Delivered')
    .reduce((sum, o) => sum + o.subtotal, 0);

  const estimatedSavedByAntiRetour = 48500; // DZD saved by preventing high-risk returns
  const campaign = recoveryCampaigns[0];

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0d1326] via-akira-card to-[#090b11] border border-akira-blue/30 shadow-2xl relative overflow-hidden">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-akira-blue/20 text-akira-cyan text-xs font-mono font-bold border border-akira-blue/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>CENTRE DE COMMANDE OPÉRATIONNEL ALGERIE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black font-display text-white uppercase tracking-tight">
            Salam, {user.name}
          </h1>
          <p className="text-xs sm:text-sm text-akira-text-secondary max-w-xl">
            Votre boutique <strong className="text-white">{user.businessName}</strong> est active. Vos expéditions sont synchronisées avec Yalidine et ZR Express sur les 58 wilayas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={`/store/${user.storeSlug}`}
            target="_blank"
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold transition flex items-center gap-1.5"
          >
            <span>Boutique Publique</span>
            <ExternalLink className="w-3.5 h-3.5 text-akira-cyan" />
          </Link>
          <Link
            to="/dashboard/ai"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-akira-blue to-purple-600 hover:opacity-95 text-white font-display text-xs font-bold tracking-wide transition shadow-lg shadow-akira-blue/30 flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Demander à l'Assistant IA</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[11px] font-mono uppercase text-akira-text-muted">Chiffre d'Affaires Livré</span>
          <div className="text-3xl font-black font-display text-emerald-400">
            {netRevenueDZD.toLocaleString()} <span className="text-xs font-mono">DZD</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-300">Net encaissé en caisse COD</span>
        </div>

        <div className="p-5 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[11px] font-mono uppercase text-akira-text-muted">Économies Anti-Retour</span>
          <div className="text-3xl font-black font-display text-akira-cyan">
            +{estimatedSavedByAntiRetour.toLocaleString()} <span className="text-xs font-mono">DZD</span>
          </div>
          <span className="text-[10px] font-mono text-akira-cyan">Frais de port retour évités</span>
        </div>

        <div className="p-5 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[11px] font-mono uppercase text-akira-text-muted">Taux de Livraison</span>
          <div className="text-3xl font-black font-display text-white">88.4%</div>
          <span className="text-[10px] font-mono text-emerald-400">+4.2% vs moyenne nationale</span>
        </div>

        <div className="p-5 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[11px] font-mono uppercase text-akira-text-muted">Paniers Récupérés (WhatsApp)</span>
          <div className="text-3xl font-black font-display text-purple-400">
            {campaign.stats.recoveredRevenueDZD.toLocaleString()} <span className="text-xs font-mono">DZD</span>
          </div>
          <span className="text-[10px] font-mono text-purple-300">43 commandes sauvées</span>
        </div>
      </div>

      {/* Two Column Layout: Recent Orders + Wilaya Intelligence Mini-Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Recent Live Orders Table */}
        <div className="lg:col-span-8 bg-akira-card border border-white/10 rounded-3xl p-6 space-y-5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h2 className="text-lg font-bold font-display text-white uppercase">
                Dernières Commandes COD Reçues
              </h2>
              <p className="text-xs text-akira-text-secondary font-mono mt-0.5">
                Scoring anti-retour et synchronisation transporteurs en temps réel
              </p>
            </div>
            <Link
              to="/dashboard/orders"
              className="text-xs font-mono text-akira-cyan hover:underline flex items-center gap-1"
            >
              <span>Voir Toutes ({orders.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[10px] bg-[#090b11]">
                  <th className="py-3 px-3">Réf</th>
                  <th className="py-3 px-3">Acheteur</th>
                  <th className="py-3 px-3">Wilaya</th>
                  <th className="py-3 px-3">Montant</th>
                  <th className="py-3 px-3">Transporteur</th>
                  <th className="py-3 px-3">Score Anti-Retour</th>
                  <th className="py-3 px-3">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orders.slice(0, 6).map((ord) => (
                  <tr key={ord.id} className="hover:bg-white/[0.02] transition">
                    <td className="py-3 px-3 font-bold text-white">{ord.id}</td>
                    <td className="py-3 px-3 font-sans font-medium text-white">{ord.customerName}</td>
                    <td className="py-3 px-3 text-akira-text-secondary">
                      {ord.wilayaName} ({ord.wilayaCode})
                    </td>
                    <td className="py-3 px-3 font-bold text-emerald-400">
                      {ord.total.toLocaleString()} DZD
                    </td>
                    <td className="py-3 px-3 text-akira-cyan">{ord.courier}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        ord.antiRetourScore > 80 
                          ? 'bg-emerald-500/20 text-emerald-400' 
                          : ord.antiRetourScore > 50 
                          ? 'bg-amber-500/20 text-amber-300' 
                          : 'bg-rose-500/20 text-rose-400'
                      }`}>
                        {ord.antiRetourScore}/100
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        ord.status === 'Delivered'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : ord.status === 'Returned'
                          ? 'bg-rose-500/15 text-rose-400'
                          : ord.status === 'Shipped'
                          ? 'bg-akira-blue/15 text-akira-cyan'
                          : 'bg-amber-500/15 text-amber-300'
                      }`}>
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Quick Actions & Intelligence Shortcuts */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick Actions Card */}
          <div className="bg-akira-card border border-white/10 rounded-3xl p-6 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold font-display text-white uppercase tracking-wider">
              Actions Opérationnelles Rapides
            </h3>
            
            <div className="space-y-2 text-xs font-mono">
              <Link
                to="/dashboard/analytics/locations"
                className="p-3 rounded-2xl bg-[#090b11] hover:bg-white/5 border border-white/5 hover:border-akira-blue/40 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-akira-blue group-hover:scale-110 transition" />
                  <div>
                    <strong className="text-white block font-sans">Carte 58 Wilayas</strong>
                    <span className="text-[10px] text-akira-text-muted">Analyse géographique COD</span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-akira-text-muted group-hover:text-akira-cyan transition" />
              </Link>

              <Link
                to="/dashboard/inventory"
                className="p-3 rounded-2xl bg-[#090b11] hover:bg-white/5 border border-white/5 hover:border-akira-blue/40 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3">
                  <Boxes className="w-4 h-4 text-akira-cyan group-hover:scale-110 transition" />
                  <div>
                    <strong className="text-white block font-sans">Quarantaine Retours</strong>
                    <span className="text-[10px] text-akira-text-muted">Inspection des colis reçus</span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-akira-text-muted group-hover:text-akira-cyan transition" />
              </Link>

              <Link
                to="/dashboard/marketing/recovery"
                className="p-3 rounded-2xl bg-[#090b11] hover:bg-white/5 border border-white/5 hover:border-akira-blue/40 flex items-center justify-between transition group"
              >
                <div className="flex items-center gap-3">
                  <RotateCcw className="w-4 h-4 text-purple-400 group-hover:scale-110 transition" />
                  <div>
                    <strong className="text-white block font-sans">Paniers Abandonnés</strong>
                    <span className="text-[10px] text-akira-text-muted">Séquences WhatsApp 30m/6h/24h</span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-akira-text-muted group-hover:text-akira-cyan transition" />
              </Link>
            </div>
          </div>

          {/* Kinetic Visual Widget */}
          <KineticPosterVisual variant="compact" />

        </div>

      </div>

    </div>
  );
}

