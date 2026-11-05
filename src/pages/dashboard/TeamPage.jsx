import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Users, UserPlus, Shield, CheckCircle2 } from 'lucide-react';

export default function TeamPage() {
  const { user, currentPlan } = useAkira();
  const [members, setMembers] = useState([
    { id: "tm-1", name: user.name, email: user.email, role: "Propriétaire (Owner)", status: "Actif" },
    { id: "tm-2", name: "Yacine Rahmani", email: "yacine@dzairtech.dz", role: "Gestionnaire Logistique", status: "Actif" }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
            Collaborateurs & Accès Équipe
          </h1>
          <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
            Gestion des rôles (Owner, Manager, Préparateur, Télé-opérateur).
          </p>
        </div>
        <span className="text-xs font-mono text-akira-cyan">
          {members.length} / {currentPlan.teamMembersLimit} membres inclus
        </span>
      </div>

      <div className="bg-akira-card border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
              <th className="py-3 px-4">Nom</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Rôle</th>
              <th className="py-3 px-4">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {members.map(m => (
              <tr key={m.id} className="hover:bg-white/[0.02]">
                <td className="py-3.5 px-4 font-sans font-medium text-white">{m.name}</td>
                <td className="py-3.5 px-4 text-akira-text-secondary">{m.email}</td>
                <td className="py-3.5 px-4 text-akira-cyan font-bold">{m.role}</td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-400 font-bold">
                    {m.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

