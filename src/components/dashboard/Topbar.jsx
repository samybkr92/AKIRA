import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { 
  Menu, 
  Bell, 
  Store, 
  X, 
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';

export default function Topbar({ onToggleSidebar }) {
  const { user, usage, currentPlan, notifications, isAdmin, setIsAdmin } = useAkira();
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 h-20 bg-[#0a0806]/85 border-b border-[#e6b98d]/10 backdrop-blur-xl px-5 sm:px-8 flex items-center justify-between font-sans">
      
      {/* Left: Mobile Trigger & Context */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-xl text-[#ded2be] hover:text-[#fbf7f0] bg-[#18120c] border border-[#e6b98d]/10"
          aria-label="Ouvrir le menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18120c] border border-[#e6b98d]/10 text-xs">
            <span className="w-2 h-2 rounded-full bg-[#804d2a] animate-pulse" />
            <span className="text-[#fbf7f0] font-semibold">{user.businessName}</span>
            <span className="text-[#ded2be]/30">•</span>
            <span className="text-[#c8864e] font-bold uppercase tracking-wider text-[11px]">{currentPlan.name}</span>
          </div>
        </div>
      </div>

      {/* Right: Metrics & Actions */}
      <div className="flex items-center gap-3 sm:gap-4">
        
        {/* Usage Telemetry Pill */}
        <div className="hidden md:flex items-center gap-4 px-4 py-2 rounded-full bg-[#18120c] border border-[#e6b98d]/10 text-xs text-[#ded2be]">
          <div className="flex items-center gap-1.5">
            <span className="text-[#a69580] uppercase text-[10px] font-bold tracking-wider">Commandes</span>
            <span className="text-[#fbf7f0] font-semibold font-mono">{usage.ordersUsed}</span>
            <span className="text-[#a69580] font-mono">/{currentPlan.orderLimit}</span>
          </div>
          <span className="text-[#e6b98d]/20">|</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[#a69580] uppercase text-[10px] font-bold tracking-wider">WhatsApp</span>
            <span className="text-[#c8864e] font-bold font-mono">{usage.whatsappUsed}</span>
            <span className="text-[#a69580] font-mono">/{currentPlan.whatsappLimit}</span>
          </div>
        </div>

        {/* Storefront Link Pill */}
        <Link
          to={`/store/${user.storeSlug}`}
          target="_blank"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#18120c] hover:bg-[#221810] text-[#fbf7f0] border border-[#e6b98d]/12 transition text-xs font-semibold shadow-sm"
        >
          <Store className="w-3.5 h-3.5 text-[#c8864e]" />
          <span className="hidden sm:inline">Storefront</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#a69580]" />
        </Link>

        {/* Admin Switcher Pill */}
        <button
          onClick={() => setIsAdmin(!isAdmin)}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
            isAdmin 
              ? 'bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] border-[#c8864e]/30 shadow-md shadow-[#804d2a]/30' 
              : 'text-[#ded2be] hover:text-[#fbf7f0] bg-[#18120c] border-[#e6b98d]/10'
          }`}
        >
          {isAdmin ? 'Admin Actif' : 'Mode Admin'}
        </button>

        {/* Notifications Button */}
        <div className="relative">
          <button
            onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
            className="p-2.5 rounded-full text-[#ded2be] hover:text-[#fbf7f0] bg-[#18120c] hover:bg-[#221810] border border-[#e6b98d]/10 relative transition"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#804d2a] ring-2 ring-[#0a0806]" />
            )}
          </button>

          {notifDropdownOpen && (
            <div className="absolute right-0 mt-3 w-84 sm:w-96 bg-[#16110c] border border-[#e6b98d]/14 rounded-2xl shadow-2xl p-4 space-y-3 z-50 backdrop-blur-2xl text-[#fbf7f0]">
              <div className="flex justify-between items-center border-b border-white/[0.08] pb-3 text-xs">
                <span className="font-bold text-white uppercase tracking-wider text-[11px]">Notifications Activité</span>
                <button onClick={() => setNotifDropdownOpen(false)} className="text-white/50 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {notifications.slice(0, 5).map((n) => (
                  <div key={n.id} className="p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] transition text-xs space-y-1">
                    <div className="flex justify-between text-white/50 text-[10px]">
                      <span className="font-semibold text-white/80">{n.title}</span>
                      <span>{n.time}</span>
                    </div>
                    <p className="text-white/70 text-xs leading-relaxed">{n.message}</p>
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
