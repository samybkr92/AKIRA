import React from 'react';
import { Bot, Cpu, DollarSign, Activity, Layers, Sparkles } from 'lucide-react';

export default function AdminAiCostsPage() {
  return (
    <div className="space-y-8 font-sans">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            Consommation Modèles IA
          </span>
          <span className="text-xs text-white/40">Tokens & Inférences</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Supervision des Coûts & Jetons IA
        </h1>
        <p className="text-xs sm:text-sm text-white/60 mt-1">
          Suivi des tokens traités par tenant marchand, allocation par modèle et coût d'infrastructure unitaire.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 sm:p-7 rounded-3xl bg-[#0b0e14] border border-white/[0.08] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#c47c3e]/30 transition-all duration-300">
          <span className="text-xs text-white/50 font-medium">Jetons (Tokens) Traités ce Mois</span>
          <div className="text-2xl sm:text-3xl font-black text-purple-400 font-mono tabular-nums tracking-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            18.4 Millions
          </div>
          <span className="text-xs text-white/40 block">Requêtes analytiques et scoring anti-retour</span>
        </div>

        <div className="p-6 sm:p-7 rounded-3xl bg-[#0b0e14] border border-white/[0.08] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#c47c3e]/30 transition-all duration-300">
          <span className="text-xs text-white/50 font-medium">Coût d'API Serveur Estimé</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono tabular-nums tracking-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            142 000 <span className="text-sm font-normal text-emerald-400/70">DZD</span>
          </div>
          <span className="text-xs text-emerald-400/80 font-medium block">~0.88 DZD par requête marchande</span>
        </div>

        <div className="p-6 sm:p-7 rounded-3xl bg-[#0b0e14] border border-white/[0.08] shadow-xl space-y-2 relative overflow-hidden group hover:border-[#c47c3e]/30 transition-all duration-300">
          <span className="text-xs text-white/50 font-medium">Temps Moyen de Réponse</span>
          <div className="text-2xl sm:text-3xl font-black text-[#e8a46e] font-mono tabular-nums tracking-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            420 ms
          </div>
          <span className="text-xs text-white/40 block">Mise en cache vectorielle pré-agrégée</span>
        </div>
      </div>
    </div>
  );
}
