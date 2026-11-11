import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from '../common/AkiraLogo';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  BarChart3, 
  Plug, 
  Bot, 
  Lock, 
  History, 
  SlidersHorizontal, 
  ChevronRight, 
  LogOut, 
  Store, 
  Sparkles,
  ArrowLeft,
  } from 'lucide-react';

export default function AdminLayout() {
  const { isAdmin, setIsAdmin, language, setLanguage } = useAkira();

  const adminNav = [
    { label: "Vue d'Ensemble & BI", path: "/admin", icon: LayoutDashboard },
    { label: "Gestion des Marchands", path: "/admin/merchants", icon: Users },
    { label: "Abonnements & MRR", path: "/admin/revenue", icon: CreditCard },
    { label: "Connecteurs & Webhooks", path: "/admin/integrations", icon: Plug },
    { label: "Coûts & Jetons IA", path: "/admin/ai", icon: Bot },
    { label: "Journaux d'Audit & Sécurité", path: "/admin/audit", icon: History },
  ];

  return (
    <div className="min-h-dvh bg-[#070808] text-[#f5f6f5] flex flex-col font-sans">
      
      {/* Top Admin Bar */}
      <header className="h-18 bg-[#090b0a]/95 backdrop-blur-2xl border-b border-[rgba(226,240,232,0.12)] px-6 sm:px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2">
            <AkiraLogo size={26} />
            <span className="text-xs font-bold text-[#d2ff3a] font-mono ml-1 px-2 py-0.5 rounded-full bg-[#d2ff3a]/10 border border-[#d2ff3a]/20">ADMIN</span>
          </Link>
          <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#101312] text-[#ccd0cd] text-xs border border-[rgba(226,240,232,0.12)]">
            Super-Admin Control Plane
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <div className="hidden sm:flex items-center gap-1 bg-[#101312] border border-[rgba(226,240,232,0.15)] rounded-full p-1 text-xs">
            <button
              onClick={() => setLanguage('fr')}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                language === 'fr' ? 'ak-fill text-[#f5f6f5]' : 'text-[#8e9891] hover:text-[#f5f6f5]'
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLanguage('ar')}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                language === 'ar' ? 'ak-fill text-[#f5f6f5]' : 'text-[#8e9891] hover:text-[#f5f6f5]'
              }`}
            >
              عربي
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                language === 'en' ? 'ak-fill text-[#f5f6f5]' : 'text-[#8e9891] hover:text-[#f5f6f5]'
              }`}
            >
              EN
            </button>
          </div>

          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#101312] hover:bg-[#161a18] border border-[rgba(226,240,232,0.2)] text-[#f5f6f5] text-xs font-medium transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#d2ff3a] rtl:-scale-x-100" />
            <span className="hidden sm:inline">{language === 'ar' ? 'العودة إلى الموقع' : language === 'en' ? 'Back to website' : 'Retour au site'}</span>
          </Link>

          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#101312] hover:bg-[#161a18] border border-[rgba(226,240,232,0.2)] text-[#f5f6f5] text-xs font-medium transition cursor-pointer"
          >
            <Store className="w-3.5 h-3.5 text-[#d2ff3a]" />
            <span>Vue Marchand</span>
          </Link>

          <button
            onClick={() => setIsAdmin(false)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#101312] hover:bg-[#161a18] text-[#8e9891] hover:text-[#f5f6f5] text-xs font-medium transition cursor-pointer"
            title="Quitter le mode Administrateur"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Quitter</span>
          </button>
        </div>
      </header>

      {/* Subnav Modules */}
      <div className="bg-[#0d100f] border-b border-[rgba(226,240,232,0.08)] px-6 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none">
        {adminNav.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              className={({ isActive }) => `
                flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 shrink-0
                ${isActive 
                  ? 'ak-grad text-[#f5f6f5] font-semibold shadow-md shadow-[#d2ff3a]/10' 
                  : 'text-[#ccd0cd] hover:text-[#f5f6f5] hover:bg-[#101312]'}
              `}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Main Admin View */}
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto space-y-8">
        <Outlet />
      </main>

    </div>
  );
}
