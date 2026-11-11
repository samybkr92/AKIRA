import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Users, UserPlus, Shield, CheckCircle2, Sparkles, X } from 'lucide-react';

export default function TeamPage() {
  const { user, currentPlan, teamMembers, inviteTeamMember } = useAkira();
  const [modalOpen, setModalOpen] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', email: '', role: 'Opérateur Confirmation COD' });

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newMember.name || !newMember.email) return;
    inviteTeamMember({
      name: newMember.name,
      email: newMember.email,
      role: newMember.role,
      permissions: newMember.role.includes('Logistique') ? 'Expéditions & Stocks' : 'Commandes & WhatsApp'
    });
    setModalOpen(false);
    setNewMember({ name: '', email: '', role: 'Opérateur Confirmation COD' });
  };

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#d2ff3a]/10 text-[#d2ff3a] border border-[#d2ff3a]/15 text-xs font-semibold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              Collaborateurs &amp; Rôles
            </span>
            <span className="text-xs text-[#8e9891]">Multi-Utilisateurs</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#f5f6f5] tracking-tight mt-2"
          >
            Équipe Marchande &amp; Gestion des Accès
          </h1>
          <p className="text-xs sm:text-sm text-[#ccd0cd] mt-1">
            Définition des privilèges pour vos préparateurs de commandes, télé-opérateurs et superviseurs logistiques.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="px-4 py-2 rounded-full bg-[#101312] border border-[rgba(226,240,232,0.15)] text-xs text-[#ccd0cd]">
            <strong className="text-[#d2ff3a] font-mono">{teamMembers.length}</strong> / {currentPlan.teamMembersLimit} membres inclus
          </span>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full ak-grad hover:from-[#b9e62f] hover:to-[#d2ff3a] text-[#f5f6f5] text-xs font-semibold shadow-lg shadow-[#d2ff3a]/10 transition shrink-0 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Inviter un Membre</span>
          </button>
        </div>
      </div>

      <div className="bg-[#0d100f] border border-[rgba(226,240,232,0.14)] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(226,240,232,0.1)] text-[#8e9891] text-xs font-semibold uppercase tracking-wider bg-[#101312]/60">
                <th className="py-3.5 px-5">Nom Collaborateur</th>
                <th className="py-3.5 px-5">Email Professionnel</th>
                <th className="py-3.5 px-5">Rôle &amp; Permissions</th>
                <th className="py-3.5 px-5">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(226,240,232,0.06)]">
              {teamMembers.map(m => (
                <tr key={m.id} className="hover:bg-[#101312]/40 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-[#f5f6f5]">{m.name}</td>
                  <td className="py-3.5 px-5 text-[#ccd0cd] font-mono text-[11px]">{m.email}</td>
                  <td className="py-3.5 px-5 text-[#d2ff3a] font-medium">{m.role}</td>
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0d100f] border border-[rgba(226,240,232,0.2)] rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl relative">
            <button 
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-[#8e9891] hover:text-[#f5f6f5] cursor-pointer"
            >
              <X size={20} />
            </button>
            <div>
              <span className="text-xs text-[#d2ff3a] font-bold uppercase tracking-wider">Équipe Marchande</span>
              <h2 className="text-xl font-bold text-[#f5f6f5] mt-1">
                Inviter un Nouveau Collaborateur
              </h2>
            </div>

            <form onSubmit={handleAddMember} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#ccd0cd] mb-1 font-semibold">Nom &amp; Prénom</label>
                <input
                  type="text"
                  required
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  placeholder="Ex: Bilal Cherif"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#101312] border border-[#7fe7ff]/20 text-[#f5f6f5] outline-none focus:border-[#d2ff3a]"
                />
              </div>

              <div>
                <label className="block text-[#ccd0cd] mb-1 font-semibold">Email Professionnel</label>
                <input
                  type="email"
                  required
                  value={newMember.email}
                  onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                  placeholder="bilal@dzairtech.dz"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#101312] border border-[#7fe7ff]/20 text-[#f5f6f5] outline-none focus:border-[#d2ff3a]"
                />
              </div>

              <div>
                <label className="block text-[#ccd0cd] mb-1 font-semibold">Rôle &amp; Niveau d'Accès</label>
                <select
                  value={newMember.role}
                  onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#101312] border border-[#7fe7ff]/20 text-[#f5f6f5] outline-none focus:border-[#d2ff3a] cursor-pointer"
                >
                  <option value="Opérateur Confirmation COD">Opérateur Confirmation COD (Appels &amp; WhatsApp)</option>
                  <option value="Préparateur de Colis">Préparateur de Colis (Bordereaux &amp; Stock)</option>
                  <option value="Superviseur Logistique">Superviseur Logistique (Yalidine &amp; ZR Express)</option>
                  <option value="Responsable Financier">Responsable Financier (Rapports &amp; Encaissements)</option>
                </select>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-1/2 py-2.5 rounded-full bg-[#101312] hover:bg-[#161a18] text-[#ccd0cd] text-xs font-semibold transition cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-full ak-grad hover:from-[#b9e62f] hover:to-[#d2ff3a] text-[#f5f6f5] text-xs font-semibold shadow-lg shadow-[#d2ff3a]/10 transition cursor-pointer"
                >
                  Envoyer Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
