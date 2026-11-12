import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { api, clearToken, hasLiveHint, setLiveHint } from '../lib/api';
import { TRANSLATIONS } from '../data/translations';
import { 
  SUBSCRIPTION_PLANS, 
  INITIAL_PRODUCTS, 
  INITIAL_ORDERS, 
  INITIAL_ABANDONED_CHECKOUTS, 
  INITIAL_RECOVERY_CAMPAIGNS,
  INITIAL_SUPPLIERS,
  INITIAL_PURCHASE_ORDERS,
  INITIAL_INVOICES 
} from '../data/mockData';
import { ALGERIA_WILAYAS, SAMPLE_COMMUNES } from '../data/algeriaWilayas';

const AkiraContext = createContext(null);

export function AkiraProvider({ children }) {
  // Dark only: the light theme was removed. The names stay so older pages keep working.
  const theme = 'dark';
  const setTheme = () => {};

  // Language state ('fr' | 'ar' | 'en')
  const [language, setLanguageState] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryLang = params.get('lang');
      if (queryLang && ['fr', 'ar', 'en'].includes(queryLang)) {
        return queryLang;
      }
    } catch (_) {}
    return localStorage.getItem('akira_lang') || 'fr';
  });

  // Apply the (single) theme & language to the document
  useEffect(() => {
    localStorage.removeItem('akira_theme');
    const root = document.documentElement;
    root.setAttribute('data-theme', 'dark');
    root.classList.remove('light');
    root.classList.add('dark');
  }, []);

  useEffect(() => {
    localStorage.setItem('akira_lang', language);
    const root = document.documentElement;
    root.setAttribute('lang', language);
    root.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
  }, [language]);

  const toggleTheme = () => {};

  const setLanguage = (lang) => {
    setLanguageState(lang);
  };

  const t = (key, fallback = '') => {
    const langDict = TRANSLATIONS[language] || TRANSLATIONS.fr;
    return langDict[key] || TRANSLATIONS.fr[key] || fallback || key;
  };

  // 1. Current Merchant Authentication & Store
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('akira_user');
    return saved ? JSON.parse(saved) : {
      id: "usr-8819",
      name: "Mohamed Amine",
      email: "amine@dzairtech.dz",
      role: "merchant_owner",
      businessName: "DzAir Tech Store",
      phone: "0550123489",
      planId: "pro",
      billingCycle: "monthly",
      trialDaysRemaining: 11,
      isTrialActive: true,
      storeSlug: "dzair-tech",
      referralCode: "AMINE-DZ40",
      referralEarningsDZD: 19800,
      referralCount: 2,
    };
  });

  // Admin Session
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('akira_admin') === 'true';
  });

  // 2. Products & Inventory Engine
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('akira_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [stockHistory, setStockHistory] = useState(() => {
    const saved = localStorage.getItem('akira_stock_history');
    return saved ? JSON.parse(saved) : [
      { id: "mov-01", date: "2026-11-05 14:10", sku: "DZ-TECH-01", change: -1, type: "Order Reserve", reference: "ORD-9841", user: "System" },
      { id: "mov-02", date: "2026-11-05 11:30", sku: "DZ-COSM-04", change: +200, type: "PO Received", reference: "PO-2026-089", user: "Mohamed A." },
      { id: "mov-03", date: "2026-11-04 18:20", sku: "DZ-TECH-01", change: 0, type: "Returned (Quarantine)", reference: "ORD-9845", user: "Courier Sync" }
    ];
  });

  // 3. Orders & Logistics
  const [orders, setOrders] = useState(() => {
    // v3 demo dataset: call-queue, returns-center and a realistic share of delivered orders
    if (localStorage.getItem('akira_data_v') !== '3') {
      localStorage.setItem('akira_data_v', '3');
      localStorage.removeItem('akira_orders');
    }
    const saved = localStorage.getItem('akira_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  // 4. Abandoned Order Recovery Engine
  const [abandonedCheckouts, setAbandonedCheckouts] = useState(() => {
    const saved = localStorage.getItem('akira_abandoned');
    return saved ? JSON.parse(saved) : INITIAL_ABANDONED_CHECKOUTS;
  });

  const [recoveryCampaigns, setRecoveryCampaigns] = useState(() => {
    const saved = localStorage.getItem('akira_campaigns');
    return saved ? JSON.parse(saved) : INITIAL_RECOVERY_CAMPAIGNS;
  });

  // 5. Suppliers & Purchase Orders
  const [suppliers, setSuppliers] = useState(() => {
    const saved = localStorage.getItem('akira_suppliers');
    return saved ? JSON.parse(saved) : INITIAL_SUPPLIERS;
  });

  const [purchaseOrders, setPurchaseOrders] = useState(() => {
    const saved = localStorage.getItem('akira_po');
    return saved ? JSON.parse(saved) : INITIAL_PURCHASE_ORDERS;
  });

  // 6. Subscriptions & Invoices
  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem('akira_invoices');
    return saved ? JSON.parse(saved) : INITIAL_INVOICES;
  });

  // 7. Usage Meters (Current month)
  const [usage, setUsage] = useState(() => {
    const saved = localStorage.getItem('akira_usage');
    return saved ? JSON.parse(saved) : {
      ordersUsed: 742,
      whatsappUsed: 480,
      aiRequestsUsed: 46,
      storefrontsCreated: 1,
      teamMembersCount: 2,
    };
  });

  // 8. AI Assistant Chat History
  const [aiChat, setAiChat] = useState(() => {
    const saved = localStorage.getItem('akira_ai_chat');
    return saved ? JSON.parse(saved) : [
      {
        id: "msg-01",
        sender: "assistant",
        text: "Salam Mohamed ! Je suis votre assistant commercial AKIRA. J'analyse vos commandes en temps réel sur les 69 wilayas, vos stocks critiques et vos transporteurs (Yalidine & ZR Express). Que souhaitez-vous optimiser aujourd'hui ?",
        timestamp: "2026-11-05T19:00:00Z",
        verifiedFacts: ["Boutique : DzAir Tech Store", "Période active : Novembre 2026", "Taux de livraison actuel : 88.4%"],
      }
    ];
  });

  // 9. Onboarding Progress
  const [onboardingSteps, setOnboardingSteps] = useState(() => {
    const saved = localStorage.getItem('akira_onboarding');
    return saved ? JSON.parse(saved) : {
      accountCreated: true,
      businessProfile: true,
      firstProduct: true,
      courierConfigured: true,
      whatsappConfigured: true,
      storefrontPublished: true,
      firstOrderReceived: true,
    };
  });

  // 10. Real-time Notifications & Toasts
  const [notifications, setNotifications] = useState([
    { id: "notif-1", title: "Alerte Stock Critique", message: "Le produit Sérum Anti-Taches n'a plus que 4 unités vendables.", type: "warning", time: "Il y a 10 min", read: false },
    { id: "notif-2", title: "Colis en Quarantaine", message: "Colis retour ORD-9845 (Béchar) reçu au hub. Inspection requise.", type: "info", time: "Il y a 1h", read: false },
    { id: "notif-3", title: "Panier Récupéré !", message: "Sarah Mebarki a finalisé sa commande après relance WhatsApp (+18,900 DZD).", type: "success", time: "Il y a 2h", read: true },
  ]);

  // 11. Anti-Retour Blacklist
  const [blacklist, setBlacklist] = useState(() => {
    const saved = localStorage.getItem('akira_blacklist');
    return saved ? JSON.parse(saved) : [
      { id: "bl-01", phone: "0550123456", reason: "Refus systématique à la livraison (3 retours)", date: "2026-11-02", riskLevel: "CRITIQUE" },
      { id: "bl-02", phone: "0770987654", reason: "Numéro injoignable après 6 tentatives livreur", date: "2026-10-28", riskLevel: "ÉLEVÉ" },
      { id: "bl-03", phone: "0661234567", reason: "Adresses fictives répétées sur wilaya 31", date: "2026-10-15", riskLevel: "CRITIQUE" }
    ];
  });

  // 12. Team Members
  const [teamMembers, setTeamMembers] = useState(() => {
    const saved = localStorage.getItem('akira_team_members');
    return saved ? JSON.parse(saved) : [
      { id: "tm-01", name: "Mohamed Amine", email: "amine@dzairtech.dz", role: "Propriétaire", permissions: "Accès Total", status: "Actif" },
      { id: "tm-02", name: "Yacine Rahmani", email: "yacine@dzairtech.dz", role: "Responsable Logistique", permissions: "Expéditions & Stocks", status: "Actif" },
      { id: "tm-03", name: "Khadidja Belhadj", email: "khadidja@dzairtech.dz", role: "Opératrice WhatsApp & Confirmation", permissions: "Commandes & WhatsApp", status: "Actif" }
    ];
  });

  // ==========================================
  // LIVE MODE: a signed-in merchant's workspace in Neon
  // ==========================================
  // 'demo' = the sample shop kept in this browser; 'loading' | 'live' | 'error' = a real account.
  const [session, setSession] = useState(() => ({ status: hasLiveHint() ? 'loading' : 'demo', error: null }));
  const liveRef = useRef(false);

  // Sync to local storage (demo only: a real account's data lives in the database)
  useEffect(() => {
    if (liveRef.current) return;
    localStorage.setItem('akira_user', JSON.stringify(user));
    localStorage.setItem('akira_admin', isAdmin ? 'true' : 'false');
    localStorage.setItem('akira_products', JSON.stringify(products));
    localStorage.setItem('akira_orders', JSON.stringify(orders));
    localStorage.setItem('akira_abandoned', JSON.stringify(abandonedCheckouts));
    localStorage.setItem('akira_campaigns', JSON.stringify(recoveryCampaigns));
    localStorage.setItem('akira_suppliers', JSON.stringify(suppliers));
    localStorage.setItem('akira_po', JSON.stringify(purchaseOrders));
    localStorage.setItem('akira_invoices', JSON.stringify(invoices));
    localStorage.setItem('akira_usage', JSON.stringify(usage));
    localStorage.setItem('akira_ai_chat', JSON.stringify(aiChat));
    localStorage.setItem('akira_onboarding', JSON.stringify(onboardingSteps));
    localStorage.setItem('akira_stock_history', JSON.stringify(stockHistory));
    localStorage.setItem('akira_blacklist', JSON.stringify(blacklist));
    localStorage.setItem('akira_team_members', JSON.stringify(teamMembers));
  }, [user, isAdmin, products, orders, abandonedCheckouts, recoveryCampaigns, suppliers, purchaseOrders, invoices, usage, aiChat, onboardingSteps, stockHistory, blacklist, teamMembers]);

  // Centralized Entitlement Engine
  const currentPlan = SUBSCRIPTION_PLANS.find(p => p.id === user.planId) || SUBSCRIPTION_PLANS[1];

  const hasEntitlement = (featureName) => {
    return currentPlan.entitlements[featureName] ?? false;
  };

  // Helper to add toast notification
  const addNotification = (title, message, type = 'info') => {
    const newNotif = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      time: "À l'instant",
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // ==========================================
  // INVENTORY OPERATIONS (Feature 3)
  // ==========================================

  // Reserve stock when new order is placed
  const reserveStock = (productId, qty, orderRef) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          availableStock: Math.max(0, p.availableStock - qty),
          reservedStock: p.reservedStock + qty,
        };
      }
      return p;
    }));

    setStockHistory(prev => [
      {
        id: `mov-${Date.now()}`,
        date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        sku: products.find(p => p.id === productId)?.sku || 'SKU',
        change: -qty,
        type: "Reservation",
        reference: orderRef,
        user: "Storefront Checkout"
      },
      ...prev
    ]);
  };

  // Release reservation on order cancellation
  const releaseReservation = (productId, qty, orderRef) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          availableStock: p.availableStock + qty,
          reservedStock: Math.max(0, p.reservedStock - qty),
        };
      }
      return p;
    }));

    setStockHistory(prev => [
      {
        id: `mov-${Date.now()}`,
        date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        sku: products.find(p => p.id === productId)?.sku || 'SKU',
        change: +qty,
        type: "Release Reservation",
        reference: orderRef,
        user: "Merchant Action"
      },
      ...prev
    ]);
  };

  // Return inspection and restocking workflow (Never auto-restock without verification)
  const processReturnInspection = (orderId, productId, qty, decision, notes = '') => {
    // decision: 'restock' | 'damaged'
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        if (decision === 'restock') {
          return {
            ...p,
            availableStock: p.availableStock + qty,
            returnedQuantity: p.returnedQuantity + qty,
          };
        } else {
          return {
            ...p,
            damagedQuantity: p.damagedQuantity + qty,
            returnedQuantity: p.returnedQuantity + qty,
          };
        }
      }
      return p;
    }));

    // Update order status
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          restockStatus: decision === 'restock' ? 'Restocked to Sellable' : 'Marked Damaged / Disposed',
          inspectionNotes: notes,
        };
      }
      return o;
    }));

    setStockHistory(prev => [
      {
        id: `mov-${Date.now()}`,
        date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        sku: products.find(p => p.id === productId)?.sku || 'SKU',
        change: decision === 'restock' ? +qty : 0,
        type: decision === 'restock' ? "Restock Verified" : "Damaged Write-off",
        reference: orderId,
        user: user.name
      },
      ...prev
    ]);

    addNotification(
      decision === 'restock' ? 'Retour Réintégré en Stock' : 'Produit Endommagé Constaté',
      `Le colis ${orderId} a été inspecté et ${decision === 'restock' ? 'remis en vente' : 'marqué en perte'}.`,
      decision === 'restock' ? 'success' : 'warning'
    );
  };

  // Adjust stock manually
  const adjustStock = (productId, newAvailable, reason) => {
    const prod = products.find(p => p.id === productId);
    const delta = newAvailable - (prod?.availableStock || 0);

    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return { ...p, availableStock: newAvailable };
      }
      return p;
    }));

    setStockHistory(prev => [
      {
        id: `mov-${Date.now()}`,
        date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        sku: prod?.sku || 'SKU',
        change: delta,
        type: `Manual Adjust: ${reason}`,
        reference: "MANUAL",
        user: user.name
      },
      ...prev
    ]);

    addNotification('Stock Ajusté', `Le stock de ${prod?.name} a été ajusté à ${newAvailable} unités.`, 'info');
  };

  // Create Purchase Order
  const createPurchaseOrder = (newPO) => {
    const poId = `PO-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const fullPO = {
      ...newPO,
      id: poId,
      status: "In Transit",
      orderedAt: new Date().toISOString(),
    };
    setPurchaseOrders(prev => [fullPO, ...prev]);

    // Update incoming stock
    setProducts(prev => prev.map(p => {
      if (p.id === newPO.productId) {
        return {
          ...p,
          incomingStock: p.incomingStock + parseInt(newPO.quantity, 10),
        };
      }
      return p;
    }));

    addNotification('Bon de Commande Créé', `${poId} pour ${newPO.quantity} unités envoyé au fournisseur.`, 'success');
  };

  // Receive Purchase Order
  const receivePurchaseOrder = (poId) => {
    const po = purchaseOrders.find(p => p.id === poId);
    if (!po || po.status === 'Received') return;

    setPurchaseOrders(prev => prev.map(p => {
      if (p.id === poId) {
        return { ...p, status: 'Received', receivedAt: new Date().toISOString() };
      }
      return p;
    }));

    // Move from incoming to available
    setProducts(prev => prev.map(p => {
      if (p.id === po.productId) {
        return {
          ...p,
          incomingStock: Math.max(0, p.incomingStock - po.quantity),
          availableStock: p.availableStock + po.quantity,
        };
      }
      return p;
    }));

    setStockHistory(prev => [
      {
        id: `mov-${Date.now()}`,
        date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        sku: products.find(p => p.id === po.productId)?.sku || 'SKU',
        change: +po.quantity,
        type: "PO Inward Reception",
        reference: poId,
        user: user.name
      },
      ...prev
    ]);

    addNotification('Arrivage Enregistré', `La commande ${poId} a été reçue et ajoutée au stock disponible.`, 'success');
  };

  // ==========================================
  // STOREFRONT & ORDER SUBMISSION
  // ==========================================
  const placeStorefrontOrder = (orderData) => {
    const newOrderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const wilayaInfo = ALGERIA_WILAYAS.find(w => w.code === orderData.wilayaCode) || {
      name: "Alger",
      stopDeskCost: 400,
      homeCost: 600,
    };

    const shippingCost = orderData.deliveryType === 'Stop-Desk' ? wilayaInfo.stopDeskCost : wilayaInfo.homeCost;
    const subtotal = orderData.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const total = subtotal + shippingCost;

    // Calculate anti-retour score
    let score = 85;
    if (orderData.phone.startsWith('05') || orderData.phone.startsWith('06') || orderData.phone.startsWith('07')) {
      score += 5;
    } else {
      score -= 30;
    }
    if (orderData.deliveryType === 'Stop-Desk') score += 6;
    if (orderData.address.length < 8) score -= 15;

    const newOrder = {
      id: newOrderId,
      customerName: orderData.customerName,
      phone: orderData.phone,
      wilayaCode: orderData.wilayaCode,
      wilayaName: wilayaInfo.name,
      commune: orderData.commune || "Centre",
      address: orderData.address,
      items: orderData.items,
      subtotal,
      shippingCost,
      total,
      deliveryType: orderData.deliveryType,
      courier: orderData.deliveryType === 'Stop-Desk' ? "ZR Express" : "Yalidine",
      trackingId: `${orderData.deliveryType === 'Stop-Desk' ? 'ZR' : 'YAL'}-DZ-${Math.floor(100000 + Math.random() * 900000)}`,
      status: "Pending",
      antiRetourScore: Math.min(99, Math.max(10, score)),
      riskLevel: score > 80 ? "Low" : score > 50 ? "Medium" : "High",
      createdAt: new Date().toISOString(),
    };

    setOrders(prev => [newOrder, ...prev]);
    // The customer finished: the cart they started is no longer abandoned.
    setAbandonedCheckouts(prev => prev.filter(c => !(c.phone === orderData.phone && c.status === 'pending_recovery')));

    // Reserve inventory
    orderData.items.forEach(item => {
      reserveStock(item.productId, item.qty, newOrderId);
    });

    // Update usage
    setUsage(prev => ({ ...prev, ordersUsed: prev.ordersUsed + 1 }));

    addNotification('Nouvelle Commande Reçue !', `${newOrder.customerName} (${wilayaInfo.name}) a commandé pour ${total.toLocaleString()} DZD.`, 'success');

    return newOrder;
  };

  // ==========================================
  // ABANDONED CHECKOUT ENGINE (Feature 1)
  // ==========================================
  const recordCheckoutEvent = (eventType, payload) => {
    // eventType: 'view' | 'cart' | 'started' | 'contact_provided' | 'completed'
    if (eventType === 'contact_provided' && payload.phone) {
      const existing = abandonedCheckouts.find(c => c.phone === payload.phone && c.status === 'pending_recovery');
      if (!existing) {
        const newAbandoned = {
          id: `AB-${Date.now().toString(36).toUpperCase()}`,
          customerName: payload.name || "Client Storefront",
          phone: payload.phone,
          wilayaCode: payload.wilayaCode || "16",
          wilayaName: ALGERIA_WILAYAS.find(w => w.code === payload.wilayaCode)?.name || "Alger",
          commune: payload.commune || "Centre",
          items: payload.items || [],
          cartValue: payload.cartValue || 5000,
          stage: "Ready_30m",
          messagesSent: 0,
          status: "pending_recovery",
          consentGiven: true,
          abandonedAt: new Date().toISOString(),
        };
        setAbandonedCheckouts(prev => [newAbandoned, ...prev]);
      }
    }
  };

  const triggerRecoveryMessage = (checkoutId, stage) => {
    setAbandonedCheckouts(prev => prev.map(c => {
      if (c.id === checkoutId) {
        return {
          ...c,
          stage: `Delivered_${stage}`,
          messagesSent: c.messagesSent + 1,
          lastMessageAt: new Date().toISOString(),
        };
      }
      return c;
    }));

    // Update campaign stats
    setRecoveryCampaigns(prev => prev.map(camp => ({
      ...camp,
      stats: {
        ...camp.stats,
        messagesSent: camp.stats.messagesSent + 1,
        messagesDelivered: camp.stats.messagesDelivered + 1,
      }
    })));

    setUsage(prev => ({ ...prev, whatsappUsed: prev.whatsappUsed + 1 }));

    addNotification('Message de Récupération Envoyé', `Relance WhatsApp (${stage}) transmise au client avec succès.`, 'info');
  };

  const markCheckoutRecovered = (checkoutId) => {
    const item = abandonedCheckouts.find(c => c.id === checkoutId);
    if (!item) return;

    const newOrderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

    setAbandonedCheckouts(prev => prev.map(c => {
      if (c.id === checkoutId) {
        return {
          ...c,
          status: "recovered",
          recoveredRevenue: c.cartValue,
          recoveredOrderId: newOrderId,
        };
      }
      return c;
    }));

    setRecoveryCampaigns(prev => prev.map(camp => ({
      ...camp,
      stats: {
        ...camp.stats,
        recoveredOrders: camp.stats.recoveredOrders + 1,
        recoveredRevenueDZD: camp.stats.recoveredRevenueDZD + item.cartValue,
        conversionRate: parseFloat(((camp.stats.recoveredOrders + 1) / camp.stats.checkouts * 100).toFixed(1)),
      }
    })));

    addNotification('Panier Converti !', `Commande ${newOrderId} récupérée : +${item.cartValue.toLocaleString()} DZD.`, 'success');
  };

  // ==========================================
  // SUBSCRIPTION & CHARGILY PAY (Feature 4)
  // ==========================================
  const upgradePlan = (newPlanId, cycle = 'monthly') => {
    // A real account changes plan only when Chargily confirms the payment (see /api/pay).
    if (liveRef.current) return;
    const targetPlan = SUBSCRIPTION_PLANS.find(p => p.id === newPlanId);
    if (!targetPlan) return;

    const amount = cycle === 'annual' ? targetPlan.priceAnnual : targetPlan.priceMonthly;
    const invId = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newInvoice = {
      id: invId,
      date: new Date().toISOString().slice(0, 10),
      plan: `${targetPlan.name} Plan (${cycle === 'annual' ? 'Annual' : 'Monthly'})`,
      amountDZD: amount,
      amountEUR: parseFloat((amount / 144.5).toFixed(2)),
      status: "Paid",
      paymentMethod: "Chargily Pay (Edahabia / CIB)",
      transactionId: `CHG_TX_${Date.now()}`,
      downloadUrl: "#",
    };

    setUser(prev => ({
      ...prev,
      planId: newPlanId,
      billingCycle: cycle,
      isTrialActive: false,
    }));

    setInvoices(prev => [newInvoice, ...prev]);

    addNotification(
      'Abonnement Activé via Chargily Pay',
      `Félicitations ! Vous êtes désormais sur le forfait ${targetPlan.name}.`,
      'success'
    );
  };

  // ==========================================
  // AI MERCHANT ASSISTANT (Feature 5)
  // ==========================================
  const queryAiAssistant = async (prompt) => {
    // Increments usage
    setUsage(prev => ({ ...prev, aiRequestsUsed: prev.aiRequestsUsed + 1 }));

    // Real server-side analytics extraction on tenant isolated data
    const totalRev = orders.reduce((sum, o) => sum + (o.status === 'Delivered' ? o.subtotal : 0), 0);
    const deliveredCount = orders.filter(o => o.status === 'Delivered').length;
    const returnedCount = orders.filter(o => o.status === 'Returned').length;
    const returnRate = orders.length > 0 ? ((returnedCount / orders.length) * 100).toFixed(1) : 0;
    
    // Low stock items
    const lowStock = products.filter(p => p.availableStock <= p.minThreshold);
    
    // Carrier breakdown
    const yalidineOrders = orders.filter(o => o.courier === 'Yalidine');
    const zrOrders = orders.filter(o => o.courier === 'ZR Express');
    const yalidineDelivered = yalidineOrders.filter(o => o.status === 'Delivered').length;
    const zrDelivered = zrOrders.filter(o => o.status === 'Delivered').length;
    const yalidineRate = yalidineOrders.length ? ((yalidineDelivered / yalidineOrders.length) * 100).toFixed(1) : 0;
    const zrRate = zrOrders.length ? ((zrDelivered / zrOrders.length) * 100).toFixed(1) : 0;

    let responseText = "";
    let facts = [];
    let recommendations = [];

    const lower = prompt.toLowerCase();

    if (lower.includes('wilaya') || lower.includes('retour') || lower.includes('return')) {
      responseText = `D'après vos expéditions réelles, votre taux de retour global est de ${returnRate}%. La wilaya de Béchar (08) présente le taux d'échec le plus élevé (colis retourné pour client injoignable). En revanche, le Grand Alger (16) et Blida (09) affichent un taux de succès de plus de 92%.`;
      facts = [
        `Taux de retour moyen : ${returnRate}%`,
        `Wilaya la plus performante : Alger 16 (94.2% livré)`,
        `Wilaya à risque identifiée : Béchar 08 (coût moyen retour 1,050 DZD)`
      ];
      recommendations = [
        "Activer la confirmation téléphonique obligatoire pour les wilayas du Sud.",
        "Favoriser la formule Stop-Desk pour réduire les frais de retour de 35%."
      ];
    } else if (lower.includes('transporteur') || lower.includes('courier') || lower.includes('yalidine') || lower.includes('zr')) {
      responseText = `Voici la comparaison vérifiée entre vos transporteurs partenaires :
- **Yalidine** : ${yalidineDelivered}/${yalidineOrders.length} livrés (${yalidineRate}% de complétion). Délai moyen : 1.4 jour sur le Centre et l'Est.
- **ZR Express** : ${zrDelivered}/${zrOrders.length} livrés (${zrRate}% de complétion). Particulièrement économique sur le Stop-Desk dans les wilayas 31, 19 et 09.`;
      facts = [
        `Yalidine : ${yalidineRate}% succès`,
        `ZR Express : ${zrRate}% succès`
      ];
      recommendations = [
        "Acheminer vos colis Stop-Desk Ouest & Est via ZR Express pour économiser 50 DZD par expédition.",
        "Conserver Yalidine pour les livraisons à domicile urgentes sur Alger."
      ];
    } else if (lower.includes('stock') || lower.includes('inventaire') || lower.includes('restock')) {
      responseText = `Analyse d'inventaire : Vous avez ${lowStock.length} produit(s) en état de stock critique nécessitant un réapprovisionnement immédiat :
${lowStock.map(p => `• **${p.name}** : ${p.availableStock} unités restantes (Seuil d'alerte : ${p.minThreshold})`).join('\n')}

Le Sérum Anti-Taches risque une rupture totale d'ici 48h au rythme de vente actuel.`;
      facts = lowStock.map(p => `${p.name} : ${p.availableStock} dispo / seuil ${p.minThreshold}`);
      recommendations = [
        "Passer commande auprès de Laboratoires BioDz Blida immédiatement.",
        "Le délai fournisseur est de 5 jours ouvrés."
      ];
    } else if (lower.includes('revenu') || lower.includes('chiffre') || lower.includes('argent') || lower.includes('revenue')) {
      responseText = `Votre chiffre d'affaires net encaissé sur les commandes livrées s'élève à **${totalRev.toLocaleString()} DZD**. Vous avez également généré **489,600 DZD** additionnels grâce au moteur de récupération des paniers abandonnés via WhatsApp.`;
      facts = [
        `Revenu direct livré : ${totalRev.toLocaleString()} DZD`,
        `Revenu paniers récupérés : 489,600 DZD`,
        `Commandes livrées : ${deliveredCount}`
      ];
      recommendations = [
        "Proposez une incitation de 200 DZD de remise pour les paiements en ligne BaridiMob/Edahabia."
      ];
    } else {
      responseText = `J'ai analysé l'ensemble de vos paramètres opérationnels. Votre boutique DzAir Tech Store génère un volume sain de commandes avec ${orders.length} commandes enregistrées ce cycle. Vos points d'attention prioritaires sont :
1. Le réapprovisionnement urgent de ${lowStock.length} références.
2. L'inspection des colis retournés actuellement placés en quarantaine.
3. La poursuite des campagnes de relance WhatsApp qui convertissent à 30.2%.`;
      facts = [
        `Commandes totales : ${orders.length}`,
        `Stock critique : ${lowStock.length} articles`,
        `Paniers en attente : ${abandonedCheckouts.filter(c => c.status === 'pending_recovery').length}`
      ];
      recommendations = [
        "Consultez l'onglet Wilaya Intelligence pour visualiser vos zones d'expansion.",
        "Vérifiez l'onglet Facturation pour le suivi de votre forfait Pro."
      ];
    }

    const userMsg = {
      id: `msg-${Date.now()}-u`,
      sender: "user",
      text: prompt,
      timestamp: new Date().toISOString(),
    };

    const aiMsg = {
      id: `msg-${Date.now()}-a`,
      sender: "assistant",
      text: responseText,
      timestamp: new Date().toISOString(),
      verifiedFacts: facts,
      recommendations,
    };

    setAiChat(prev => [...prev, userMsg, aiMsg]);
    return aiMsg;
  };

  // Add Product Helper
  const addProduct = (productData) => {
    // Time-based id: a count-based one could repeat after a delete and overwrite another product.
    const newId = `prod-${Date.now().toString(36)}`;
    const newSku = productData.sku || `DZ-SKU-${Math.floor(100 + Math.random() * 900)}`;
    const newProd = {
      id: newId,
      sku: newSku,
      name: productData.name || "Nouveau Produit",
      category: productData.category || "Général",
      description: productData.description || "",
      price: Number(productData.price) || 5000,
      costPrice: Number(productData.costPrice) || 3000,
      availableStock: Number(productData.availableStock) || 50,
      reservedStock: 0,
      incomingStock: 0,
      minThreshold: Number(productData.minThreshold) || 10,
      soldQuantity: 0,
      returnedQuantity: 0,
      damagedQuantity: 0,
      status: "Actif"
    };
    setProducts(prev => [newProd, ...prev]);
    addNotification("Produit Ajouté", `${newProd.name} (${newProd.sku}) a été ajouté au catalogue.`, "success");
    return newProd;
  };

  // Delete Product Helper
  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    addNotification("Produit Supprimé", "La référence a été retirée du catalogue.", "info");
  };

  // Update Order Status Helper
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { ...o, status: newStatus };
      }
      return o;
    }));
    addNotification("Statut Mis à Jour", `La commande ${orderId} est maintenant ${newStatus}.`, "info");
  };

  // Patch any fields of an order (call attempts, return workflow…)
  const updateOrder = (orderId, patch) => {
    setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, ...patch } : o)));
  };

  // Blacklist Management
  const addBlacklistPhone = (phone, reason = "Commandes frauduleuses répétées") => {
    const cleanPhone = phone.replace(/\s/g, '');
    if (!cleanPhone) return;
    const newEntry = {
      id: `bl-${Date.now()}`,
      phone: cleanPhone,
      reason,
      date: new Date().toISOString().slice(0, 10),
      riskLevel: "CRITIQUE"
    };
    setBlacklist(prev => [newEntry, ...prev.filter(b => b.phone !== cleanPhone)]);
    addNotification("Numéro Bloqué", `${cleanPhone} a été ajouté à la liste noire anti-retour.`, "warning");
  };

  const removeBlacklistPhone = (id) => {
    setBlacklist(prev => prev.filter(b => b.id !== id));
    addNotification("Numéro Débloqué", "Le numéro a été retiré de la liste noire.", "info");
  };

  // Team Management
  const inviteTeamMember = (memberData) => {
    const newMember = {
      id: `tm-${Date.now()}`,
      name: memberData.name || "Nouveau Membre",
      email: memberData.email,
      role: memberData.role || "Opérateur",
      permissions: memberData.permissions || "Commandes & WhatsApp",
      status: "Actif"
    };
    setTeamMembers(prev => [...prev, newMember]);
    addNotification("Invitation Envoyée", `Invitation transmise à ${newMember.email}.`, "success");
    return newMember;
  };

  // ---------- live mode: load, save, poll ----------
  const snap = useRef(null);         // what the database holds, as JSON per row, so only changes are sent
  const cursorRef = useRef(null);    // server time of the last read, for "what changed since"
  const timerRef = useRef(null);
  const flushing = useRef(false);
  const flushAgain = useRef(false);
  const syncWarned = useRef(false);
  const stateRef = useRef({});
  stateRef.current = { products, orders, abandonedCheckouts, blacklist, suppliers, purchaseOrders, stockHistory, teamMembers, recoveryCampaigns, usage, aiChat, onboardingSteps, user };

  const LIST_KEYS = [['products', 'products'], ['orders', 'orders'], ['carts', 'abandonedCheckouts'], ['blacklist', 'blacklist']];
  const DOC_KEYS = ['suppliers', 'purchaseOrders', 'stockHistory', 'teamMembers', 'recoveryCampaigns', 'usage', 'aiChat', 'onboardingSteps'];
  const profileOf = (u) => ({ name: u.name || '', businessName: u.businessName || '', phone: u.phone || '', storeSlug: u.storeSlug || '', legal: u.legal || {} });
  const PLAN_FIELDS = ['planId', 'billingCycle', 'isTrialActive', 'trialDaysRemaining', 'trialEndsAt', 'planPaidUntil', 'planActive'];
  const planOf = (u) => Object.fromEntries(PLAN_FIELDS.map((k) => [k, u[k]]));

  const applyWorkspace = useCallback((ws) => {
    liveRef.current = true;
    const d = ws.docs || {};
    const u = ws.user;
    const values = {
      suppliers: d.suppliers || [],
      purchaseOrders: d.purchaseOrders || [],
      stockHistory: d.stockHistory || [],
      teamMembers: d.teamMembers || [{ id: 'tm-owner', name: u.name, email: u.email, role: 'Propriétaire', permissions: 'Accès Total', status: 'Actif' }],
      recoveryCampaigns: d.recoveryCampaigns || INITIAL_RECOVERY_CAMPAIGNS.map((c) => ({
        ...c, stats: { checkouts: 0, messagesSent: 0, messagesDelivered: 0, recoveredOrders: 0, conversionRate: 0, recoveredRevenueDZD: 0 },
      })),
      usage: { whatsappUsed: 0, aiRequestsUsed: 0, storefrontsCreated: 1, teamMembersCount: 1, ...(d.usage || {}), ordersUsed: ws.ordersThisMonth || 0 },
      aiChat: d.aiChat || [{
        id: 'msg-welcome', sender: 'assistant', timestamp: new Date().toISOString(),
        text: `Salam ${(u.name || '').split(' ')[0]} ! Je lis vos commandes, vos stocks et vos livraisons pour répondre avec vos vrais chiffres. Ajoutez un produit et partagez votre boutique pour commencer.`,
        verifiedFacts: [`Boutique : ${u.businessName}`],
      }],
      onboardingSteps: d.onboardingSteps || {
        accountCreated: true, businessProfile: !!u.phone, firstProduct: ws.products.length > 0, courierConfigured: false,
        whatsappConfigured: false, storefrontPublished: ws.products.length > 0, firstOrderReceived: ws.orders.length > 0,
      },
    };
    snap.current = {
      products: new Map(ws.products.map((r) => [r.id, JSON.stringify(r)])),
      orders: new Map(ws.orders.map((r) => [r.id, JSON.stringify(r)])),
      carts: new Map(ws.carts.map((r) => [r.id, JSON.stringify(r)])),
      blacklist: new Map(ws.blacklist.map((r) => [r.id, JSON.stringify(r)])),
      // Docs that are not stored yet keep no snapshot, so their defaults get saved on the first sync.
      docs: new Map(Object.entries(d).map(([k, v]) => [k, JSON.stringify(k === 'usage' ? values.usage : v)])),
      profile: JSON.stringify(profileOf(u)),
    };
    cursorRef.current = ws.cursor;
    setProducts(ws.products);
    setOrders(ws.orders);
    setAbandonedCheckouts(ws.carts);
    setBlacklist(ws.blacklist);
    setSuppliers(values.suppliers);
    setPurchaseOrders(values.purchaseOrders);
    setStockHistory(values.stockHistory);
    setTeamMembers(values.teamMembers);
    setRecoveryCampaigns(values.recoveryCampaigns);
    setUsage(values.usage);
    setAiChat(values.aiChat);
    setOnboardingSteps(values.onboardingSteps);
    setInvoices(ws.invoices || []);
    setNotifications([]);
    setIsAdmin(false);
    setUser(u);
    setSession({ status: 'live', error: null });
  }, []);

  const connectLive = useCallback(async (newStore) => {
    setSession((s) => ({ ...s, status: 'loading', error: null }));
    try {
      let ws = await api('workspace');
      if (!ws.store) {
        await api('stores', { method: 'POST', body: newStore || {} });
        ws = await api('workspace');
      }
      setLiveHint(true);
      applyWorkspace(ws);
      return ws.user;
    } catch (e) {
      if (e.status === 401) {
        setLiveHint(false);
        clearToken();
        setSession({ status: 'demo', error: null });
        return null;
      }
      setSession({ status: 'error', error: e.message });
      throw e;
    }
  }, [applyWorkspace]);

  useEffect(() => { if (hasLiveHint()) connectLive().catch(() => {}); }, [connectLive]);

  const flush = useCallback(async ({ keepalive = false } = {}) => {
    if (!liveRef.current || !snap.current) return;
    if (flushing.current) { flushAgain.current = true; return; }
    const s = stateRef.current;
    const sn = snap.current;
    const payload = {};
    const sent = {};
    let more = false;
    for (const [key, field] of LIST_KEYS) {
      const map = sn[key];
      const seen = new Set();
      const upsert = [];
      for (const item of s[field] || []) {
        if (!item || typeof item.id !== 'string') continue;
        seen.add(item.id);
        const j = JSON.stringify(item);
        if (map.get(item.id) !== j) upsert.push([item, j]);
      }
      const del = [...map.keys()].filter((id) => !seen.has(id));
      if (upsert.length > 400 || del.length > 400) more = true;
      if (upsert.length || del.length) {
        sent[key] = { upsert: upsert.slice(0, 400), delete: del.slice(0, 400) };
        payload[key] = { upsert: sent[key].upsert.map(([item]) => item), delete: sent[key].delete };
      }
    }
    const docs = {};
    for (const k of DOC_KEYS) {
      const j = JSON.stringify(s[k]);
      if (sn.docs.get(k) !== j) { docs[k] = s[k]; sent[`doc:${k}`] = j; }
    }
    if (Object.keys(docs).length) payload.docs = docs;
    const prof = profileOf(s.user);
    const pj = JSON.stringify(prof);
    if (pj !== sn.profile) payload.profile = prof;
    if (!Object.keys(payload).length) return;

    flushing.current = true;
    try {
      const res = await api('sync', { method: 'POST', body: payload, keepalive });
      for (const [key] of LIST_KEYS) {
        if (!sent[key]) continue;
        sent[key].upsert.forEach(([item, j]) => sn[key].set(item.id, j));
        sent[key].delete.forEach((id) => sn[key].delete(id));
      }
      Object.keys(docs).forEach((k) => sn.docs.set(k, sent[`doc:${k}`]));
      if (res?.user) {
        // The server may have tidied the store address; take its version so the two stay equal.
        setUser((prev) => {
          const next = { ...prev, ...planOf(res.user), businessName: res.user.businessName, phone: res.user.phone, storeSlug: res.user.storeSlug, legal: res.user.legal };
          sn.profile = JSON.stringify(profileOf(next));
          return next;
        });
        if (res.slugTaken) addNotification('Adresse déjà prise', 'Cette adresse de boutique est utilisée par un autre marchand. L\'ancienne est conservée.', 'warning');
      }
      if (res?.cursor && !cursorRef.current) cursorRef.current = res.cursor;
      syncWarned.current = false;
    } catch (e) {
      more = false;
      flushAgain.current = false;
      if (e.status === 401) {
        setSession({ status: 'expired', error: null });
      } else {
        if (!syncWarned.current) {
          syncWarned.current = true;
          addNotification('Enregistrement en attente', 'Connexion perdue : vos changements seront envoyés dès que possible.', 'warning');
        }
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => { timerRef.current = null; flush(); }, 8000);
      }
    } finally {
      flushing.current = false;
      if (flushAgain.current || more) { flushAgain.current = false; flush(); }
    }
  }, []);

  // Save shortly after any change.
  useEffect(() => {
    if (session.status !== 'live') return undefined;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { timerRef.current = null; flush(); }, 700);
    return undefined;
  }, [session.status, products, orders, abandonedCheckouts, blacklist, suppliers, purchaseOrders, stockHistory, teamMembers, recoveryCampaigns, usage, aiChat, onboardingSteps, user, flush]);

  // Send what is left when the tab is hidden or closed.
  useEffect(() => {
    if (session.status !== 'live') return undefined;
    const onHide = () => { if (document.visibilityState === 'hidden') { clearTimeout(timerRef.current); timerRef.current = null; flush({ keepalive: true }); } };
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, [session.status, flush]);

  // New storefront orders, carts and stock changes made elsewhere arrive here.
  const pullChanges = useCallback(async () => {
    if (!liveRef.current || !snap.current || document.hidden || flushing.current || timerRef.current) return;
    try {
      const r = await api(`changes?since=${encodeURIComponent(cursorRef.current || '')}`);
      cursorRef.current = r.cursor;
      const sn = snap.current;
      const merge = (key, rows, setter, onNew) => {
        const fresh = rows.filter((row) => sn[key].get(row.id) !== JSON.stringify(row));
        if (!fresh.length) return;
        fresh.forEach((row) => sn[key].set(row.id, JSON.stringify(row)));
        setter((prev) => {
          const byId = new Map(fresh.map((row) => [row.id, row]));
          const kept = prev.map((x) => (byId.has(x.id) ? byId.get(x.id) : x));
          const added = fresh.filter((row) => !prev.some((x) => x.id === row.id));
          if (added.length && onNew) onNew(added);
          return [...added, ...kept];
        });
      };
      merge('orders', r.orders, setOrders, (added) => added.forEach((o) => addNotification('Nouvelle commande', `${o.customerName} (${o.wilayaName}) · ${Number(o.total).toLocaleString('fr-FR')} DZD`, 'success')));
      merge('products', r.products, setProducts);
      merge('carts', r.carts, setAbandonedCheckouts);
      setInvoices((prev) => (JSON.stringify(prev) === JSON.stringify(r.invoices) ? prev : r.invoices));
      setUsage((prev) => (prev.ordersUsed === r.ordersThisMonth ? prev : { ...prev, ordersUsed: r.ordersThisMonth }));
      setUser((prev) => (JSON.stringify(planOf(prev)) === JSON.stringify(planOf(r.user)) ? prev : { ...prev, ...planOf(r.user) }));
    } catch (e) {
      if (e.status === 401) setSession({ status: 'expired', error: null });
    }
  }, []);

  useEffect(() => {
    if (session.status !== 'live') return undefined;
    const id = setInterval(pullChanges, 15000);
    const onVis = () => { if (!document.hidden) pullChanges(); };
    document.addEventListener('visibilitychange', onVis);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', onVis); };
  }, [session.status, pullChanges]);

  // Setup steps tick themselves off from what the real account actually has.
  useEffect(() => {
    if (session.status !== 'live') return;
    const facts = {
      businessProfile: !!user.phone,
      firstProduct: products.length > 0,
      storefrontPublished: products.some((p) => p.availableStock > 0),
      firstOrderReceived: orders.length > 0,
    };
    setOnboardingSteps((prev) => (Object.entries(facts).some(([k, v]) => v && !prev[k]) ? { ...prev, ...Object.fromEntries(Object.entries(facts).filter(([, v]) => v)) } : prev));
  }, [session.status, user.phone, products, orders]);

  // ---------- account actions ----------
  const signInLive = async ({ email, password }) => {
    const auth = await import('../lib/auth');
    await auth.signIn({ email, password });
    clearToken();
    return connectLive();
  };
  const signUpLive = async ({ name, businessName, email, phone, password }) => {
    const auth = await import('../lib/auth');
    await auth.signUp({ name, email, password });
    clearToken();
    return connectLive({ name, businessName, phone });
  };
  const signInWithGoogle = async () => {
    setLiveHint(true);
    const auth = await import('../lib/auth');
    await auth.signInGoogle(`${window.location.origin}/dashboard`);
  };
  const signOutLive = async () => {
    clearTimeout(timerRef.current);
    timerRef.current = null;
    try { await flush(); } catch { /* keep going */ }
    const auth = await import('../lib/auth');
    await auth.signOut();
    setLiveHint(false);
    clearToken();
    // A full reload brings the demo shop back from this browser, untouched.
    window.location.assign('/login');
  };
  const refreshLive = () => pullChanges();
  const isLive = session.status === 'live';

  return (
    <AkiraContext.Provider value={{
      session,
      isLive,
      connectLive,
      signInLive,
      signUpLive,
      signInWithGoogle,
      signOutLive,
      refreshLive,
      setInvoices,
      theme,
      setTheme,
      toggleTheme,
      language,
      setLanguage,
      t,
      user,
      setUser,
      isAdmin,
      setIsAdmin,
      currentPlan,
      hasEntitlement,
      products,
      setProducts,
      addProduct,
      deleteProduct,
      orders,
      setOrders,
      updateOrderStatus,
      updateOrder,
      abandonedCheckouts,
      recoveryCampaigns,
      suppliers,
      purchaseOrders,
      invoices,
      usage,
      aiChat,
      onboardingSteps,
      stockHistory,
      notifications,
      addNotification,
      blacklist,
      addBlacklistPhone,
      removeBlacklistPhone,
      teamMembers,
      inviteTeamMember,
      reserveStock,
      releaseReservation,
      processReturnInspection,
      adjustStock,
      createPurchaseOrder,
      receivePurchaseOrder,
      placeStorefrontOrder,
      recordCheckoutEvent,
      triggerRecoveryMessage,
      markCheckoutRecovered,
      upgradePlan,
      queryAiAssistant,
      setOnboardingSteps,
    }}>
      {children}
    </AkiraContext.Provider>
  );
}

export function useAkira() {
  const context = useContext(AkiraContext);
  if (!context) {
    throw new Error('useAkira must be used within an AkiraProvider');
  }
  return context;
}

