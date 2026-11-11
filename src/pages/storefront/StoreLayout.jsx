import React from 'react';
import { Outlet, Link, useParams } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from '../../components/common/AkiraLogo';
import { ShoppingBag, ShieldCheck, Truck, Phone, ArrowLeft, Sparkles, Globe } from 'lucide-react';

export default function StoreLayout() {
  const { user, language, setLanguage, t } = useAkira();
  const { storeSlug } = useParams();

  return (
    <div className="min-h-dvh bg-[#070808] text-[#f5f6f5] flex flex-col font-sans selection:text-white">
      
      {/* Top Banner */}
      <div className="ak-grad text-[#f5f6f5] py-2 px-4 text-center text-xs font-medium tracking-wide border-b border-[rgba(226,240,232,0.15)] flex items-center justify-between">
        <div className="hidden sm:block w-24"></div>
        <p className="flex-1 text-center m-0">
          {t('store.banner', "🚚 Livraison Express COD sur les 69 Wilayas d'Algérie • Paiement sécurisé à la réception ou en Stop-Desk")}
        </p>
        <div className="flex items-center gap-1.5">
          {/* Quick Language */}
          <div className="flex items-center gap-1 bg-[#0d100f]/40 rounded-full px-1.5 py-0.5 text-[10px]">
            {['fr', 'ar', 'en'].map(l => (
              <button
                key={l}
                onClick={() => setLanguage(l)}
                className={`px-1.5 py-0.2 rounded-full uppercase font-bold ${language === l ? 'bg-[#d2ff3a] text-[#060807]' : 'text-white/60 hover:text-white'}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Store Header */}
      <header className="sticky top-0 z-40 bg-[#0d100f]/95 backdrop-blur-2xl border-b border-[rgba(226,240,232,0.14)] px-4 sm:px-8 h-18 flex items-center justify-between">
        <Link to={`/store/${storeSlug || 'dzair-tech'}`} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl ak-grad flex items-center justify-center font-bold text-[#f5f6f5] text-lg shadow-md shadow-[#d2ff3a]/15">
            {user.businessName?.charAt(0) || 'A'}
          </div>
          <div>
            <span 
              className="font-bold text-lg text-[#f5f6f5] tracking-tight block"
            >
              {user.businessName}
            </span>
            <span className="text-[11px] text-[#7fe7ff] flex items-center gap-1 font-medium -mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {t('store.verified', 'Boutique Officielle Certifiée')}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="text-xs text-[#8e9891] hover:text-[#f5f6f5] flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-[rgba(226,240,232,0.08)] transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t('nav.dashboard', 'Tableau de Bord')}</span>
          </Link>

          <Link
            to={`/store/${storeSlug || 'dzair-tech'}/checkout`}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full ak-grad hover:brightness-110 text-[#f5f6f5] text-xs font-bold shadow-lg shadow-[#d2ff3a]/10 transition-all duration-200"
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
      <footer className="border-t border-[rgba(226,240,232,0.14)] bg-[#0d100f] py-8 text-center text-xs text-[#8e9891] space-y-2">
        <p className="text-[#ccd0cd]">© {new Date().getFullYear()} {user.businessName}</p>
        <Link to="/" className="inline-flex items-center gap-2 text-[#8e9891] hover:text-[#f5f6f5] transition">
          <span>{language === 'ar' ? 'مدعوم من' : language === 'en' ? 'Powered by' : 'Propulsé par'}</span>
          <AkiraLogo size={16} />
        </Link>
        <p className="text-[11px] text-[#8e9891]">Livraisons sécurisées assurées par Yalidine Express & ZR Express sur les 69 wilayas d'Algérie.</p>
      </footer>

    </div>
  );
}