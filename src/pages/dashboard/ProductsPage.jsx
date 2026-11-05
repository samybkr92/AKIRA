import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Package, Plus, Search, Tag, DollarSign, Boxes, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ProductsPage() {
  const { products } = useAkira();
  const [search, setSearch] = useState('');

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
            Catalogue Produits & SKUs
          </h1>
          <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
            Gestion des articles, fiches de vente COD, coûts unitaires d'achat et marges brutes.
          </p>
        </div>

        <button 
          onClick={() => alert("Formulaire de création de nouveau produit prêt pour l'onboarding marchand.")}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-akira-blue hover:bg-akira-blue-light text-white text-xs font-mono font-bold transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Ajouter un Produit</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((prod) => {
          const margin = (((prod.price - prod.costPrice) / prod.price) * 100).toFixed(1);
          return (
            <div key={prod.id} className="bg-akira-card border border-white/10 rounded-3xl p-6 space-y-4 hover:border-akira-blue/40 transition">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono text-akira-cyan font-bold">{prod.sku}</span>
                  <h3 className="text-lg font-bold font-display text-white mt-0.5">{prod.name}</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-akira-text-secondary">
                  {prod.category}
                </span>
              </div>

              <p className="text-xs text-akira-text-secondary line-clamp-2 leading-relaxed">
                {prod.description}
              </p>

              <div className="p-3 rounded-2xl bg-[#090b11] border border-white/5 grid grid-cols-2 gap-3 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-akira-text-muted">Prix Public COD :</span>
                  <div className="text-sm font-bold text-emerald-400">{prod.price.toLocaleString()} DZD</div>
                </div>
                <div>
                  <span className="text-[10px] text-akira-text-muted">Coût d'Achat :</span>
                  <div className="text-sm font-bold text-white">{prod.costPrice.toLocaleString()} DZD</div>
                </div>
                <div>
                  <span className="text-[10px] text-akira-text-muted">Stock Vendable :</span>
                  <div className={`font-bold ${prod.availableStock <= prod.minThreshold ? 'text-amber-400' : 'text-akira-cyan'}`}>
                    {prod.availableStock} unités
                  </div>
                </div>
                <div>
                  <span className="text-[10px] text-akira-text-muted">Marge Brute :</span>
                  <div className="text-sm font-bold text-purple-400">+{margin}%</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

