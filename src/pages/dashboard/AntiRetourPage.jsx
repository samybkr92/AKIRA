import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  Plus, 
  Phone, 
  MapPin, 
  Zap, 
  Lock,
  RotateCcw
} from 'lucide-react';

export default function AntiRetourPage() {
  const { orders } = useAkira();
  const [blacklist, setBlacklist] = useState([
    { phone: "0779998811", reason: "Refus répétitif après 4 présentations à domicile", addedAt: "2026-10-14" },
    { phone: "0551002233", reason: "Numéro injoignable systématique / faux nom", addedAt: "2026-10-22" },
  ]);

  const [newBlacklistPhone, setNewBlacklistPhone] = useState('');
  const [newBlacklistReason, setNewBlacklistReason] = useState('');

  const handleAddBlacklist = (e) => {
    e.preventDefault();
    if (!newBlacklistPhone) return;
    setBlacklist(prev => [
      { phone: newBlacklistPhone, reason: newBlacklistReason || 'Signalement marchand', addedAt: new Date().toISOString().slice(0, 10) },
      ...prev
    ]);
    setNewBlacklistPhone('');
    setNewBlacklistReason('');
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-akira-blue/20 text-akira-cyan text-[10px] font-mono uppercase font-bold border border-akira-blue/30">
            Algorithme Propriétaire
          </span>
          <span className="text-xs font-mono text-akira-text-muted">/dashboard/antiretour</span>
        </div>
        <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight mt-1">
          Moteur d'Intelligence Anti-Retour V4
        </h1>
        <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
          Validation prédictive du risque de non-livraison, détection des faux numéros et liste de blocage mutualisée.
        </p>
      </div>

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-2">
          <span className="text-xs font-mono text-akira-text-muted uppercase">Économies Réalisées ce Mois</span>
          <div className="text-3xl font-black font-display text-emerald-400">48 500 DZD</div>
          <p className="text-xs text-akira-text-secondary leading-relaxed">
            38 expéditions à haut risque interceptées avant émission du bordereau de livraison.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-2">
          <span className="text-xs font-mono text-akira-text-muted uppercase">Score Moyen des Commandes</span>
          <div className="text-3xl font-black font-display text-akira-cyan">87.6 / 100</div>
          <p className="text-xs text-akira-text-secondary leading-relaxed">
            Niveau de fiabilité élevé sur vos bassins de clientèle principaux (Alger, Blida, Oran).
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-2">
          <span className="text-xs font-mono text-akira-text-muted uppercase">Protection Active</span>
          <div className="text-3xl font-black font-display text-purple-400">100% Automatique</div>
          <p className="text-xs text-akira-text-secondary leading-relaxed">
            Confirmation WhatsApp déclenchée sur tous les scores inférieurs à 70 points.
          </p>
        </div>
      </div>

      {/* Blacklist Management & Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Rules explanation */}
        <div className="lg:col-span-7 bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-bold font-display text-white uppercase">
            Règles d'Évaluation Algorithmique
          </h3>

          <div className="space-y-3 text-xs font-mono">
            <div className="p-4 rounded-2xl bg-[#090b11] border border-white/5 space-y-1">
              <strong className="text-white block font-bold">1. Analyse de l'Opérateur Téléphonique</strong>
              <p className="text-akira-text-secondary font-sans leading-relaxed">
                Vérification de la validité du préfixe mobile algérien (Mobilis 06, Djezzy 07, Ooredoo 05) et de la longueur exacte (10 chiffres). Pénalité de -35 points en cas d'incohérence.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#090b11] border border-white/5 space-y-1">
              <strong className="text-white block font-bold">2. Cohérence Wilaya & Commune</strong>
              <p className="text-akira-text-secondary font-sans leading-relaxed">
                Contrôle de la compatibilité géographique de l'adresse par rapport aux 58 wilayas officielles. Bonus de +6 points pour le mode Stop-Desk.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#090b11] border border-white/5 space-y-1">
              <strong className="text-white block font-bold">3. Historique Mutualisé de Non-Réception</strong>
              <p className="text-akira-text-secondary font-sans leading-relaxed">
                Interrogation instantanée de la base de réputation anonymisée des récidivistes du refus de colis sur le réseau AKIRA.
              </p>
            </div>
          </div>
        </div>

        {/* Blacklist */}
        <div className="lg:col-span-5 bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
          <h3 className="text-lg font-bold font-display text-white uppercase flex items-center justify-between">
            <span>Liste Noire Personnalisée</span>
            <Lock className="w-4 h-4 text-rose-400" />
          </h3>

          <form onSubmit={handleAddBlacklist} className="space-y-3 text-xs font-mono">
            <input
              type="text"
              required
              value={newBlacklistPhone}
              onChange={(e) => setNewBlacklistPhone(e.target.value)}
              placeholder="Numéro (ex: 0550123489)"
              className="w-full px-3 py-2 rounded-xl bg-[#090b11] border border-white/10 text-white"
            />
            <input
              type="text"
              value={newBlacklistReason}
              onChange={(e) => setNewBlacklistReason(e.target.value)}
              placeholder="Motif (ex: Refus systématique)"
              className="w-full px-3 py-2 rounded-xl bg-[#090b11] border border-white/10 text-white"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-bold transition"
            >
              + Bloquer ce Numéro
            </button>
          </form>

          <div className="space-y-2 max-h-56 overflow-y-auto text-xs font-mono">
            {blacklist.map((b, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#090b11] border border-white/5 flex justify-between items-start">
                <div>
                  <span className="font-bold text-white block">{b.phone}</span>
                  <span className="text-[10px] text-akira-text-muted">{b.reason}</span>
                </div>
                <span className="text-[10px] text-akira-text-muted">{b.addedAt}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

