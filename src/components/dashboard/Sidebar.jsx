import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from '../common/AkiraLogo';
import { 
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Users,
  Store,
  ShieldCheck,
  Bot,
  MapPin,
  BarChart3,
  MessageSquare,
  RotateCcw,
  Megaphone,
  Truck,
  Building,
  Tag,
  Search,
  DollarSign,
  CreditCard,
  UserCheck,
  Settings,
  Plug,
  Bell,
  Lock,
  Key,
  ExternalLink,
  Sparkles
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
  const { user, currentPlan, t } = useAkira();

  const navigationSections = [
    {
      title: t('menu.overview', 'Overview'),
      items: [
        { label: t('menu.overview', 'Dashboard'), path: '/dashboard', icon: LayoutDashboard }
      ]
    },
    {
      title: t('menu.products', 'Commerce'),
      items: [
        { label: t('menu.orders', 'Commandes COD'), path: '/dashboard/orders', icon: ShoppingCart },
        { label: t('menu.products', 'Catalogue SKUs'), path: '/dashboard/products', icon: Package },
        { label: t('menu.inventory', 'Inventaire & Stock'), path: '/dashboard/inventory', icon: Boxes },
        { label: t('menu.customers', 'Base Acheteurs'), path: '/dashboard/customers', icon: Users },
        { label: t('menu.storefront', 'Boutique en Ligne'), path: '/dashboard/storefront', icon: Store }
      ]
    },
    {
      title: t('menu.antiretour', 'Intelligence'),
      items: [
        { label: t('menu.antiretour', 'Anti-Retour Scoring'), path: '/dashboard/antiretour', icon: ShieldCheck, badge: "AI" },
        { label: t('menu.ai', 'Assistant IA Marchand'), path: '/dashboard/ai', icon: Bot },
        { label: t('menu.wilayas', 'Wilaya Intelligence 58'), path: '/dashboard/analytics/locations', icon: MapPin }
      ]
    },
    {
      title: t('menu.whatsapp', 'Automation'),
      items: [
        { label: t('menu.whatsapp', 'WhatsApp COD'), path: '/dashboard/whatsapp', icon: MessageSquare },
        { label: t('menu.recovery', 'Paniers Abandonnés'), path: '/dashboard/marketing/recovery', icon: RotateCcw, badge: "Smart" },
        { label: t('menu.campaigns', 'Campagnes Promo'), path: '/dashboard/campaigns', icon: Megaphone }
      ]
    },
    {
      title: t('menu.shipments', 'Logistique'),
      items: [
        { label: t('menu.shipments', 'Expéditions en Transit'), path: '/dashboard/shipments', icon: Truck },
        { label: t('menu.couriers', 'Yalidine & ZR Express'), path: '/dashboard/couriers', icon: Building },
        { label: t('menu.labels', "Bordereaux d'Envoi"), path: '/dashboard/labels', icon: Tag },
        { label: t('menu.tracking', 'Suivi des Colis'), path: '/dashboard/tracking', icon: Search }
      ]
    },
    {
      title: t('menu.finance', 'Finances & Équipe'),
      items: [
        { label: t('menu.finance', 'Rapports Financiers'), path: '/dashboard/finance', icon: DollarSign },
        { label: t('menu.billing', 'Facturation & Chargily'), path: '/dashboard/billing', icon: CreditCard },
        { label: t('menu.team', 'Équipe & Collaborateurs'), path: '/dashboard/team', icon: UserCheck }
      ]
    },
    {
      title: t('menu.settings', 'Configuration'),
      items: [
        { label: t('menu.settings', 'Paramètres Boutique'), path: '/dashboard/settings', icon: Settings }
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

      <aside className={`fixed top-0 bottom-0 start-0 z-40 w-72 bg-[#0e0a07]/95 backdrop-blur-2xl border-e border-[rgba(230,185,141,0.12)] flex flex-col font-sans transition-transform duration-300 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        
        {/* Brand Header */}
        <div className="h-20 px-6 border-b border-[rgba(230,185,141,0.12)] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 select-none group">
            <AkiraLogo size={28} tag="PRO" />
          </Link>

          <span className="px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/40">
            {currentPlan.name}
          </span>
        </div>

        {/* Store Identifier Pill Card */}
        <div className="p-4 border-b border-[rgba(230,185,141,0.1)]">
          <div className="p-3 bg-[#18120c] hover:bg-[#221810] border border-[rgba(230,185,141,0.12)] hover:border-[#804d2a]/40 rounded-2xl flex items-center justify-between transition-colors">
            <div className="truncate mr-2">
              <div className="text-xs font-bold text-[#fbf7f0] truncate font-sans">{user.businessName}</div>
              <div className="text-[11px] text-[#ded2be]/60 truncate flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                store/{user.storeSlug}
              </div>
            </div>
            <Link 
              to={`/store/${user.storeSlug}`} 
              target="_blank"
              className="p-2 rounded-xl bg-white/[0.04] text-[#ded2be]/70 hover:text-[#fbf7f0] hover:bg-[#804d2a] transition"
              title="Ouvrir le storefront client"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin">
          {navigationSections.map((sec, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="px-3 text-[11px] font-bold tracking-wider text-[#a69580] uppercase">
                {sec.title}
              </div>
              <div className="space-y-1">
                {sec.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/dashboard'}
                      onClick={() => { if (window.innerWidth < 1024) onClose(); }}
                      className={({ isActive }) => `
                        flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200
                        ${isActive 
                          ? 'bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] font-semibold shadow-md shadow-[#804d2a]/30 border border-[#c8864e]/30' 
                          : 'text-[#ded2be]/70 hover:text-[#fbf7f0] hover:bg-[#201710]/70'}
                      `}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="px-2 py-0.5 text-[9px] font-bold rounded-full bg-[#241a12] text-[#c8864e] border border-[#804d2a]/30">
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
        <div className="p-4 border-t border-[rgba(230,185,141,0.12)] bg-[#0a0705] flex items-center justify-between text-xs text-[#ded2be]/60">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-[#fbf7f0]/80">COD 58 Wilayas</span>
          </div>
          <span className="text-[11px] font-semibold text-emerald-400">Actif</span>
        </div>

      </aside>
    </>
  );
}