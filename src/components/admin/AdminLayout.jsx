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
  Sparkles
} from 'lucide-react';

export default function AdminLayout() {
  const { isAdmin, setIsAdmin } = useAkira();

  const adminNav = [
    { label: "Vue d'Ensemble & BI", path: "/admin", icon: LayoutDashboard },
    { label: "Gestion des Marchands", path: "/admin/merchants", icon: Users },
    { label: "Abonnements & MRR", path: "/admin/revenue", icon: CreditCard },
    { label: "Connecteurs & Webhooks", path: "/admin/integrations", icon: Plug },
    { label: "Coûts & Jetons IA", path: "/admin/ai", icon: Bot },
    { label: "Journaux d'Audit & Sécurité", path: "/admin/audit", icon: History },
  ];

  return (
    <div className="min-h-screen bg-[#06070a] text-white flex flex-col font-sans">
      
      {/* Top Admin Bar */}
      <header className="h-18 bg-[#090b10]/95 backdrop-blur-2xl border-b border-white/[0.08] px-6 sm:px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2">
            <AkiraLogo className="h-6 w-auto" />
            <span className="text-xs font-bold text-[#e8a46e] font-mono ml-1 px-2 py-0.5 rounded-full bg-[#c47c3e]/15 border border-[#c47c3e]/30">ADMIN</span>
          </Link>
          <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-white/[0.04] text-white/60 text-xs border border-white/[0.08]">
            Super-Admin Control Plane
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-medium transition"
          >
            <Store className="w-3.5 h-3.5 text-[#e8a46e]" />
            <span>Vue Marchand</span>
          </Link>

          <button
            onClick={() => setIsAdmin(false)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-white/50 hover:text-white text-xs font-medium transition"
            title="Quitter le mode Administrateur"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Quitter</span>
          </button>
        </div>
      </header>

      {/* Subnav Modules */}
      <div className="bg-[#07080c] border-b border-white/[0.06] px-6 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none">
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
                  ? 'bg-gradient-to-r from-[#d89052] to-[#c47c3e] text-white font-semibold shadow-md shadow-[#c47c3e]/20' 
                  : 'text-white/60 hover:text-white hover:bg-white/[0.05]'}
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
