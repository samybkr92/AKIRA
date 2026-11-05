import React from 'react';
import { useAkira } from '../../context/AkiraContext';
import { DollarSign, TrendingUp, TrendingDown, CreditCard, ShieldCheck, Download } from 'lucide-react';

export default function FinancePage() {
  const { orders } = useAkira();

  const delivered = orders.filter(o => o.status === 'Delivered');
  const totalRev = delivered.reduce((s, o) => s + o.subtotal, 0);
  const totalShipping = delivered.reduce((s, o) => s + o.shippingCost, 0);
  const totalEstimatedCostOfGoods = delivered.length * 2800;
  const estimatedGrossProfit = totalRev - totalEstimatedCostOfGoods;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
            Rapports Financiers & Rentabilité COD
          </h1>
          <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
            Encaissements effectifs, marges brutes déduites des retours et rapprochements comptables.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-6 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-xs font-mono uppercase text-akira-text-muted">Chiffre d'Affaires Encaissé</span>
          <div className="text-3xl font-black font-display text-emerald-400">{totalRev.toLocaleString()} DZD</div>
          <span className="text-[10px] font-mono text-emerald-300">Sur colis livrés avec succès</span>
        </div>

        <div className="p-6 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-xs font-mono uppercase text-akira-text-muted">Coût d'Achat Marchandises</span>
          <div className="text-3xl font-black font-display text-white">{totalEstimatedCostOfGoods.toLocaleString()} DZD</div>
          <span className="text-[10px] font-mono text-akira-text-muted">Articles vendus (COGS)</span>
        </div>

        <div className="p-6 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-xs font-mono uppercase text-akira-text-muted">Frais Transporteurs Perçus</span>
          <div className="text-3xl font-black font-display text-akira-cyan">{totalShipping.toLocaleString()} DZD</div>
          <span className="text-[10px] font-mono text-akira-text-muted">Yalidine + ZR Express</span>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c1828] to-akira-card border border-akira-blue/40 space-y-1">
          <span className="text-xs font-mono uppercase text-akira-cyan font-bold">Marge Brute Estimée</span>
          <div className="text-3xl font-black font-display text-emerald-400">+{estimatedGrossProfit.toLocaleString()} DZD</div>
          <span className="text-[10px] font-mono text-emerald-300">Bénéfice opérationnel net</span>
        </div>
      </div>
    </div>
  );
}

