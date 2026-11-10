import {
  LayoutDashboard, ShoppingCart, PhoneCall, RotateCcw, ShieldCheck, Users, Package, Boxes, Store,
  MessageCircle, ShoppingBag, Megaphone, Truck, Send, Printer, MapPinned, Map, Wallet, CreditCard,
  UsersRound, Settings, Sparkles,
} from 'lucide-react';

/** Single source of truth for the merchant app navigation (sidebar + command palette). */
export const getAppNav = (L) => [
  {
    title: L('Pilotage', 'Overview', 'القيادة'),
    items: [
      { label: L('Tableau de bord', 'Dashboard', 'لوحة التحكم'), path: '/dashboard', icon: LayoutDashboard, end: true },
      { label: L('Assistant IA', 'AI assistant', 'المساعد الذكي'), path: '/dashboard/ai', icon: Sparkles, badge: 'IA' },
    ],
  },
  {
    title: L('Commandes', 'Orders', 'الطلبيات'),
    items: [
      { label: L('Commandes COD', 'COD orders', 'طلبيات الدفع عند الاستلام'), path: '/dashboard/orders', icon: ShoppingCart },
      { label: L("File d'appel", 'Call queue', 'قائمة الاتصال'), path: '/dashboard/confirmation', icon: PhoneCall, count: 'pending' },
      { label: L('Centre de retours', 'Returns center', 'مركز المرتجعات'), path: '/dashboard/returns', icon: RotateCcw, count: 'returned' },
      { label: L('Clients', 'Customers', 'الزبائن'), path: '/dashboard/customers', icon: Users },
    ],
  },
  {
    title: L('Protection', 'Protection', 'الحماية'),
    items: [
      { label: L('Anti-retour', 'Anti-return', 'مكافحة المرتجعات'), path: '/dashboard/antiretour', icon: ShieldCheck },
      { label: L('WhatsApp', 'WhatsApp', 'واتساب'), path: '/dashboard/whatsapp', icon: MessageCircle },
      { label: L('Paniers abandonnés', 'Abandoned carts', 'السلات المتروكة'), path: '/dashboard/marketing/recovery', icon: ShoppingBag },
      { label: L('Campagnes', 'Campaigns', 'الحملات'), path: '/dashboard/campaigns', icon: Megaphone },
    ],
  },
  {
    title: L('Logistique', 'Logistics', 'اللوجستيك'),
    items: [
      { label: L('Transporteurs', 'Couriers', 'شركات التوصيل'), path: '/dashboard/couriers', icon: Truck },
      { label: L('Expéditions', 'Shipments', 'الشحنات'), path: '/dashboard/shipments', icon: Send },
      { label: L('Bordereaux', 'Labels', 'البوالص'), path: '/dashboard/labels', icon: Printer },
      { label: L('Suivi', 'Tracking', 'التتبع'), path: '/dashboard/tracking', icon: MapPinned },
      { label: L('Wilayas', 'Wilayas', 'الولايات'), path: '/dashboard/analytics/locations', icon: Map },
    ],
  },
  {
    title: L('Catalogue', 'Catalog', 'الكتالوج'),
    items: [
      { label: L('Produits', 'Products', 'المنتجات'), path: '/dashboard/products', icon: Package },
      { label: L('Stock', 'Inventory', 'المخزون'), path: '/dashboard/inventory', icon: Boxes },
      { label: L('Ma boutique', 'My storefront', 'متجري'), path: '/dashboard/storefront', icon: Store },
    ],
  },
  {
    title: L('Entreprise', 'Business', 'المؤسسة'),
    items: [
      { label: L('Finances', 'Finance', 'المالية'), path: '/dashboard/finance', icon: Wallet },
      { label: L('Abonnement', 'Billing', 'الاشتراك'), path: '/dashboard/billing', icon: CreditCard },
      { label: L('Équipe', 'Team', 'الفريق'), path: '/dashboard/team', icon: UsersRound },
      { label: L('Paramètres', 'Settings', 'الإعدادات'), path: '/dashboard/settings', icon: Settings },
    ],
  },
];
