import React from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Settings, Shield, Bell, Key, Plug, User, Save } from 'lucide-react';

export default function SettingsPages() {
  const { user } = useAkira();

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
          Paramètres du Compte & Sécurité
        </h1>
        <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
          Configuration générale, clés d'API, webhooks et préférences de notification.
        </p>
      </div>

      <div className="bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
        <h3 className="text-base font-bold font-display text-white uppercase border-b border-white/10 pb-3">
          Informations de l'Établissement Marchand
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div>
            <label className="block text-akira-text-secondary mb-1">Raison Sociale / Marque</label>
            <input type="text" defaultValue={user.businessName} className="w-full px-3 py-2 rounded-xl bg-[#090b11] border border-white/10 text-white font-sans" />
          </div>

          <div>
            <label className="block text-akira-text-secondary mb-1">Nom du Responsable Légal</label>
            <input type="text" defaultValue={user.name} className="w-full px-3 py-2 rounded-xl bg-[#090b11] border border-white/10 text-white font-sans" />
          </div>

          <div>
            <label className="block text-akira-text-secondary mb-1">Email de Contact Professionnel</label>
            <input type="email" defaultValue={user.email} className="w-full px-3 py-2 rounded-xl bg-[#090b11] border border-white/10 text-white" />
          </div>

          <div>
            <label className="block text-akira-text-secondary mb-1">Téléphone de Contact Principal</label>
            <input type="tel" defaultValue={user.phone} className="w-full px-3 py-2 rounded-xl bg-[#090b11] border border-white/10 text-white" />
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={() => alert("Paramètres mis à jour avec succès.")}
            className="px-5 py-2.5 rounded-xl bg-akira-blue hover:bg-akira-blue-light text-white font-bold text-xs uppercase tracking-wider transition"
          >
            Sauvegarder les Modifications
          </button>
        </div>
      </div>
    </div>
  );
}

