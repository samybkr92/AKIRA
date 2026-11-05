import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#030305] border-t border-white/10 text-[#A1A1A6] pt-16 pb-12 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block select-none">
              <span className="font-display font-black text-3xl tracking-[-0.07em] lowercase text-white">
                akira<span className="text-[#0044FF]">.</span>
              </span>
            </Link>
            <p className="text-xs text-[#6E6E73] max-w-sm leading-relaxed font-sans">
              La plateforme d'intelligence commerciale conçue pour l'Algérie. Réduisez vos retours de colis, automatisez vos flux COD sur 58 wilayas et rentabilisez chaque commande avec l'IA.
            </p>
            <div className="flex flex-wrap gap-2 text-[10px] uppercase pt-2">
              <span className="px-2 py-1 rounded bg-black border border-white/10 text-white">58 Wilayas</span>
              <span className="px-2 py-1 rounded bg-[#0044FF]/20 text-[#00D2FF] border border-[#0044FF]/40">Chargily Pay DZD</span>
              <span className="px-2 py-1 rounded bg-black border border-white/10 text-white">Yalidine + ZR Express</span>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-white font-bold uppercase tracking-wider block text-[11px]">Moteurs V4</span>
            <ul className="space-y-2 text-[#6E6E73]">
              <li><Link to="/features" className="hover:text-white transition">Anti-Retour Intelligence</Link></li>
              <li><Link to="/dashboard/marketing/recovery" className="hover:text-white transition">Paniers Abandonnés</Link></li>
              <li><Link to="/dashboard/analytics/locations" className="hover:text-white transition">Wilaya Intelligence 58</Link></li>
              <li><Link to="/dashboard/inventory" className="hover:text-white transition">Quarantaine Retours</Link></li>
              <li><Link to="/dashboard/ai" className="hover:text-white transition">Assistant IA Marchand</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition">Passerelle Chargily Pay</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-white font-bold uppercase tracking-wider block text-[11px]">Ressources</span>
            <ul className="space-y-2 text-[#6E6E73]">
              <li><Link to="/about" className="hover:text-white transition">À Propos</Link></li>
              <li><Link to="/blog" className="hover:text-white transition">Guides E-Commerce</Link></li>
              <li><Link to="/faq" className="hover:text-white transition">Foire Aux Questions</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Support Algiers</Link></li>
              <li><Link to="/store/dzair-tech" className="hover:text-[#0044FF] transition flex items-center gap-1"><span>Boutique Démo</span><ArrowUpRight className="w-3 h-3" /></Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-white font-bold uppercase tracking-wider block text-[11px]">Juridique (Algérie)</span>
            <ul className="space-y-2 text-[#6E6E73]">
              <li><Link to="/terms" className="hover:text-white transition">Conditions Générales</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition">Politique de Confidentialité</Link></li>
              <li><Link to="/cookies" className="hover:text-white transition">Gestion des Cookies</Link></li>
              <li><Link to="/acceptable-use" className="hover:text-white transition">Usage Acceptable</Link></li>
              <li><Link to="/refund-policy" className="hover:text-white transition">Abonnements & Remboursements</Link></li>
            </ul>
          </div>

        </div>

        {/* Section 25.8 Mandatory Legal Warning Banner */}
        <div className="p-4 rounded-2xl bg-black border border-amber-500/30 flex items-start gap-3 text-[11px] text-amber-200/80 leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-amber-300 uppercase block font-bold">AVERTISSEMENT JURIDIQUE PRÉALABLE AU COMMERCE :</strong>
            Les documents juridiques, mentions de conformité loi 18-05/18-07 et modèles de consentement WhatsApp constituent une trame opérationnelle devant impérativement être validée par un avocat habilité en Algérie avant le lancement commercial effectif.
          </div>
        </div>

        {/* Bottom Credits in Editorial Poster Style */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#6E6E73] border-t border-white/5 uppercase tracking-widest">
          <div>
            © {new Date().getFullYear()} AKIRA TECHNOLOGIES INC. • ALGIERS, ALGERIA.
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white">COMMERCE OS V4.0</span>
            <span>•</span>
            <span className="text-[#0044FF]">DESIGN INSPIRED BY OP-ART MODERNISM</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
