import React, { useState } from 'react';
import { Outlet, Link, useParams } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ShoppingBag, ShieldCheck, Truck, Phone, ArrowLeft } from 'lucide-react';

export default function StoreLayout() {
  const { user } = useAkira();
  const { storeSlug } = useParams();

  return (
    <div className="min-h-screen bg-[#07080b] text-akira-text-primary flex flex-col font-sans selection:bg-akira-blue selection:text-white">
      
      {/* Top Banner */}
      <div className="bg-[#0040cc] text-white py-1 px-4 text-center text-xs font-mono">
        🚚 Livraison Express COD sur les 58 Wilayas d'Algérie • Paiement à la réception à domicile ou en agence Stop-Desk
      </div>

      {/* Store Header */}
      <header className="sticky top-0 z-40 bg-[#090b11]/90 backdrop-blur-xl border-b border-white/10 px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to={`/store/${storeSlug || 'dzair-tech'}`} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-akira-blue flex items-center justify-center font-black font-display text-white text-base">
            D
          </div>
          <div>
            <span className="font-display font-black text-xl text-white tracking-tight">
              {user.businessName}
            </span>
            <span className="text-[10px] font-mono text-akira-cyan block -mt-1">
              Storefront Officiel Certifié
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            to="/dashboard"
            className="text-xs font-mono text-akira-text-muted hover:text-white flex items-center gap-1 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Retour Dashboard</span>
          </Link>

          <Link
            to={`/store/${storeSlug || 'dzair-tech'}/checkout`}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-akira-blue text-white text-xs font-mono font-bold shadow-md shadow-akira-blue/20"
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
      <footer className="border-t border-white/10 bg-[#050608] py-8 text-center text-xs font-mono text-akira-text-muted space-y-2">
        <p>© {new Date().getFullYear()} {user.businessName} • Propulsé par la technologie AKIRA V4.0</p>
        <p className="text-[10px]">Livraisons assurées par Yalidine Express & ZR Express sur le territoire national algérien.</p>
      </footer>

    </div>
  );
}

