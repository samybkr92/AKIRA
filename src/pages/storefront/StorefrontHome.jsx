import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ShoppingBag, ArrowRight, CheckCircle2, ShieldCheck, Truck, Star } from 'lucide-react';

export default function StorefrontHome() {
  const { products, user } = useAkira();
  const { storeSlug } = useParams();

  return (
    <div className="space-y-12">
      
      {/* Hero Banner */}
      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0d1428] via-[#090c14] to-[#06070a] border border-akira-blue/30 text-center space-y-4 shadow-2xl relative overflow-hidden">
        <span className="px-3 py-1 rounded-full bg-akira-blue/20 text-akira-cyan text-xs font-mono font-bold border border-akira-blue/30 inline-block">
          58 WILAYAS • PAIEMENT À LA LIVRAISON (COD)
        </span>
        <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight">
          {user.businessName}
        </h1>
        <p className="text-sm sm:text-base text-akira-text-secondary max-w-xl mx-auto leading-relaxed">
          Commandez en ligne sans carte bancaire. Payez à la réception chez vous ou en agence Stop-Desk.
        </p>
      </div>

      {/* Products Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold font-display text-white uppercase">
            Nos Produits Disponibles Immédiatement
          </h2>
          <span className="text-xs font-mono text-akira-cyan font-bold">
            {products.length} Articles en Stock
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => {
            const isCritical = p.availableStock < 5;
            return (
              <div
                key={p.id}
                className="bg-akira-card border border-white/10 rounded-3xl p-6 flex flex-col justify-between space-y-4 hover:border-akira-blue/40 transition shadow-xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-akira-text-secondary">
                      {p.category}
                    </span>
                    {isCritical ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/20 text-rose-300 font-bold animate-pulse">
                        Plus que {p.availableStock} en stock !
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-emerald-400">
                        En stock ({p.availableStock} disp.)
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold font-display text-white leading-snug">
                    {p.name}
                  </h3>

                  <p className="text-xs text-akira-text-secondary leading-relaxed line-clamp-3">
                    {p.description}
                  </p>

                  <div className="pt-2">
                    <div className="text-2xl font-black font-display text-emerald-400">
                      {p.price.toLocaleString()} <span className="text-xs font-mono">DZD</span>
                    </div>
                    <span className="text-[11px] font-mono text-akira-text-muted">
                      + Frais de port selon votre wilaya
                    </span>
                  </div>
                </div>

                <Link
                  to={`/store/${storeSlug || 'dzair-tech'}/checkout?product=${p.id}`}
                  className="w-full py-3 rounded-xl bg-akira-blue hover:bg-akira-blue-light text-white font-display font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-lg shadow-akira-blue/30 active:scale-98"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Acheter en COD</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

