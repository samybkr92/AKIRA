import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { 
  Menu, 
  Bell, 
  Store, 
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
          className="lg:hidden p-2 text-white/60 hover:text-white border border-white/15"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="hidden sm:flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#c47c3e] animate-pulse" />
          <span className="text-white font-bold">{user.businessName}</span>
          <span className="text-white/30">/</span>
          <span className="text-[#c47c3e] font-bold uppercase">{currentPlan.name} V4.0</span>
        </div>
      </div>

      {/* Right: Metrics & Actions */}
      <div className="flex items-center gap-3">
        
        {/* Usage Telemetry Bar */}
        <div className="hidden md:flex items-center gap-3 px-3 py-1 bg-black border border-white/15 text-[10px]">
          <div>
            <span className="text-white/40">CDES : </span>
            <span className="text-white font-bold tabular-nums">{usage.ordersUsed}</span>
            <span className="text-white/40">/{currentPlan.orderLimit}</span>
          </div>
          <span className="text-white/20">|</span>
          <div>
            <span className="text-white/40">WA : </span>
            <span className="text-[#c47c3e] font-bold tabular-nums">{usage.whatsappUsed}</span>
            <span className="text-white/40">/{currentPlan.whatsappLimit}</span>
          </div>
        </div>

        {/* Storefront Link */}
        <Link
          to={`/store/${user.storeSlug}`}
          target="_blank"
          className="flex items-center gap-1.5 px-3 py-1 bg-white/5 hover:bg-white/10 text-white border border-white/15 transition text-[11px]"
        >
          <Store className="w-3.5 h-3.5 text-[#c47c3e]" />
          <span className="hidden sm:inline">Storefront</span>
          <ArrowUpRight className="w-3 h-3 text-white/40" />
        </Link>

        {/* Admin Toggle */}
        <button
          onClick={() => setIsAdmin(!isAdmin)}
          className={`px-2 py-1 text-[10px] font-bold border transition ${
            isAdmin 
              ? 'bg-amber-400 text-black border-amber-400' 
              : 'text-white/60 hover:text-white border-white/15'
          }`}
        >
          {isAdmin ? '[ADMIN ON]' : '[ADMIN]'}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
            className="p-1.5 text-white/60 hover:text-white border border-white/15 relative"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#c47c3e]" />
            )}
          </button>

          {notifDropdownOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-black border border-white/20 shadow-2xl p-3 space-y-2 z-50">
              <div className="flex justify-between items-center border-b border-white/10 pb-2 text-[10px] text-white/50 uppercase">
                <span>NOTIFICATIONS COD</span>
                <button onClick={() => setNotifDropdownOpen(false)}>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="space-y-1.5 max-h-60 overflow-y-auto">
                {notifications.slice(0, 4).map((n) => (
                  <div key={n.id} className="p-2 bg-white/5 border border-white/10 text-[10px] space-y-1">
                    <div className="text-white font-bold">{n.title}</div>
                    <div className="text-white/60 text-[9px]">{n.message}</div>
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
