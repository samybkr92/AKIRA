import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ShoppingBag, ArrowRight, CheckCircle2, ShieldCheck, Truck, Star, Sparkles, Box, RefreshCw } from 'lucide-react';

export default function StorefrontHome() {
  const { products, user } = useAkira();
  const { storeSlug } = useParams();

  return (
    <div className="space-y-12 font-sans">
      
      {/* Hero Banner */}
      <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-b from-[#18130e] via-[#140f0b] to-[#0a0806] border border-[rgba(230,185,141,0.15)] text-center space-y-4 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#c8864e]/15 rounded-full blur-3xl pointer-events-none" />
        
        <span className="px-4 py-1.5 rounded-full bg-[#804d2a]/20 text-[#c8864e] text-xs font-bold border border-[#804d2a]/40 inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5" />
          58 Wilayas • Paiement à la Livraison (COD)
        </span>
        <h1 
          className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          {user.businessName}
        </h1>
        <p className="text-sm sm:text-base text-[#ded2be] max-w-xl mx-auto leading-relaxed">
          Commandez en ligne en toute confiance sans carte bancaire. Réglez vos achats en espèces à la réception de votre colis auprès de nos livreurs certifiés.
        </p>

        {/* Reassurance Badges */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-[#a69580]">
          <span className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#c8864e]" />
            Livraison Express 24-48h
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#c8864e]" />
            Ouverture du Colis Autorisée
          </span>
          <span className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-[#c8864e]" />
            Échange Garanti 7 Jours
          </span>
        </div>
      </div>

      {/* Products Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.12)] pb-4">
          <div>
            <h2 
              className="text-xl sm:text-2xl font-bold text-[#fbf7f0] tracking-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              Catalogue Disponible Immédiatement
            </h2>
            <p className="text-xs text-[#a69580] mt-1">Expédition rapide depuis nos entrepôts d'Alger et d'Oran</p>
          </div>
          <span className="text-xs text-[#c8864e] font-semibold bg-[#804d2a]/20 px-3 py-1 rounded-full border border-[#804d2a]/30">
            {products.length} Articles en Stock
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => {
            const isCritical = p.availableStock < 5;
            return (
              <div
                key={p.id}
                className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-[#c8864e]/50 transition-all duration-300 shadow-xl relative overflow-hidden group"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#18130e] border border-[rgba(230,185,141,0.15)] text-[#ded2be]">
                      {p.category}
                    </span>
                    {isCritical ? (
                      <span className="px-2.5 py-0.5 rounded-full text-xs bg-amber-950/40 text-amber-300 font-semibold border border-amber-600/30 animate-pulse">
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
                    className="text-lg font-bold text-[#fbf7f0] tracking-tight leading-snug group-hover:text-[#e6b98d] transition-colors"
                    style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                  >
                    {p.name}
                  </h3>

                  <p className="text-xs text-[#ded2be] leading-relaxed line-clamp-3">
                    {p.description}
                  </p>

                  <div className="pt-2">
                    <div className="text-2xl font-black text-[#fbf7f0] font-mono tabular-nums">
                      {(p.price || 0).toLocaleString()} <span className="text-xs text-[#c8864e] font-semibold">DZD</span>
                    </div>
                    <span className="text-[11px] text-[#a69580] block mt-0.5">
                      Frais de port calculés selon votre wilaya
                    </span>
                  </div>
                </div>

                <Link
                  to={`/store/${storeSlug || 'dzair-tech'}/checkout?product=${p.id}`}
                  className="w-full py-3 rounded-full bg-gradient-to-r from-[#804d2a] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] font-bold text-xs transition flex items-center justify-center gap-2 shadow-lg shadow-[#804d2a]/20 active:scale-98"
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