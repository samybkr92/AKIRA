import React from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Settings, Shield, Bell, Key, Plug, User, Save, Sparkles } from 'lucide-react';

export default function SettingsPages() {
  const { user } = useAkira();

  return (
    <div className="space-y-8 max-w-4xl font-sans">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
            <Settings className="w-3.5 h-3.5" />
            Configuration & Sécurité
          </span>
          <span className="text-xs text-white/40">Profil Établissement</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Paramètres du Compte Marchand
        </h1>
        <p className="text-xs sm:text-sm text-white/60 mt-1">
          Coordonnées de facturation, informations légales de votre société et préférences de sécurité.
        </p>
      </div>

      <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <h3 
          className="text-base font-bold text-white tracking-tight border-b border-white/[0.06] pb-4"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Informations de l'Établissement Marchand
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
          <div>
            <label className="block text-white/60 mb-1.5 font-medium">Raison Sociale / Marque Commerciale</label>
            <input 
              type="text" 
              defaultValue={user.businessName} 
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white outline-none focus:border-[#c47c3e] transition" 
            />
          </div>

          <div>
            <label className="block text-white/60 mb-1.5 font-medium">Nom & Prénom du Gérant</label>
            <input 
              type="text" 
              defaultValue={user.name} 
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white outline-none focus:border-[#c47c3e] transition" 
            />
          </div>

          <div>
            <label className="block text-white/60 mb-1.5 font-medium">Email Professionnel Déclaré</label>
            <input 
              type="email" 
              defaultValue={user.email} 
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white outline-none focus:border-[#c47c3e] transition" 
            />
          </div>

          <div>
            <label className="block text-white/60 mb-1.5 font-medium">Numéro de Téléphone Principal</label>
            <input 
              type="tel" 
              defaultValue={user.phone} 
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono outline-none focus:border-[#c47c3e] transition" 
            />
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.06] flex justify-end">
          <button
            onClick={() => alert("Paramètres mis à jour avec succès.")}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white font-semibold text-xs shadow-lg shadow-[#c47c3e]/20 transition"
          >
            Sauvegarder les Modifications
          </button>
        </div>
      </div>
    </div>
  );
}
