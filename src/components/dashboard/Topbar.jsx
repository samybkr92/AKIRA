import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { 
  Menu, 
  Bell, 
  Store, 
  SlidersHorizontal, 
  X, 
  ArrowUpRight 
} from 'lucide-react';

export default function Topbar({ onToggleSidebar }) {
  const { user, usage, currentPlan, notifications, isAdmin, setIsAdmin } = useAkira();
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#050507]/95 border-b border-white/10 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between font-mono text-xs">
      
      {/* Left: Mobile Trigger & Context */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-xl text-[#A1A1A6] hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0044FF] animate-pulse" />
          <span className="text-white font-bold">{user.businessName}</span>
          <span className="text-[#6E6E73]">/</span>
          <span className="text-[#00D2FF] font-bold uppercase">{currentPlan.name} V4.0</span>
        </div>
      </div>

      {/* Right: Metrics & Actions */}
      <div className="flex items-center gap-3">
        
        {/* Usage Telemetry Pill */}
        <div className="hidden md:flex items-center gap-3 px-3 py-1.5 rounded-full bg-[#0A0A0E] border border-white/10 text-[11px]">
          <div>
            <span className="text-[#6E6E73]">CDES : </span>
            <span className="text-white font-bold">{usage.ordersUsed}</span>
            <span className="text-[#6E6E73]">/{currentPlan.orderLimit}</span>
          </div>
          <span className="text-white/20">|</span>
          <div>
            <span className="text-[#6E6E73]">WA : </span>
            <span className="text-[#0044FF] font-bold">{usage.whatsappUsed}</span>
            <span className="text-[#6E6E73]">/{currentPlan.whatsappLimit}</span>
          </div>
        </div>

        {/* Storefront Link */}
        <Link
          to={`/store/${user.storeSlug}`}
          target="_blank"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold transition"
        >
          <Store className="w-3.5 h-3.5 text-[#0044FF]" />
          <span className="hidden sm:inline">Storefront</span>
          <ArrowUpRight className="w-3 h-3" />
        </Link>

        {/* Admin Shortcut */}
        <button
          onClick={() => setIsAdmin(!isAdmin)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full uppercase tracking-wider font-bold transition ${
            isAdmin ? 'bg-amber-400 text-black' : 'bg-black text-[#A1A1A6] hover:text-white border border-white/10'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{isAdmin ? 'ADMIN ON' : 'ADMIN'}</span>
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
            className="p-2 rounded-xl text-[#A1A1A6] hover:text-white transition relative"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#0044FF]" />
            )}
          </button>

          {notifDropdownOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#09090D] border border-white/20 shadow-2xl p-4 z-50 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-bold text-white uppercase text-[11px]">Centre d'Alertes V4</span>
                <button onClick={() => setNotifDropdownOpen(false)} className="text-[#6E6E73] hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto space-y-2">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3 rounded-xl bg-black border border-white/5 space-y-1">
                    <div className="flex justify-between font-bold text-white text-[11px]">
                      <span>{n.title}</span>
                      <span className="text-[#6E6E73] text-[9px]">{n.time}</span>
                    </div>
                    <p className="text-[#A1A1A6] text-[11px] font-sans leading-relaxed">
                      {n.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

    </header>
  );
}
