import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ShoppingBag, ArrowRight, CheckCircle2, ShieldCheck, Truck, Star, Sparkles } from 'lucide-react';

export default function StorefrontHome() {
  const { products, user } = useAkira();
  const { storeSlug } = useParams();

  return (
    <div className="space-y-12 font-sans">
      
      {/* Hero Banner */}
      <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-b from-[#131722] via-[#0b0e14] to-[#07080c] border border-white/[0.08] text-center space-y-4 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#c47c3e]/15 rounded-full blur-3xl pointer-events-none" />
        
        <span className="px-4 py-1.5 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] text-xs font-semibold border border-[#c47c3e]/30 inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5" />
          58 Wilayas • Paiement à la Livraison (COD)
        </span>
        <h1 
          className="text-3xl sm:text-5xl font-black text-white tracking-tight"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          {user.businessName}
        </h1>
        <p className="text-sm sm:text-base text-white/60 max-w-xl mx-auto leading-relaxed">
          Commandez en ligne en toute confiance sans carte bancaire. Réglez vos achats en espèces à la réception de votre colis.
        </p>
      </div>

      {/* Products Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
          <h2 
            className="text-xl font-bold text-white tracking-tight"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Articles Disponibles Immédiatement
          </h2>
          <span className="text-xs text-[#e8a46e] font-semibold bg-[#c47c3e]/10 px-3 py-1 rounded-full border border-[#c47c3e]/20">
            {products.length} Articles en Stock
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => {
            const isCritical = p.availableStock < 5;
            return (
              <div
                key={p.id}
                className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-[#c47c3e]/30 transition-all duration-300 shadow-xl relative overflow-hidden group"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.04] border border-white/10 text-white/60">
                      {p.category}
                    </span>
                    {isCritical ? (
                      <span className="px-2.5 py-0.5 rounded-full text-xs bg-rose-500/15 text-rose-400 font-semibold border border-rose-500/30 animate-pulse">
                        Plus que {p.availableStock} en stock !
                      </span>
                    ) : (
                      <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        En stock ({p.availableStock} disp.)
                      </span>
                    )}
                  </div>

                  <h3 
                    className="text-lg font-bold text-white tracking-tight leading-snug"
                    style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                  >
                    {p.name}
                  </h3>

                  <p className="text-xs text-white/60 leading-relaxed line-clamp-3">
                    {p.description}
                  </p>

                  <div className="pt-2">
                    <div className="text-2xl font-black text-emerald-400 font-mono tabular-nums">
                      {p.price.toLocaleString()} <span className="text-xs text-white/50 font-normal">DZD</span>
                    </div>
                    <span className="text-[11px] text-white/40 block mt-0.5">
                      Frais de port calculés selon votre wilaya
                    </span>
                  </div>
                </div>

                <Link
                  to={`/store/${storeSlug || 'dzair-tech'}/checkout?product=${p.id}`}
                  className="w-full py-3 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white font-semibold text-xs transition flex items-center justify-center gap-2 shadow-lg shadow-[#c47c3e]/20 active:scale-98"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Commander en Paiement à la Livraison</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
