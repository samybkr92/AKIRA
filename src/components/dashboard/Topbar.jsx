import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { 
  Menu, 
  Bell, 
  Store, 
  X, 
  ArrowUpRight,
  Sun,
  Moon,
  Globe
} from 'lucide-react';

export default function Topbar({ onToggleSidebar }) {
  const { user, usage, currentPlan, notifications, isAdmin, setIsAdmin, theme, toggleTheme, language, setLanguage, t } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 h-20 bg-[#0a0806]/90 border-b border-[rgba(230,185,141,0.14)] backdrop-blur-xl px-5 sm:px-8 flex items-center justify-between font-sans">
      
      {/* Left: Mobile Trigger & Context */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-xl text-[#ded2be] hover:text-[#fbf7f0] bg-[#18120c] border border-[rgba(230,185,141,0.15)]"
          aria-label={isAr ? "فتح القائمة" : "Ouvrir le menu"}
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18120c] border border-[rgba(230,185,141,0.15)] text-xs">
            <span className="w-2 h-2 rounded-full bg-[#804d2a] animate-pulse" />
            <span className="text-[#fbf7f0] font-semibold">{user.businessName}</span>
            <span className="text-[#ded2be]/30">•</span>
            <span className="text-[#c8864e] font-bold uppercase tracking-wider text-[11px]">{currentPlan.name}</span>
          </div>
        </div>
      </div>

      {/* Right: Metrics & Actions */}
      <div className="flex items-center gap-2 sm:gap-3.5">
        
        {/* Language Switcher */}
        <div className="flex items-center gap-0.5 bg-[#18120c] border border-[rgba(230,185,141,0.18)] rounded-full p-1 text-xs shadow-sm">
          <Globe className="w-3.5 h-3.5 text-[#c8864e] ml-1.5 hidden sm:inline" />
          <button
            onClick={() => setLanguage('fr')}
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
              language === 'fr' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            FR
          </button>
          <button
            onClick={() => setLanguage('ar')}
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
              language === 'ar' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            عربي
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
              language === 'en' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            EN
          </button>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? (isAr ? 'الوضع الفاتح' : 'Mode Clair') : (isAr ? 'الوضع الداكن' : 'Mode Sombre')}
          className="w-8 h-8 rounded-full bg-[#18120c] hover:bg-[#221810] border border-[rgba(230,185,141,0.15)] flex items-center justify-center text-[#c8864e] transition cursor-pointer shrink-0"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Usage Telemetry Pill */}
        <div className="hidden lg:flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-[#18120c] border border-[rgba(230,185,141,0.15)] text-xs text-[#ded2be]">
          <div className="flex items-center gap-1.5">
            <span className="text-[#a69580] uppercase text-[10px] font-bold tracking-wider">{isAr ? 'الطلبات' : 'COD'}</span>
            <span className="text-[#fbf7f0] font-semibold font-mono">{usage.ordersUsed}</span>
            <span className="text-[#a69580] font-mono">/{currentPlan.orderLimit}</span>
          </div>
          <span className="text-[rgba(230,185,141,0.2)]">|</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[#a69580] uppercase text-[10px] font-bold tracking-wider">{isAr ? 'واتساب' : 'WA'}</span>
            <span className="text-[#c8864e] font-bold font-mono">{usage.whatsappUsed}</span>
            <span className="text-[#a69580] font-mono">/{currentPlan.whatsappLimit}</span>
          </div>
        </div>

        {/* Storefront Link Pill */}
        <Link
          to={`/store/${user.storeSlug}`}
          target="_blank"
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18120c] hover:bg-[#221810] text-[#fbf7f0] border border-[rgba(230,185,141,0.15)] transition text-xs font-semibold shadow-sm"
        >
          <Store className="w-3.5 h-3.5 text-[#c8864e]" />
          <span className="hidden sm:inline">{isAr ? 'متجر الزبائن' : isEn ? 'Demo Store' : 'Boutique Démo'}</span>
          <ArrowUpRight className="w-3 h-3 text-[#a69580] rtl:rotate-90" />
        </Link>

        {/* Admin Switcher Pill */}
        <button
          onClick={() => setIsAdmin(!isAdmin)}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
            isAdmin 
              ? 'bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] border-[#c8864e]/40 shadow-md shadow-[#804d2a]/30' 
              : 'text-[#ded2be] hover:text-[#fbf7f0] bg-[#18120c] border-[rgba(230,185,141,0.15)]'
          }`}
        >
          {isAdmin ? (isAr ? 'المدير' : isEn ? 'Owner' : 'Admin') : (isAr ? 'لوحة الإدارة' : isEn ? 'Admin Mode' : 'Mode Admin')}
        </button>

        {/* Notifications Button */}
        <div className="relative">
          <button
            onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
            className="p-2 rounded-full text-[#ded2be] hover:text-[#fbf7f0] bg-[#18120c] hover:bg-[#221810] border border-[rgba(230,185,141,0.15)] relative transition cursor-pointer"
            aria-label={isAr ? "الإشعارات" : "Notifications"}
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#c8864e] ring-2 ring-[#0a0806]" />
            )}
          </button>

          {notifDropdownOpen && (
            <div className="absolute right-0 rtl:right-auto rtl:left-0 mt-3 w-84 sm:w-96 bg-[#140f0b] border border-[rgba(230,185,141,0.2)] rounded-2xl shadow-2xl p-4 space-y-3 z-50 backdrop-blur-2xl text-[#fbf7f0]">
              <div className="flex justify-between items-center border-b border-[rgba(230,185,141,0.1)] pb-3 text-xs">
                <span className="font-bold text-[#fbf7f0] uppercase tracking-wider text-[11px]">{isAr ? 'إشعارات النشاط' : t('topbar.notifications', 'Notifications Activité')}</span>
                <button onClick={() => setNotifDropdownOpen(false)} className="text-[#a69580] hover:text-[#fbf7f0] cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto scrollbar-thin">
                {notifications.length === 0 ? (
                  <p className="text-xs text-[#a69580] text-center py-4">{isAr ? 'لا توجد إشعارات جديدة' : 'Aucune nouvelle notification.'}</p>
                ) : (
                  notifications.map((n) => (
                    <div key={n.id} className="p-3 rounded-xl bg-[#18120c] border border-[rgba(230,185,141,0.1)] text-xs space-y-1">
                      <div className="font-semibold text-[#fbf7f0]">{n.title}</div>
                      <div className="text-[11px] text-[#ded2be]/80">{n.message}</div>
                      <div className="text-[10px] text-[#a69580] font-mono pt-1">{n.time}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

      </div>

    </header>
  );
}
