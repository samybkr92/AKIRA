import React from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Store, ExternalLink, Globe, Palette, Sparkles, Smartphone, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StorefrontManagePage() {
  const { user } = useAkira();

  return (
    <div className="space-y-8 font-sans">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
            <Store className="w-3.5 h-3.5" />
            Vitrine Publique
          </span>
          <span className="text-xs text-white/40">Tunnel E-Commerce 58 Wilayas</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Personnalisation du Storefront Client
        </h1>
        <p className="text-xs sm:text-sm text-white/60 mt-1">
          Configuration de votre boutique publique, formulaire de validation COD express et identité de marque.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
            <div>
              <h3 
                className="text-lg font-bold text-white tracking-tight"
                style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
              >
                Boutique : {user.businessName}
              </h3>
              <span className="text-xs font-mono text-[#e8a46e] block mt-0.5">akira-dz.com/store/{user.storeSlug}</span>
            </div>
            <Link
              to={`/store/${user.storeSlug}`}
              target="_blank"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-[#c47c3e]/20 transition"
            >
              <span>Visiter</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-white/60 mb-1.5 font-medium">Nom d'Enseigne Public</label>
              <input 
                type="text" 
                defaultValue={user.businessName} 
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white outline-none focus:border-[#c47c3e] transition" 
              />
            </div>

            <div>
              <label className="block text-white/60 mb-1.5 font-medium">Slogan / Sous-Titre Commercial</label>
              <input 
                type="text" 
                defaultValue="Produits High-Tech & Accessoires Livrés en 58 Wilayas" 
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white outline-none focus:border-[#c47c3e] transition" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                <label className="block text-white/50 mb-1.5 font-medium">Palette Principale</label>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-gradient-to-r from-[#d89052] to-[#c47c3e] shadow-sm" />
                  <span className="text-white font-medium">Cuivre Obsidienne</span>
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                <label className="block text-white/50 mb-1.5 font-medium">Mode de Commande</label>
                <span className="text-emerald-400 font-semibold block pt-0.5">COD Express + Chargily</span>
              </div>
            </div>

            <button 
              onClick={() => alert("Paramètres de la boutique enregistrés avec succès !")}
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white font-semibold text-xs shadow-lg shadow-[#c47c3e]/20 transition mt-2"
            >
              Enregistrer les Modifications
            </button>
          </div>
        </div>

        {/* Live Preview Card */}
        <div className="lg:col-span-5 bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-4 text-center shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-[#c47c3e]/15 border border-[#c47c3e]/30 flex items-center justify-center text-[#e8a46e] mx-auto">
            <Smartphone className="w-8 h-8" />
          </div>
          <h4 
            className="text-lg font-bold text-white tracking-tight"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Aperçu Mobile Responsive
          </h4>
          <p className="text-xs text-white/60 leading-relaxed max-w-sm mx-auto">
            Votre storefront est optimisé pour les réseaux mobiles algériens (3G/4G) avec un temps de chargement ultra-rapide sous 1 seconde.
          </p>
          <div className="pt-2">
            <Link
              to={`/store/${user.storeSlug}`}
              target="_blank"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-semibold transition"
            >
              <span>Ouvrir la Boutique Client</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#e8a46e]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
