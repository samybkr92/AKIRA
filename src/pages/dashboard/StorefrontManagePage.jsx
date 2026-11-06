import React from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Store, ExternalLink, Globe, Palette, Sparkles, Smartphone, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StorefrontManagePage() {
  const { user } = useAkira();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
          Paramètres du Storefront
        </h1>
        <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
          Personnalisation de la boutique en ligne publique, formulaire de commande COD et charte graphique.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-lg font-bold font-display text-white">Boutique : {user.businessName}</h3>
              <span className="text-xs font-mono text-akira-cyan">akira-dz.com/store/{user.storeSlug}</span>
            </div>
            <Link
              to={`/store/${user.storeSlug}`}
              target="_blank"
              className="px-4 py-2 rounded-xl bg-akira-blue text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-lg"
            >
              <span>Visiter</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-4 text-xs font-mono">
            <div>
              <label className="block text-akira-text-secondary mb-1">Nom d'Enseigne Public</label>
              <input type="text" defaultValue={user.businessName} className="w-full px-3 py-2.5 rounded-xl bg-[#090b11] border border-white/10 text-white font-sans" />
            </div>

            <div>
              <label className="block text-akira-text-secondary mb-1">Sous-Titre / Slogan de Marque</label>
              <input type="text" defaultValue="Produits High-Tech & Accessoires Livrés en 58 Wilayas" className="w-full px-3 py-2.5 rounded-xl bg-[#090b11] border border-white/10 text-white font-sans" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-akira-text-secondary mb-1">Couleur Principale</label>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-akira-blue border border-white/20" />
                  <span className="text-white">#c47c3e (Cuivre AKIRA)</span>
                </div>
              </div>
              <div>
                <label className="block text-akira-text-secondary mb-1">Mode de Checkout</label>
                <span className="text-emerald-400 font-bold block pt-1">COD + Prépaiement Chargily</span>
              </div>
            </div>

            <button 
              onClick={() => alert("Paramètres de la boutique enregistrés avec succès !")}
              className="w-full py-3 rounded-xl bg-akira-blue hover:bg-akira-blue-light text-white font-bold text-xs uppercase tracking-wider transition"
            >
              Enregistrer les Modifications
            </button>
          </div>
        </div>

        {/* Live Preview Card */}
        <div className="lg:col-span-5 bg-[#090b11] border border-white/10 rounded-3xl p-6 space-y-4 text-center">
          <Smartphone className="w-12 h-12 text-akira-blue mx-auto" />
          <h4 className="text-base font-bold font-display text-white">Aperçu Mobile Responsive</h4>
          <p className="text-xs text-akira-text-secondary leading-relaxed">
            Votre boutique s'adapte automatiquement à tous les smartphones (Android / iPhone) avec un temps de chargement sous 1.2 seconde.
          </p>
          <Link
            to={`/store/${user.storeSlug}`}
            target="_blank"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-mono transition"
          >
            <span>Ouvrir le Storefront Client</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

