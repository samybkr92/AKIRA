import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Users, UserPlus, Shield, CheckCircle2, Sparkles, X } from 'lucide-react';

export default function TeamPage() {
  const { user, currentPlan } = useAkira();
  const [members, setMembers] = useState([
    { id: "tm-1", name: user.name, email: user.email, role: "Propriétaire (Owner)", status: "Actif" },
    { id: "tm-2", name: "Yacine Rahmani", email: "yacine@dzairtech.dz", role: "Gestionnaire Logistique", status: "Actif" }
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', email: '', role: 'Opérateur Confirmation COD' });

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newMember.name || !newMember.email) return;
    setMembers(prev => [
      ...prev,
      {
        id: `tm-${Date.now()}`,
        name: newMember.name,
        email: newMember.email,
        role: newMember.role,
        status: "Actif"
      }
    ]);
    setModalOpen(false);
    setNewMember({ name: '', email: '', role: 'Opérateur Confirmation COD' });
  };

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              Collaborateurs &amp; Rôles
            </span>
            <span className="text-xs text-[#a69580]">Multi-Utilisateurs</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Équipe Marchande &amp; Gestion des Accès
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Définition des privilèges pour vos préparateurs de commandes, télé-opérateurs et superviseurs logistiques.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="px-4 py-2 rounded-full bg-[#18130e] border border-[rgba(230,185,141,0.15)] text-xs text-[#ded2be]">
            <strong className="text-[#c8864e] font-mono">{members.length}</strong> / {currentPlan.teamMembersLimit} membres inclus
          </span>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] text-xs font-semibold shadow-lg shadow-[#804d2a]/25 transition shrink-0 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Inviter un Membre</span>
          </button>
        </div>
      </div>

      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(230,185,141,0.1)] text-[#a69580] text-xs font-semibold uppercase tracking-wider bg-[#18130e]/60">
                <th className="py-3.5 px-5">Nom Collaborateur</th>
                <th className="py-3.5 px-5">Email Professionnel</th>
                <th className="py-3.5 px-5">Rôle &amp; Permissions</th>
                <th className="py-3.5 px-5">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(230,185,141,0.06)]">
              {members.map(m => (
                <tr key={m.id} className="hover:bg-[#18130e]/40 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-[#fbf7f0]">{m.name}</td>
                  <td className="py-3.5 px-5 text-[#ded2be] font-mono text-[11px]">{m.email}</td>
                  <td className="py-3.5 px-5 text-[#c8864e] font-medium">{m.role}</td>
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
          <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.2)] rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl relative">
            <button 
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-[#a69580] hover:text-[#fbf7f0] cursor-pointer"
            >
              <X size={20} />
            </button>
            <div>
              <span className="text-xs text-[#c8864e] font-bold uppercase tracking-wider">Équipe Marchande</span>
              <h2 className="text-xl font-bold text-[#fbf7f0] mt-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                Inviter un Nouveau Collaborateur
              </h2>
            </div>

            <form onSubmit={handleAddMember} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#ded2be] mb-1 font-semibold">Nom &amp; Prénom</label>
                <input
                  type="text"
                  required
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  placeholder="Ex: Bilal Cherif"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a]"
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1 font-semibold">Email Professionnel</label>
                <input
                  type="email"
                  required
                  value={newMember.email}
                  onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                  placeholder="bilal@dzairtech.dz"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a]"
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1 font-semibold">Rôle &amp; Niveau d'Accès</label>
                <select
                  value={newMember.role}
                  onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a] cursor-pointer"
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
                  className="w-1/2 py-2.5 rounded-full bg-[#18130e] hover:bg-[#221811] text-[#ded2be] text-xs font-semibold transition cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] text-xs font-semibold shadow-lg shadow-[#804d2a]/25 transition cursor-pointer"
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
