import React from 'react';
import { Outlet, Link, useParams } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ShoppingBag, ShieldCheck, Truck, Phone, ArrowLeft, Sparkles, Sun, Moon, Globe } from 'lucide-react';

export default function StoreLayout() {
  const { user, theme, toggleTheme, language, setLanguage, t } = useAkira();
  const { storeSlug } = useParams();

  return (
    <div className="min-h-screen bg-[#0a0806] text-[#fbf7f0] flex flex-col font-sans selection:bg-[#c8864e] selection:text-white">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#804d2a] via-[#6b3f20] to-[#3a2012] text-[#fbf7f0] py-2 px-4 text-center text-xs font-medium tracking-wide border-b border-[rgba(230,185,141,0.15)] flex items-center justify-between">
        <div className="hidden sm:block w-24"></div>
        <p className="flex-1 text-center m-0">
          {t('store.banner', "🚚 Livraison Express COD sur les 58 Wilayas d'Algérie • Paiement sécurisé à la réception ou en Stop-Desk")}
        </p>
        <div className="flex items-center gap-1.5">
          {/* Quick Language */}
          <div className="flex items-center gap-1 bg-[#140f0b]/40 rounded-full px-1.5 py-0.5 text-[10px]">
            {['fr', 'ar', 'en'].map(l => (
              <button
                key={l}
                onClick={() => setLanguage(l)}
                className={`px-1.5 py-0.2 rounded-full uppercase font-bold ${language === l ? 'bg-[#c8864e] text-white' : 'text-white/60 hover:text-white'}`}
              >
                {l}
              </button>
            ))}
          </div>
          {/* Quick Theme */}
          <button
            onClick={toggleTheme}
            className="w-5 h-5 rounded-full flex items-center justify-center text-white/80 hover:text-white"
            title="Theme"
          >
            {theme === 'dark' ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* Store Header */}
      <header className="sticky top-0 z-40 bg-[#140f0b]/95 backdrop-blur-2xl border-b border-[rgba(230,185,141,0.14)] px-4 sm:px-8 h-18 flex items-center justify-between">
        <Link to={`/store/${storeSlug || 'dzair-tech'}`} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#804d2a] to-[#c8864e] flex items-center justify-center font-bold text-[#fbf7f0] text-lg shadow-md shadow-[#804d2a]/30" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {user.businessName?.charAt(0) || 'A'}
          </div>
          <div>
            <span 
              className="font-bold text-lg text-[#fbf7f0] tracking-tight block"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              {user.businessName}
            </span>
            <span className="text-[11px] text-[#e6b98d] flex items-center gap-1 font-medium -mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {t('store.verified', 'Boutique Officielle Certifiée')}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="text-xs text-[#a69580] hover:text-[#fbf7f0] flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-[rgba(230,185,141,0.08)] transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t('nav.dashboard', 'Tableau de Bord')}</span>
          </Link>

          <Link
            to={`/store/${storeSlug || 'dzair-tech'}/checkout`}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] text-xs font-bold shadow-lg shadow-[#804d2a]/25 transition-all duration-200"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t('action.order_now', 'Commander en COD')}</span>
          </Link>
        </div>
      </header>

      {/* Storefront Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        <Outlet />
      </main>

      {/* Storefront Footer */}
      <footer className="border-t border-[rgba(230,185,141,0.14)] bg-[#140f0b] py-8 text-center text-xs text-[#a69580] space-y-2">
        <p className="text-[#ded2be]">© {new Date().getFullYear()} {user.businessName} • Propulsé par la plateforme AKIRA Commerce Cloud</p>
        <p className="text-[11px] text-[#a69580]">Livraisons sécurisées assurées par Yalidine Express & ZR Express sur les 58 wilayas d'Algérie.</p>
      </footer>

    </div>
  );
}