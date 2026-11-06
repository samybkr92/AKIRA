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
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
  const { user, currentPlan } = useAkira();

  const navigationSections = [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard }
      ]
    },
    {
      title: "Commerce",
      items: [
        { label: "Commandes COD", path: "/dashboard/orders", icon: ShoppingCart },
        { label: "Catalogue SKUs", path: "/dashboard/products", icon: Package },
        { label: "Inventaire & Stock", path: "/dashboard/inventory", icon: Boxes },
        { label: "Base Acheteurs", path: "/dashboard/customers", icon: Users },
        { label: "Boutique en Ligne", path: "/dashboard/storefront", icon: Store }
      ]
    },
    {
      title: "Intelligence",
      items: [
        { label: "Anti-Retour Scoring", path: "/dashboard/antiretour", icon: ShieldCheck, badge: "AI" },
        { label: "Assistant IA Marchand", path: "/dashboard/ai", icon: Bot },
        { label: "Wilaya Intelligence 58", path: "/dashboard/analytics/locations", icon: MapPin },
        { label: "Analytics Global", path: "/dashboard/analytics/global", icon: BarChart3 }
      ]
    },
    {
      title: "Automation",
      items: [
        { label: "WhatsApp COD", path: "/dashboard/whatsapp", icon: MessageSquare },
        { label: "Paniers Abandonnés", path: "/dashboard/marketing/recovery", icon: RotateCcw, badge: "Smart" },
        { label: "Campagnes Promo", path: "/dashboard/campaigns", icon: Megaphone }
      ]
    },
    {
      title: "Logistique",
      items: [
        { label: "Expéditions en Transit", path: "/dashboard/shipments", icon: Truck },
        { label: "Yalidine & ZR Express", path: "/dashboard/couriers", icon: Building },
        { label: "Bordereaux d'Envoi", path: "/dashboard/labels", icon: Tag },
        { label: "Suivi des Colis", path: "/dashboard/tracking", icon: Search }
      ]
    },
    {
      title: "Finances & Équipe",
      items: [
        { label: "Rapports Financiers", path: "/dashboard/finance", icon: DollarSign },
        { label: "Facturation & Chargily", path: "/dashboard/billing", icon: CreditCard },
        { label: "Mon Forfait SaaS", path: "/dashboard/subscription", icon: Sparkles },
        { label: "Équipe & Collaborateurs", path: "/dashboard/team", icon: UserCheck }
      ]
    },
    {
      title: "Configuration",
      items: [
        { label: "Paramètres Boutique", path: "/dashboard/settings/store", icon: Settings },
        { label: "Intégrations & APIs", path: "/dashboard/settings/integrations", icon: Plug },
        { label: "Notifications", path: "/dashboard/settings/notifications", icon: Bell },
        { label: "Sécurité & Accès", path: "/dashboard/settings/security", icon: Lock },
        { label: "Clés d'API", path: "/dashboard/settings/api-keys", icon: Key }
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

      <aside className={`fixed top-0 bottom-0 left-0 z-40 w-72 bg-[#090b10]/95 backdrop-blur-2xl border-r border-white/[0.08] flex flex-col font-sans transition-transform duration-300 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        
        {/* Brand Header */}
        <div className="h-20 px-6 border-b border-white/[0.08] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 select-none group">
            <AkiraLogo size={28} />
          </Link>

          <span className="px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded-full bg-[#c47c3e]/15 text-[#d89052] border border-[#c47c3e]/30">
            {currentPlan.name}
          </span>
        </div>

        {/* Store Identifier Pill Card */}
        <div className="p-4 border-b border-white/[0.06]">
          <div className="p-3 bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.08] rounded-2xl flex items-center justify-between transition-colors">
            <div className="truncate mr-2">
              <div className="text-xs font-bold text-white truncate font-sans">{user.businessName}</div>
              <div className="text-[11px] text-white/50 truncate flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                store/{user.storeSlug}
              </div>
            </div>
            <Link 
              to={`/store/${user.storeSlug}`} 
              target="_blank"
              className="p-2 rounded-xl bg-white/[0.05] text-white/60 hover:text-white hover:bg-[#c47c3e] transition"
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
              <div className="px-3 text-[11px] font-bold tracking-wider text-white/40 uppercase">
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
                          ? 'bg-gradient-to-r from-[#d89052] to-[#c47c3e] text-white font-semibold shadow-md shadow-[#c47c3e]/25' 
                          : 'text-[#9aa0ac] hover:text-white hover:bg-white/[0.06]'}
                      `}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="px-2 py-0.5 text-[9px] font-bold rounded-full bg-white/10 text-white border border-white/10">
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
        <div className="p-4 border-t border-white/[0.08] bg-[#07080c] flex items-center justify-between text-xs text-white/50">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-white/80">COD 58 Wilayas</span>
          </div>
          <span className="text-[11px] font-semibold text-emerald-400">Actif</span>
        </div>

      </aside>
    </>
  );
}
