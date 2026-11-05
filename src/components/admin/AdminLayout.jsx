import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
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
  Store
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
    <div className="min-h-screen bg-[#06070a] text-akira-text-primary flex flex-col font-mono text-xs">
      
      {/* Top Admin Bar */}
      <header className="h-16 bg-[#0a0d15] border-b border-amber-500/30 px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500 p-0.5 flex items-center justify-center text-black font-black font-display text-base">
              A
            </div>
            <span className="font-display font-black text-xl text-white">akira<span className="text-amber-400">.admin</span></span>
          </Link>
          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold uppercase border border-amber-500/30 text-[10px]">
            Platform Owner Control Center
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/dashboard"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-akira-card border border-white/10 hover:border-akira-blue text-white transition"
          >
            <Store className="w-3.5 h-3.5 text-akira-cyan" />
            <span>Vue Marchand (Mohamed)</span>
          </Link>

          <button
            onClick={() => setIsAdmin(false)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-akira-text-muted hover:text-white transition"
            title="Quitter le mode Administrateur"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Quitter Admin</span>
          </button>
        </div>
      </header>

      {/* Subnav Modules */}
      <div className="bg-[#080a10] border-b border-white/10 px-6 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {adminNav.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              className={({ isActive }) => `
                flex items-center gap-2 px-4 py-3 border-b-2 font-semibold transition shrink-0
                ${isActive 
                  ? 'border-amber-400 text-amber-300 bg-amber-500/5' 
                  : 'border-transparent text-akira-text-muted hover:text-white hover:border-white/20'}
              `}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Main Admin View */}
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto space-y-8 font-sans">
        <Outlet />
      </main>

    </div>
  );
}

