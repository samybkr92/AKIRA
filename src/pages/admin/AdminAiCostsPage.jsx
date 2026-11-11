import React, { useState } from 'react';
import { Bot, Cpu, DollarSign, Activity, Layers, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AdminAiCostsPage() {
  const [budgetCeiling, setBudgetCeiling] = useState(250000);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const topTenants = [
    { name: "DzAir Tech Store", tokens: "4.8M", cost: "38,400 DZD", calls: "24,510", tier: "PRO V4.0" },
    { name: "Sétif Electro Express", tokens: "3.2M", cost: "25,600 DZD", calls: "18,200", tier: "BUSINESS" },
    { name: "Oran Mode & Style", tokens: "2.9M", cost: "23,200 DZD", calls: "14,900", tier: "PRO V4.0" },
    { name: "Constantine Parfums", tokens: "1.7M", cost: "13,600 DZD", calls: "9,800", tier: "STARTER" },
    { name: "Tlemcen Cosmétiques", tokens: "1.1M", cost: "8,800 DZD", calls: "6,200", tier: "STARTER" }
  ];

  const handleSaveCeiling = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-8 font-sans">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#d2ff3a]/10 text-[#d2ff3a] border border-[#d2ff3a]/20 text-xs font-semibold flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            Consommation Modèles IA
          </span>
          <span className="text-xs text-[#8e9891]">Tokens & Inférences LLM</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-[#f5f6f5] tracking-tight mt-2"
        >
          Supervision des Coûts & Jetons IA
        </h1>
        <p className="text-xs sm:text-sm text-[#ccd0cd] mt-1">
          Suivi des tokens traités par tenant marchand, allocation par modèle et coût d'infrastructure unitaire.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 sm:p-7 rounded-3xl bg-[#0d100f] border border-[rgba(226,240,232,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#d2ff3a]/20 transition-all duration-300">
          <span className="text-xs text-[#8e9891] font-medium">Jetons (Tokens) Traités ce Mois</span>
          <div className="text-2xl sm:text-3xl font-black text-[#7fe7ff] font-mono tabular-nums tracking-tight">
            18.4 Millions
          </div>
          <span className="text-xs text-[#8e9891] block">Scoring anti-retour et relance WhatsApp</span>
        </div>

        <div className="p-6 sm:p-7 rounded-3xl bg-[#0d100f] border border-[rgba(226,240,232,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#d2ff3a]/20 transition-all duration-300">
          <span className="text-xs text-[#8e9891] font-medium">Coût d'API Serveur Estimé</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono tabular-nums tracking-tight">
            142 000 <span className="text-sm font-normal text-emerald-400/70">DZD</span>
          </div>
          <span className="text-xs text-emerald-400/80 font-medium block">~0.88 DZD par requête marchande</span>
        </div>

        <div className="p-6 sm:p-7 rounded-3xl bg-[#0d100f] border border-[rgba(226,240,232,0.14)] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#d2ff3a]/20 transition-all duration-300">
          <span className="text-xs text-[#8e9891] font-medium">Temps Moyen de Réponse</span>
          <div className="text-2xl sm:text-3xl font-black text-[#d2ff3a] font-mono tabular-nums tracking-tight">
            420 ms
          </div>
          <span className="text-xs text-[#8e9891] block">Mise en cache vectorielle locale</span>
        </div>
      </div>

      {/* Top Consuming Tenants */}
      <div className="bg-[#0d100f] border border-[rgba(226,240,232,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase font-bold tracking-wider text-[#d2ff3a]">Consommation Multi-Tenant</div>
            <h2 className="text-xl font-bold text-[#f5f6f5] mt-1">
              Top Marchands par Utilisation IA
            </h2>
          </div>
          <span className="text-xs text-[#8e9891]">Plafond Mensuel Actif: {(budgetCeiling || 0).toLocaleString()} DZD</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(226,240,232,0.1)] text-[#8e9891] uppercase tracking-wider bg-[#101312]">
                <th className="py-3.5 px-5">Boutique Marchande</th>
                <th className="py-3.5 px-5">Forfait</th>
                <th className="py-3.5 px-5">Tokens Traités</th>
                <th className="py-3.5 px-5">Appels Inférence</th>
                <th className="py-3.5 px-5">Coût Infrastructure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(226,240,232,0.06)]">
              {topTenants.map((t, idx) => (
                <tr key={idx} className="hover:bg-[rgba(226,240,232,0.03)] transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-[#f5f6f5]">{t.name}</td>
                  <td className="py-3.5 px-5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#d2ff3a]/10 text-[#d2ff3a] border border-[#d2ff3a]/15">
                      {t.tier}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-[#7fe7ff] font-mono">{t.tokens}</td>
                  <td className="py-3.5 px-5 text-[#ccd0cd] font-mono">{t.calls}</td>
                  <td className="py-3.5 px-5 font-bold text-emerald-400 font-mono">{t.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Budget Control Controls */}
      <div className="bg-[#0d100f] border border-[rgba(226,240,232,0.14)] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
        <h3 className="text-lg font-bold text-[#f5f6f5]">
          Garde-fou & Plafond Budgétaire Mensuel
        </h3>
        <p className="text-xs text-[#ccd0cd]">
          En cas de dépassement, le routage bascule automatiquement sur les modèles d'inférence légers sans impacter la livraison.
        </p>

        <div className="space-y-3 pt-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-[#8e9891]">Seuil d'alerte critique</span>
            <span className="font-bold text-[#f5f6f5] font-mono text-sm">{(budgetCeiling || 0).toLocaleString()} DZD</span>
          </div>
          <input
            type="range"
            min="100000"
            max="1000000"
            step="25000"
            value={budgetCeiling}
            onChange={(e) => setBudgetCeiling(Number(e.target.value))}
            className="w-full accent-[#d2ff3a] bg-[#101312] cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[rgba(226,240,232,0.1)]">
          <span className="text-xs text-[#8e9891]">Notification automatique transmise aux administrateurs par webhook.</span>
          <button
            onClick={handleSaveCeiling}
            className="px-5 py-2.5 rounded-xl ak-grad text-[#f5f6f5] font-bold text-xs shadow-lg hover:brightness-110 transition flex items-center gap-2"
          >
            {savedSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>Plafond Enregistré</span>
              </>
            ) : (
              <span>Sauvegarder le Seuil</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}