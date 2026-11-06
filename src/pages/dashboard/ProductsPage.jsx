import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Package, Plus, Search, Tag, DollarSign, Boxes, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export default function ProductsPage() {
  const { products } = useAkira();
  const [search, setSearch] = useState('');

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5" />
              Catalogue Produits COD
            </span>
            <span className="text-xs text-white/40">{products.length} Références</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Catalogue Produits & Fiches SKUs
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            Gestion des articles, prix de vente COD, calcul de marge brute et seuils de réapprovisionnement.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher SKU..."
              className="pl-9 pr-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-white text-xs placeholder-white/30 outline-none focus:border-[#c47c3e] transition"
            />
          </div>

          <button 
            onClick={() => alert("Formulaire de création de nouveau produit prêt pour l'onboarding marchand.")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white text-xs font-semibold shadow-lg shadow-[#c47c3e]/20 transition-all duration-200 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Ajouter un Produit</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((prod) => {
          const margin = (((prod.price - prod.costPrice) / prod.price) * 100).toFixed(1);
          return (
            <div 
              key={prod.id} 
              className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-7 space-y-4 shadow-xl relative overflow-hidden group hover:border-[#c47c3e]/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono text-[#e8a46e] font-bold bg-[#c47c3e]/10 px-2.5 py-0.5 rounded-full border border-[#c47c3e]/20">{prod.sku}</span>
                  <h3 
                    className="text-lg font-bold text-white tracking-tight mt-2"
                    style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                  >
                    {prod.name}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-xs bg-white/[0.04] border border-white/10 text-white/60 font-medium">
                  {prod.category}
                </span>
              </div>

              <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">
                {prod.description}
              </p>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-white/40 block text-[11px]">Prix Public COD :</span>
                  <div className="text-sm font-bold text-emerald-400 font-mono mt-0.5">{prod.price.toLocaleString()} DZD</div>
                </div>
                <div>
                  <span className="text-white/40 block text-[11px]">Coût d'Achat :</span>
                  <div className="text-sm font-bold text-white font-mono mt-0.5">{prod.costPrice.toLocaleString()} DZD</div>
                </div>
                <div>
                  <span className="text-white/40 block text-[11px]">Stock Vendable :</span>
                  <div className={`font-mono font-bold mt-0.5 ${prod.availableStock <= prod.minThreshold ? 'text-rose-400' : 'text-[#e8a46e]'}`}>
                    {prod.availableStock} pièces
                  </div>
                </div>
                <div>
                  <span className="text-white/40 block text-[11px]">Marge Brute :</span>
                  <div className="text-sm font-bold text-emerald-400 font-mono mt-0.5">+{margin}%</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
