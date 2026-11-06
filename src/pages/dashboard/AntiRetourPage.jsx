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
  Sparkles,
  RotateCcw,
  Trash2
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

  const handleRemoveBlacklist = (phoneToRemove) => {
    setBlacklist(prev => prev.filter(b => b.phone !== phoneToRemove));
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Moteur Prédictif IA
            </span>
            <span className="text-xs text-[#a69580]">58 Wilayas Connectées</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Intelligence Anti-Retour & Détection de Risque
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Validation algorithmique du risque de non-livraison, analyse de conformité des numéros et blacklist mutualisée.
          </p>
        </div>
      </div>

      {/* 3 Modern Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 sm:p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-3 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-emerald-500/10 blur-2xl group-hover:bg-emerald-500/20 transition-all" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#ded2be]">Économies Réalisées ce Mois</span>
            <span className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-emerald-400 tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            48 500 <span className="text-lg font-bold text-emerald-400/70">DZD</span>
          </div>
          <p className="text-xs text-[#ded2be]/80 leading-relaxed">
            38 expéditions à haut risque interceptées avant émission du bordereau de transport.
          </p>
        </div>

        <div className="p-6 sm:p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-3 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#804d2a]/15 blur-2xl group-hover:bg-[#804d2a]/25 transition-all" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#ded2be]">Score Moyen des Commandes</span>
            <span className="p-2 rounded-xl bg-[#804d2a]/20 text-[#c8864e]">
              <Zap className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#c8864e] tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            87.6 <span className="text-lg font-bold text-[#a69580]">/ 100</span>
          </div>
          <p className="text-xs text-[#ded2be]/80 leading-relaxed">
            Niveau de fiabilité optimal sur vos bassins de clientèle majeurs (Alger, Oran, Constantine).
          </p>
        </div>

        <div className="p-6 sm:p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-3 relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300">
          <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#b06f3b]/15 blur-2xl group-hover:bg-[#b06f3b]/25 transition-all" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#ded2be]">Mode de Protection</span>
            <span className="p-2 rounded-xl bg-[#804d2a]/20 text-[#e6b98d]">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#e6b98d] tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            100% <span className="text-lg font-bold text-[#e6b98d]/80">Automatique</span>
          </div>
          <p className="text-xs text-[#ded2be]/80 leading-relaxed">
            Vérification WhatsApp interactive déclenchée sur tous les scores inférieurs à 70 points.
          </p>
        </div>
      </div>

      {/* Rules Evaluation & Custom Blacklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Rules explanation */}
        <div className="lg:col-span-7 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.1)] pb-4">
            <h3 
              className="text-lg font-bold text-[#fbf7f0] tracking-tight"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Règles d'Évaluation Algorithmique
            </h3>
            <span className="text-xs text-[#c8864e] font-mono font-bold">V4.0 CALIBRÉ</span>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] hover:border-[#804d2a]/30 transition-colors space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#c8864e]" />
                <strong className="text-sm font-semibold text-[#fbf7f0]">1. Analyse de l'Opérateur Téléphonique</strong>
              </div>
              <p className="text-xs text-[#ded2be] leading-relaxed pl-4">
                Vérification instantanée du préfixe mobile national (Mobilis 06, Djezzy 07, Ooredoo 05) et de la longueur normalisée à 10 chiffres. Pénalité de -35 points en cas de discordance ou numéro jetable.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] hover:border-[#804d2a]/30 transition-colors space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <strong className="text-sm font-semibold text-[#fbf7f0]">2. Cohérence Géographique Wilaya & Commune</strong>
              </div>
              <p className="text-xs text-[#ded2be] leading-relaxed pl-4">
                Croisement spatial entre le libellé de l'adresse et le référentiel officiel des 58 wilayas et 1541 communes. Bonus de +6 points pour les livraisons en agence Stop-Desk.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] hover:border-[#804d2a]/30 transition-colors space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#e6b98d]" />
                <strong className="text-sm font-semibold text-[#fbf7f0]">3. Base Mutualisée des Refus de Colis</strong>
              </div>
              <p className="text-xs text-[#ded2be] leading-relaxed pl-4">
                Interrogation en temps réel du registre partagé et anonymisé des clients récidivistes du refus de colis sur le réseau de marchands AKIRA Algérie.
              </p>
            </div>
          </div>
        </div>

        {/* Blacklist Management */}
        <div className="lg:col-span-5 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.1)] pb-4">
            <h3 
              className="text-lg font-bold text-[#fbf7f0] tracking-tight flex items-center gap-2"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              <span>Liste Noire Personnalisée</span>
            </h3>
            <span className="p-1.5 rounded-lg bg-rose-500/15 text-rose-400">
              <Lock className="w-4 h-4" />
            </span>
          </div>

          <form onSubmit={handleAddBlacklist} className="space-y-3">
            <div>
              <label className="text-xs font-medium text-[#ded2be] block mb-1">Numéro de téléphone</label>
              <input
                type="text"
                required
                value={newBlacklistPhone}
                onChange={(e) => setNewBlacklistPhone(e.target.value)}
                placeholder="Ex: 0550123489"
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] placeholder-[#a69580]/50 text-xs focus:outline-none focus:border-[#804d2a] transition"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#ded2be] block mb-1">Motif du blocage</label>
              <input
                type="text"
                value={newBlacklistReason}
                onChange={(e) => setNewBlacklistReason(e.target.value)}
                placeholder="Ex: Refus systématique après confirmation"
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] placeholder-[#a69580]/50 text-xs focus:outline-none focus:border-[#804d2a] transition"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-[#fbf7f0] text-xs font-semibold shadow-lg shadow-rose-600/25 transition-all duration-200 cursor-pointer"
            >
              + Bloquer ce Numéro
            </button>
          </form>

          <div className="space-y-2 max-h-56 overflow-y-auto scrollbar-thin pt-2">
            {blacklist.map((b, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] flex justify-between items-start hover:border-[#804d2a]/30 transition-colors">
                <div>
                  <span className="text-xs font-bold text-[#fbf7f0] font-mono">{b.phone}</span>
                  <span className="text-[11px] text-[#ded2be]/80 block mt-0.5">{b.reason}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#a69580] font-mono">{b.addedAt}</span>
                  <button 
                    onClick={() => handleRemoveBlacklist(b.phone)}
                    className="text-rose-400/70 hover:text-rose-400 p-1 cursor-pointer"
                    title="Supprimer de la liste noire"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
