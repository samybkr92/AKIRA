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
  Sun,
  Moon
} from 'lucide-react';

export default function AdminLayout() {
  const { isAdmin, setIsAdmin, theme, toggleTheme, language, setLanguage } = useAkira();

  const adminNav = [
    { label: "Vue d'Ensemble & BI", path: "/admin", icon: LayoutDashboard },
    { label: "Gestion des Marchands", path: "/admin/merchants", icon: Users },
    { label: "Abonnements & MRR", path: "/admin/revenue", icon: CreditCard },
    { label: "Connecteurs & Webhooks", path: "/admin/integrations", icon: Plug },
    { label: "Coûts & Jetons IA", path: "/admin/ai", icon: Bot },
    { label: "Journaux d'Audit & Sécurité", path: "/admin/audit", icon: History },
  ];

  return (
    <div className="min-h-screen bg-[#0a0806] text-[#fbf7f0] flex flex-col font-sans">
      
      {/* Top Admin Bar */}
      <header className="h-18 bg-[#0e0a07]/95 backdrop-blur-2xl border-b border-[rgba(230,185,141,0.12)] px-6 sm:px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2">
            <AkiraLogo size={26} />
            <span className="text-xs font-bold text-[#c8864e] font-mono ml-1 px-2 py-0.5 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/35">ADMIN</span>
          </Link>
          <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#18130e] text-[#ded2be] text-xs border border-[rgba(230,185,141,0.12)]">
            Super-Admin Control Plane
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <div className="hidden sm:flex items-center gap-1 bg-[#18130e] border border-[rgba(230,185,141,0.15)] rounded-full p-1 text-xs">
            <button
              onClick={() => setLanguage('fr')}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                language === 'fr' ? 'bg-[#804d2a] text-[#fbf7f0]' : 'text-[#a69580] hover:text-[#fbf7f0]'
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLanguage('ar')}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                language === 'ar' ? 'bg-[#804d2a] text-[#fbf7f0]' : 'text-[#a69580] hover:text-[#fbf7f0]'
              }`}
            >
              عربي
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                language === 'en' ? 'bg-[#804d2a] text-[#fbf7f0]' : 'text-[#a69580] hover:text-[#fbf7f0]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Mode Clair' : 'Mode Sombre'}
            className="w-8 h-8 rounded-full bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.2)] flex items-center justify-center text-[#c8864e] transition cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] text-xs font-medium transition cursor-pointer"
          >
            <Store className="w-3.5 h-3.5 text-[#c8864e]" />
            <span>Vue Marchand</span>
          </Link>

          <button
            onClick={() => setIsAdmin(false)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#18130e] hover:bg-[#221811] text-[#a69580] hover:text-[#fbf7f0] text-xs font-medium transition cursor-pointer"
            title="Quitter le mode Administrateur"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Quitter</span>
          </button>
        </div>
      </header>

      {/* Subnav Modules */}
      <div className="bg-[#140f0b] border-b border-[rgba(230,185,141,0.08)] px-6 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none">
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
                  ? 'bg-gradient-to-r from-[#804d2a] to-[#6b3f20] text-[#fbf7f0] font-semibold shadow-md shadow-[#804d2a]/25' 
                  : 'text-[#ded2be] hover:text-[#fbf7f0] hover:bg-[#18130e]'}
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
