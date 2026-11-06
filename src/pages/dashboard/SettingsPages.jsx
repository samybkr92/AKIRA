import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Settings, Shield, Bell, Key, Plug, User, Save, Sparkles, Check } from 'lucide-react';

export default function SettingsPages() {
  const { user, setUser } = useAkira();
  const [bName, setBName] = useState(user.businessName);
  const [uName, setUName] = useState(user.name);
  const [uEmail, setUEmail] = useState(user.email);
  const [uPhone, setUPhone] = useState(user.phone);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    if (setUser) {
      setUser(prev => ({
        ...prev,
        businessName: bName,
        name: uName,
        email: uEmail,
        phone: uPhone
      }));
    }
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl font-sans">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
            <Settings className="w-3.5 h-3.5" />
            Configuration &amp; Sécurité
          </span>
          <span className="text-xs text-[#a69580]">Profil Établissement</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Paramètres du Compte Marchand
        </h1>
        <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
          Coordonnées de facturation, informations légales de votre société et préférences de sécurité.
        </p>
      </div>

      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <h3 
          className="text-base font-bold text-[#fbf7f0] tracking-tight border-b border-[rgba(230,185,141,0.1)] pb-4"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Informations de l'Établissement Marchand
        </h3>

        {savedToast && (
          <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
            <Check size={16} />
            <span>Paramètres du compte mis à jour avec succès.</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">Raison Sociale / Marque Commerciale</label>
              <input 
                type="text" 
                value={bName} 
                onChange={(e) => setBName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
              />
            </div>

            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">Nom &amp; Prénom du Gérant</label>
              <input 
                type="text" 
                value={uName} 
                onChange={(e) => setUName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
              />
            </div>

            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">Email Professionnel Déclaré</label>
              <input 
                type="email" 
                value={uEmail} 
                onChange={(e) => setUEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
              />
            </div>

            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">Numéro de Téléphone Principal</label>
              <input 
                type="tel" 
                value={uPhone} 
                onChange={(e) => setUPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] font-mono outline-none focus:border-[#804d2a] transition" 
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[rgba(230,185,141,0.1)] flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] font-semibold text-xs shadow-lg shadow-[#804d2a]/25 transition cursor-pointer"
            >
              Sauvegarder les Modifications
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
