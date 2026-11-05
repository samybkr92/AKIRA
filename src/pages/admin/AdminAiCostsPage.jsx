import React from 'react';
import { Bot, Cpu, DollarSign, Activity, Layers } from 'lucide-react';

export default function AdminAiCostsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
          Supervision des Coûts & Jetons IA
        </h1>
        <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
          Suivi des tokens consommés, allocation par modèle et coût d'infrastructure unitaire.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
        <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-2">
          <span className="text-akira-text-muted uppercase text-[10px]">Jetons (Tokens) Traités ce Mois</span>
          <div className="text-3xl font-black font-display text-purple-400">18.4 Millions</div>
          <span className="text-akira-text-secondary text-[10px]">Requêtes analytiques sécurisées</span>
        </div>

        <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-2">
          <span className="text-akira-text-muted uppercase text-[10px]">Coût d'API Serveur Estimé</span>
          <div className="text-3xl font-black font-display text-emerald-400">142 000 DZD</div>
          <span className="text-akira-text-secondary text-[10px]">~0.88 DZD par requête marchand</span>
        </div>

        <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-2">
          <span className="text-akira-text-muted uppercase text-[10px]">Temps Moyen de Réponse</span>
          <div className="text-3xl font-black font-display text-akira-cyan">420 ms</div>
          <span className="text-akira-text-secondary text-[10px]">Mode hybride pré-agrégé</span>
        </div>
      </div>
    </div>
  );
}

