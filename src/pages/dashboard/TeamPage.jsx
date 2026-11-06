import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Users, UserPlus, Shield, CheckCircle2, Sparkles } from 'lucide-react';

export default function TeamPage() {
  const { user, currentPlan } = useAkira();
  const [members, setMembers] = useState([
    { id: "tm-1", name: user.name, email: user.email, role: "Propriétaire (Owner)", status: "Actif" },
    { id: "tm-2", name: "Yacine Rahmani", email: "yacine@dzairtech.dz", role: "Gestionnaire Logistique", status: "Actif" }
  ]);

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              Collaborateurs & Rôles
            </span>
            <span className="text-xs text-white/40">Multi-Utilisateurs</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Équipe Marchande & Gestion des Accès
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            Définition des privilèges pour vos préparateurs de commandes, télé-opérateurs et superviseurs logistiques.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs text-white/70">
            <strong className="text-[#e8a46e] font-mono">{members.length}</strong> / {currentPlan.teamMembersLimit} membres inclus
          </span>
          <button
            onClick={() => alert("Formulaire d'invitation d'un nouveau collaborateur.")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white text-xs font-semibold shadow-lg shadow-[#c47c3e]/20 transition shrink-0"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Inviter un Membre</span>
          </button>
        </div>
      </div>

      <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] text-white/50 text-xs font-semibold uppercase tracking-wider bg-white/[0.01]">
                <th className="py-3.5 px-5">Nom Collaborateur</th>
                <th className="py-3.5 px-5">Email Professionnel</th>
                <th className="py-3.5 px-5">Rôle & Permissions</th>
                <th className="py-3.5 px-5">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {members.map(m => (
                <tr key={m.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-white">{m.name}</td>
                  <td className="py-3.5 px-5 text-white/70 font-mono text-[11px]">{m.email}</td>
                  <td className="py-3.5 px-5 text-[#e8a46e] font-medium">{m.role}</td>
                  <td className="py-3.5 px-5">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
