import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from '../common/AkiraLogo';
import AkiraMascot from '../common/AkiraMascot';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  ShieldCheck, 
  Truck, 
  DollarSign, 
  Store, 
  Settings, 
  ExternalLink,
  Sparkles
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
  const { user, currentPlan, language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';

  const navigationSections = [
    {
      title: isAr ? 'الرئيسية' : 'Vue Générale',
      items: [
        { 
          label: isAr ? 'لوحة التحكم' : 'Tableau de Bord', 
          path: '/dashboard', 
          icon: LayoutDashboard 
        }
      ]
    },
    {
      title: isAr ? 'التجارة والمبيعات' : 'Ventes & Boutique',
      items: [
        { 
          label: isAr ? 'طلبيات الزبائن (COD)' : 'Commandes COD', 
          path: '/dashboard/orders', 
          icon: ShoppingCart 
        },
        { 
          label: isAr ? 'المنتجات والمخزون' : 'Catalogue & Stock', 
          path: '/dashboard/products', 
          icon: Package 
        },
        { 
          label: isAr ? 'متجري الإلكتروني' : 'Ma Boutique Publique', 
          path: '/dashboard/storefront', 
          icon: Store 
        }
      ]
    },
    {
      title: isAr ? 'الحماية واللوجستيك' : 'Protection & Envois',
      items: [
        { 
          label: isAr ? 'كشف الاحتيال وواتساب' : 'Anti-Retour & WhatsApp', 
          path: '/dashboard/antiretour', 
          icon: ShieldCheck, 
          badge: "IA" 
        },
        { 
          label: isAr ? 'يليدين وزر إكسبريس' : 'Yalidine & ZR Express', 
          path: '/dashboard/couriers', 
          icon: Truck 
        }
      ]
    },
    {
      title: isAr ? 'الأرباح والإعدادات' : 'Finances & Réglages',
      items: [
        { 
          label: isAr ? 'الأرباح والتحصيل DZD' : 'Finances & Rentabilité', 
          path: '/dashboard/finance', 
          icon: DollarSign 
        },
        { 
          label: isAr ? 'إعدادات المتجر' : 'Paramètres Boutique', 
          path: '/dashboard/settings', 
          icon: Settings 
        }
      ]
    }
  ];

  return (
    <>
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/80 lg:hidden backdrop-blur-md transition-opacity"
        />
      )}

      <aside className={`merchant-sidebar fixed top-0 bottom-0 start-0 z-40 w-[340px] bg-[#0e0a07]/98 backdrop-blur-2xl border-e border-[rgba(230,185,141,0.14)] flex flex-col font-sans ${
        isOpen ? 'mobile-open' : 'mobile-closed'
      }`}>
        
        {/* Brand Header */}
        <div className="h-20 px-6 border-b border-[rgba(230,185,141,0.12)] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 select-none group">
            <AkiraLogo size={32} tag="PRO" />
          </Link>

          <span className="px-3 py-1 text-[11px] uppercase font-bold tracking-wider rounded-full bg-[#804d2a]/25 text-[#e6b98d] border border-[#804d2a]/50 shadow-sm">
            {currentPlan.name}
          </span>
        </div>

        {/* Store Identifier Pill Card */}
        <div className="p-5 border-b border-[rgba(230,185,141,0.1)]">
          <div className="p-3.5 bg-[#18120c] hover:bg-[#221810] border border-[rgba(230,185,141,0.14)] hover:border-[#804d2a]/50 rounded-2xl flex items-center justify-between transition-all duration-200 shadow-sm">
            <div className="truncate mr-2 rtl:mr-0 rtl:ml-2">
              <div className="text-sm font-bold text-[#fbf7f0] truncate font-sans">{user.businessName}</div>
              <div className="text-xs text-[#ded2be]/70 truncate flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                <span>store/{user.storeSlug}</span>
              </div>
            </div>
            <Link 
              to={`/store/${user.storeSlug}`} 
              target="_blank"
              className="p-2.5 rounded-xl bg-white/[0.06] text-[#ded2be] hover:text-[#fbf7f0] hover:bg-[#804d2a] transition-all cursor-pointer shadow-sm shrink-0"
              title={isAr ? "فتح المتجر للزبائن" : "Ouvrir la boutique publique"}
            >
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Navigation Items (Bigger, cleaner, more spacious) */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-7 scrollbar-thin">
          {navigationSections.map((sec, idx) => (
            <div key={idx} className="space-y-2">
              <div className="px-4 text-xs font-bold tracking-wider text-[#a69580] uppercase">
                {sec.title}
              </div>
              <div className="space-y-1.5">
                {sec.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/dashboard'}
                      onClick={() => { if (window.innerWidth < 1024) onClose(); }}
                      className={({ isActive }) => `
                        flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-200
                        ${isActive 
                          ? 'bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] shadow-md shadow-[#804d2a]/30 border border-[#c8864e]/40 font-bold' 
                          : 'text-[#ded2be]/85 hover:text-[#fbf7f0] hover:bg-[#201710]/80'}
                      `}
                    >
                      <div className="flex items-center gap-3.5 truncate">
                        <Icon className="w-5 h-5 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-[#241a12] text-[#c8864e] border border-[#804d2a]/40 shadow-sm">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Mascot & System Status */}
        <div className="p-4 border-t border-[rgba(230,185,141,0.12)] bg-[#0a0705]">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.12)]">
            <div className="w-10 h-10 rounded-xl bg-[#1f150d] border border-[#c8864e]/40 flex items-center justify-center overflow-hidden shrink-0">
              <AkiraMascot size={38} pose="avatar" showSpeechBubble={false} interactive={false} />
            </div>
            <div className="truncate">
              <div className="text-xs font-bold text-[#fbf7f0]">
                {isAr ? 'أكيرا روبوت COD' : isEn ? 'Akira COD Copilot' : 'Akira Robot COD'}
              </div>
              <div className="text-[11px] text-emerald-400 flex items-center gap-1.5 mt-0.5 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>
                  {isAr ? 'الـ 58 ولاية متصلة' : isEn ? '58 Wilayas Connected' : '58 Wilayas Connectées'}
                </span>
              </div>
            </div>
          </div>
        </div>

      </aside>
    </>
  );
}
