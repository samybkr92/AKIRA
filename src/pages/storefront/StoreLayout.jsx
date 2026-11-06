import React, { useState } from 'react';
import { Outlet, Link, useParams } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ShoppingBag, ShieldCheck, Truck, Phone, ArrowLeft, Sparkles } from 'lucide-react';

export default function StoreLayout() {
  const { user } = useAkira();
  const { storeSlug } = useParams();

  return (
    <div className="min-h-screen bg-[#06070a] text-white flex flex-col font-sans selection:bg-[#c47c3e] selection:text-white">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#d89052] via-[#c47c3e] to-[#8e5828] text-white py-1.5 px-4 text-center text-xs font-medium tracking-wide">
        🚚 Livraison Express COD sur les 58 Wilayas d'Algérie • Paiement à la réception à domicile ou en agence Stop-Desk
      </div>

      {/* Store Header */}
      <header className="sticky top-0 z-40 bg-[#090b10]/95 backdrop-blur-2xl border-b border-white/[0.08] px-4 sm:px-8 h-18 flex items-center justify-between">
        <Link to={`/store/${storeSlug || 'dzair-tech'}`} className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#d89052] to-[#c47c3e] flex items-center justify-center font-bold text-white text-base shadow-md shadow-[#c47c3e]/20" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {user.businessName?.charAt(0) || 'A'}
          </div>
          <div>
            <span 
              className="font-bold text-lg text-white tracking-tight block"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              {user.businessName}
            </span>
            <span className="text-[11px] text-[#e8a46e] flex items-center gap-1 font-medium -mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Boutique Officielle Certifiée
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="text-xs text-white/50 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-white/[0.05] transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tableau de Bord</span>
          </Link>

          <Link
            to={`/store/${storeSlug || 'dzair-tech'}/checkout`}
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white text-xs font-semibold shadow-lg shadow-[#c47c3e]/20 transition-all duration-200"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Panier COD</span>
          </Link>
        </div>
      </header>

      {/* Storefront Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        <Outlet />
      </main>

      {/* Storefront Footer */}
      <footer className="border-t border-white/[0.08] bg-[#07080c] py-8 text-center text-xs text-white/50 space-y-2">
        <p>© {new Date().getFullYear()} {user.businessName} • Propulsé par la plateforme AKIRA Commerce Cloud</p>
        <p className="text-[11px] text-white/40">Livraisons sécurisées assurées par Yalidine Express & ZR Express sur les 58 wilayas d'Algérie.</p>
      </footer>

    </div>
  );
}
