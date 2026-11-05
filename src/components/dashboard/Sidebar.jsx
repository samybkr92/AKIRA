import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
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
  LogOut,
  ExternalLink
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
  const { user, currentPlan } = useAkira();

  const navigationSections = [
    {
      title: "OVERVIEW",
      items: [
        { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard }
      ]
    },
    {
      title: "COMMERCE",
      items: [
        { label: "Commandes COD", path: "/dashboard/orders", icon: ShoppingCart },
        { label: "Catalogue SKUs", path: "/dashboard/products", icon: Package },
        { label: "Inventaire & Quarantaine", path: "/dashboard/inventory", icon: Boxes, badge: "F3" },
        { label: "Base Acheteurs", path: "/dashboard/customers", icon: Users },
        { label: "Storefront Boutique", path: "/dashboard/storefront", icon: Store }
      ]
    },
    {
      title: "INTELLIGENCE",
      items: [
        { label: "Anti-Retour Scoring", path: "/dashboard/antiretour", icon: ShieldCheck },
        { label: "Assistant IA Marchand", path: "/dashboard/ai", icon: Bot, badge: "F5" },
        { label: "Wilaya Intelligence 58", path: "/dashboard/analytics/locations", icon: MapPin, badge: "F2" },
        { label: "Analytics Global", path: "/dashboard/analytics", icon: BarChart3 }
      ]
    },
    {
      title: "AUTOMATION",
      items: [
        { label: "WhatsApp COD", path: "/dashboard/whatsapp", icon: MessageSquare },
        { label: "Paniers Abandonnés", path: "/dashboard/marketing/recovery", icon: RotateCcw, badge: "F1" },
        { label: "Campagnes", path: "/dashboard/campaigns", icon: Megaphone }
      ]
    },
    {
      title: "LOGISTICS",
      items: [
        { label: "Expéditions en Transit", path: "/dashboard/shipments", icon: Truck },
        { label: "Yalidine & ZR Express", path: "/dashboard/couriers", icon: Building },
        { label: "Bordereaux d'Envoi", path: "/dashboard/labels", icon: Tag },
        { label: "Suivi des Colis", path: "/dashboard/tracking", icon: Search }
      ]
    },
    {
      title: "BUSINESS",
      items: [
        { label: "Rapports Financiers", path: "/dashboard/finance", icon: DollarSign },
        { label: "Facturation & Chargily", path: "/dashboard/billing", icon: CreditCard, badge: "F4" },
        { label: "Mon Forfait SaaS", path: "/dashboard/subscription", icon: ShieldCheck },
        { label: "Équipe & Collaborateurs", path: "/dashboard/team", icon: UserCheck }
      ]
    },
    {
      title: "SETTINGS",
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
          className="fixed inset-0 z-40 bg-black/80 lg:hidden backdrop-blur-sm"
        />
      )}

      <aside className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-[#070709] border-r border-white/10 flex flex-col font-mono text-xs transition-transform duration-300 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-white/10 flex items-center justify-between">
          <Link to="/" className="flex items-baseline gap-1.5 select-none">
            <span className="font-display font-black text-2xl tracking-[-0.07em] lowercase text-white">
              akira<span className="text-[#0044FF]">.</span>
            </span>
            <span className="text-[9px] uppercase tracking-widest text-[#6E6E73]">
              V4.0
            </span>
          </Link>

          <span className="px-2 py-0.5 rounded text-[9px] uppercase bg-[#0044FF]/20 text-[#00D2FF] font-bold border border-[#0044FF]/40">
            {currentPlan.name}
          </span>
        </div>

        {/* Store Identifier */}
        <div className="p-3 border-b border-white/5 bg-black/40">
          <div className="p-2.5 rounded-xl bg-[#0B0B0F] border border-white/10 flex items-center justify-between">
            <div className="truncate">
              <div className="text-xs font-bold text-white font-sans truncate">{user.businessName}</div>
              <div className="text-[9px] text-[#6E6E73] truncate">
                akira-dz.com/store/{user.storeSlug}
              </div>
            </div>
            <Link 
              to={`/store/${user.storeSlug}`} 
              target="_blank"
              className="p-1 text-[#6E6E73] hover:text-[#0044FF] transition"
              title="Ouvrir le storefront client"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {navigationSections.map((sec, idx) => (
            <div key={idx} className="space-y-1">
              <div className="px-2 text-[9px] tracking-widest text-[#6E6E73] uppercase font-bold">
                {sec.title}
              </div>
              <div className="space-y-0.5">
                {sec.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/dashboard'}
                      onClick={() => { if (window.innerWidth < 1024) onClose(); }}
                      className={({ isActive }) => `
                        flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-all
                        ${isActive 
                          ? 'bg-[#0044FF] text-white font-bold shadow-[0_0_15px_-3px_rgba(0,68,255,0.6)]' 
                          : 'text-[#A1A1A6] hover:text-white hover:bg-white/5'}
                      `}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase bg-black text-[#00D2FF] border border-[#0044FF]/40">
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

        {/* User profile footer */}
        <div className="p-3 border-t border-white/10 bg-black">
          <div className="flex items-center justify-between p-2 rounded-xl bg-[#0B0B0F] border border-white/5">
            <div className="truncate">
              <div className="text-xs font-bold text-white font-sans truncate">{user.name}</div>
              <div className="text-[10px] text-[#6E6E73] truncate">{user.email}</div>
            </div>
            <Link
              to="/login"
              className="p-1.5 text-[#6E6E73] hover:text-rose-400 transition"
              title="Déconnexion"
            >
              <LogOut className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </aside>
    </>
  );
}
