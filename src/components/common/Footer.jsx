import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-black border-t-2 border-white/20 text-[#A1A1A6] font-sans">
      
      {/* Top Banner: Monumental lowercase akira. mark in Swiss editorial banner */}
      <div className="border-b border-white/10 px-4 sm:px-8 py-10 bg-[#070709]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#0055FF] mb-2 font-bold">
              // ALGERIA E-COMMERCE INTELLIGENCE INFRASTRUCTURE
            </div>
            <div className="text-6xl sm:text-7xl md:text-8xl font-black italic tracking-[-0.08em] lowercase leading-none text-white transform -skew-x-6">
              akira<span className="text-[#0055FF]">.</span>
            </div>
          </div>
          <div className="font-mono text-[10px] text-white/60 space-y-1 max-w-sm">
            <p className="text-white font-bold uppercase tracking-wider">
              YOUR ORDERS. OUR INTELLIGENCE.
            </p>
            <p>
              Plateforme d'optimisation COD pour le marché algérien. Détection des faux numéros, relance automatique WhatsApp et dispatch Yalidine & ZR Express.
            </p>
          </div>
        </div>
      </div>

      {/* Main Column Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-2 md:grid-cols-5 gap-8 text-xs font-mono">
        
        {/* Col 1: Plateforme */}
        <div className="space-y-4">
          <div className="text-white font-bold uppercase tracking-widest text-[11px] border-b border-white/10 pb-2">
            [01] PRODUIT
          </div>
          <ul className="space-y-2 text-[#8E8E93]">
            <li><Link to="/features" className="hover:text-white transition">Anti-Retour Scoring</Link></li>
            <li><Link to="/features" className="hover:text-white transition">Smart COD Checkout</Link></li>
            <li><Link to="/dashboard/marketing/recovery" className="hover:text-white transition">Paniers Abandonnés</Link></li>
            <li><Link to="/dashboard/analytics/locations" className="hover:text-white transition">Wilaya Intelligence 58</Link></li>
            <li><Link to="/dashboard/inventory" className="hover:text-white transition">Smart Inventaire</Link></li>
            <li><Link to="/dashboard/ai" className="hover:text-white transition">Assistant IA Marchand</Link></li>
          </ul>
        </div>

        {/* Col 2: Transporteurs */}
        <div className="space-y-4">
          <div className="text-white font-bold uppercase tracking-widest text-[11px] border-b border-white/10 pb-2">
            [02] LOGISTIQUE
          </div>
          <ul className="space-y-2 text-[#8E8E93]">
            <li><span className="text-white">Yalidine Express API</span></li>
            <li><span className="text-white">ZR Express Connect</span></li>
            <li><span>Maystro Delivery</span></li>
            <li><span>Procolis Hub</span></li>
            <li><span>Bordereaux Thermiques</span></li>
            <li><span>Rapprochement Retours</span></li>
          </ul>
        </div>

        {/* Col 3: Ressources */}
        <div className="space-y-4">
          <div className="text-white font-bold uppercase tracking-widest text-[11px] border-b border-white/10 pb-2">
            [03] RESSOURCES
          </div>
          <ul className="space-y-2 text-[#8E8E93]">
            <li><Link to="/blog" className="hover:text-white transition">Guides E-commerce DZ</Link></li>
            <li><Link to="/pricing" className="hover:text-white transition">Grille Tarifaire DZD</Link></li>
            <li><Link to="/faq" className="hover:text-white transition">Foire Aux Questions</Link></li>
            <li><Link to="/about" className="hover:text-white transition">Manifeste & Équipe</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Support Technique</Link></li>
            <li><Link to="/store/dzair-tech" className="hover:text-white transition">Boutique Exemple</Link></li>
          </ul>
        </div>

        {/* Col 4: Légal */}
        <div className="space-y-4">
          <div className="text-white font-bold uppercase tracking-widest text-[11px] border-b border-white/10 pb-2">
            [04] JURIDIQUE
          </div>
          <ul className="space-y-2 text-[#8E8E93]">
            <li><Link to="/terms" className="hover:text-white transition">Conditions Générales</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition">Politique de Confidentialité</Link></li>
            <li><Link to="/refund" className="hover:text-white transition">Abonnements & Remboursements</Link></li>
            <li><Link to="/cookies" className="hover:text-white transition">Gestion des Cookies</Link></li>
            <li><Link to="/acceptable-use" className="hover:text-white transition">Usage Acceptable</Link></li>
            <li><span className="text-amber-400/80 text-[10px]">Avis juridique requis avant prod</span></li>
          </ul>
        </div>

        {/* Col 5: Hub Algérie */}
        <div className="col-span-2 md:col-span-1 space-y-4">
          <div className="text-white font-bold uppercase tracking-widest text-[11px] border-b border-white/10 pb-2">
            [05] INFRASTRUCTURE
          </div>
          <div className="p-3 bg-[#0B0B0F] border border-white/10 space-y-2 text-[10px]">
            <div className="flex items-center justify-between text-white">
              <span>SERVEURS CLOUD</span>
              <span className="text-emerald-400">EN LIGNE</span>
            </div>
            <div className="text-[#8E8E93]">
              Données hébergées en conformité. Passerelle Chargily Pay intégrée (CIB / Edahabia).
            </div>
            <div className="text-[#0055FF] font-bold">
              58 WILAYAS COUVERTES
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Legal Notice & Trademark */}
      <div className="border-t border-white/10 py-6 px-4 sm:px-8 bg-[#030305] text-[10px] font-mono text-[#6E6E73]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} AKIRA TECHNOLOGIES S.A.R.L. TOUS DROITS RÉSERVÉS.
          </div>
          <div className="text-center md:text-right text-[9px] text-[#8E8E93]">
            Plateforme commerciale SaaS pour le commerce électronique et la logistique en Algérie.
          </div>
        </div>
      </div>

    </footer>
  );
}
