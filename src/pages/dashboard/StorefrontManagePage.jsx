import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Store, ExternalLink, Globe, Palette, Sparkles, Smartphone, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StorefrontManagePage() {
  const { user, setUser } = useAkira();
  const [storeName, setStoreName] = useState(user.businessName);
  const [slogan, setSlogan] = useState("Produits High-Tech & Accessoires Livrés en 58 Wilayas");
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    if (setUser) {
      setUser(prev => ({
        ...prev,
        businessName: storeName,
        storeSlug: storeName.toLowerCase().replace(/[^a-z0-9]/g, '-')
      }));
    }
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="space-y-8 font-sans">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
            <Store className="w-3.5 h-3.5" />
            Vitrine Publique
          </span>
          <span className="text-xs text-[#a69580]">Tunnel E-Commerce 58 Wilayas</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Personnalisation du Storefront Client
        </h1>
        <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
          Configuration de votre boutique publique, formulaire de validation COD express et identité de marque.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.1)] pb-4">
            <div>
              <h3 
                className="text-lg font-bold text-[#fbf7f0] tracking-tight"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                Boutique : {user.businessName}
              </h3>
              <span className="text-xs font-mono text-[#c8864e] block mt-0.5">akira-dz.com/store/{user.storeSlug}</span>
            </div>
            <Link
              to={`/store/${user.storeSlug}`}
              target="_blank"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] text-xs font-semibold flex items-center gap-2 shadow-lg shadow-[#804d2a]/20 transition"
            >
              <span>Visiter</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">Nom d'Enseigne Public</label>
              <input 
                type="text" 
                value={storeName} 
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
              />
            </div>

            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">Slogan / Sous-Titre Commercial</label>
              <input 
                type="text" 
                value={slogan} 
                onChange={(e) => setSlogan(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)]">
                <label className="block text-[#a69580] mb-1.5 font-medium">Palette Principale</label>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-gradient-to-r from-[#804d2a] to-[#c8864e] shadow-sm" />
                  <span className="text-[#fbf7f0] font-medium">Café &amp; Crème Obsidienne</span>
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)]">
                <label className="block text-[#a69580] mb-1.5 font-medium">Mode de Commande</label>
                <span className="text-[#c8864e] font-semibold block pt-0.5">COD Express + Chargily</span>
              </div>
            </div>

            {savedToast && (
              <div className="p-3 rounded-xl bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] flex items-center gap-2">
                <Check size={16} />
                <span>Paramètres enregistrés avec succès !</span>
              </div>
            )}

            <button 
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] font-semibold text-xs shadow-lg shadow-[#804d2a]/25 transition mt-2 cursor-pointer"
            >
              Enregistrer les Modifications
            </button>
          </form>
        </div>

        {/* Live Preview Card */}
        <div className="lg:col-span-5 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-4 text-center shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-[#804d2a]/20 border border-[#804d2a]/30 flex items-center justify-center text-[#c8864e] mx-auto">
            <Smartphone className="w-8 h-8" />
          </div>
          <h4 
            className="text-lg font-bold text-[#fbf7f0] tracking-tight"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Aperçu Mobile Responsive
          </h4>
          <p className="text-xs text-[#ded2be] leading-relaxed max-w-sm mx-auto">
            Votre storefront est optimisé pour les réseaux mobiles algériens (3G/4G) avec un temps de chargement ultra-rapide sous 1 seconde.
          </p>
          <div className="pt-2">
            <Link
              to={`/store/${user.storeSlug}`}
              target="_blank"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] text-xs font-semibold transition"
            >
              <span>Ouvrir la Boutique Client</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#c8864e]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
