import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from '../common/AkiraLogo';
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
  MessageSquare,
  Sparkles
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
  const { user, currentPlan, t, language } = useAkira();
  const isAr = language === 'ar';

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
      title: isAr ? 'التجارة والمبيعات' : 'Ventes & Produits',
      items: [
        { 
          label: isAr ? 'طلبيات الدفع عند الاستلام' : 'Commandes COD', 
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

      {/* Bigger, more spacious sidebar (w-[340px]) */}
      <aside className={`fixed top-0 bottom-0 start-0 z-40 w-[340px] bg-[#0e0a07]/98 backdrop-blur-2xl border-e border-[rgba(230,185,141,0.14)] flex flex-col font-sans transition-transform duration-300 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        
        {/* Brand Header */}
        <div className="h-22 px-7 border-b border-[rgba(230,185,141,0.12)] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 select-none group">
            <AkiraLogo size={32} tag="PRO" />
          </Link>

          <span className="px-3 py-1 text-xs uppercase font-bold tracking-wider rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/40">
            {currentPlan.name}
          </span>
        </div>

        {/* Store Identifier Pill Card */}
        <div className="p-5 border-b border-[rgba(230,185,141,0.1)]">
          <div className="p-4 bg-[#18120c] hover:bg-[#221810] border border-[rgba(230,185,141,0.14)] hover:border-[#804d2a]/50 rounded-2xl flex items-center justify-between transition-colors">
            <div className="truncate mr-2">
              <div className="text-sm font-bold text-[#fbf7f0] truncate" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {user.businessName}
              </div>
              <div className="text-xs text-[#ded2be]/70 truncate flex items-center gap-1.5 mt-1 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                store/{user.storeSlug}
              </div>
            </div>
            <Link 
              to={`/store/${user.storeSlug}`} 
              target="_blank"
              className="p-2.5 rounded-xl bg-white/[0.05] text-[#ded2be] hover:text-[#fbf7f0] hover:bg-[#804d2a] transition cursor-pointer"
              title="Ouvrir la boutique"
            >
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Navigation Items (Bigger, cleaner, more spacious) */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-7 scrollbar-thin">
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
                        flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200
                        ${isActive 
                          ? 'bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] shadow-md shadow-[#804d2a]/30 border border-[#c8864e]/40' 
                          : 'text-[#ded2be]/80 hover:text-[#fbf7f0] hover:bg-[#201710]/80'}
                      `}
                    >
                      <div className="flex items-center gap-3.5 truncate">
                        <Icon className="w-5 h-5 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-[#241a12] text-[#c8864e] border border-[#804d2a]/40">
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

        {/* Bottom System Status */}
        <div className="p-5 border-t border-[rgba(230,185,141,0.12)] bg-[#0a0705] flex items-center justify-between text-xs text-[#ded2be]">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-[#fbf7f0]">Réseau 58 Wilayas</span>
          </div>
          <span className="text-xs font-bold text-emerald-400">Opérationnel</span>
        </div>

      </aside>
    </>
  );
}
