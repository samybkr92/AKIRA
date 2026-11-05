import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  Boxes, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Plus, 
  Download, 
  Search, 
  Truck, 
  Clock, 
  CheckCircle2, 
  ShieldAlert, 
  DollarSign,
  History,
  Building,
  ArrowRight,
  Filter
} from 'lucide-react';

export default function InventoryPage() {
  const { 
    products, 
    orders, 
    suppliers, 
    purchaseOrders, 
    stockHistory,
    adjustStock, 
    processReturnInspection, 
    createPurchaseOrder, 
    receivePurchaseOrder 
  } = useAkira();

  const [activeTab, setActiveTab] = useState('matrix'); // 'matrix' | 'quarantine' | 'forecasting' | 'purchasing' | 'history'
  const [searchQuery, setSearchQuery] = useState('');
  const [adjustModalProduct, setAdjustModalProduct] = useState(null);
  const [adjustNewCount, setAdjustNewCount] = useState(0);
  const [adjustReason, setAdjustReason] = useState('Inventaire physique périodique');

  const [poModalOpen, setPoModalOpen] = useState(false);
  const [newPoData, setNewPoData] = useState({
    supplierId: suppliers[0]?.id || 'sup-01',
    productId: products[0]?.id || 'prod-001',
    quantity: 100,
    unitCostDZD: 3000,
  });

  // Calculate high-level inventory totals
  const totalValuationDZD = products.reduce((sum, p) => sum + (p.availableStock * (p.costPrice || 2500)), 0);
  const totalAvailableUnits = products.reduce((sum, p) => sum + p.availableStock, 0);
  const totalReservedUnits = products.reduce((sum, p) => sum + p.reservedStock, 0);
  const totalIncomingUnits = products.reduce((sum, p) => sum + p.incomingStock, 0);
  const lowStockItems = products.filter(p => p.availableStock <= (p.minThreshold || 10));

  // Returned parcels pending inspection (Quarantine)
  const quarantinedOrders = orders.filter(o => o.status === 'Returned' && o.restockStatus === 'Quarantined');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdjust = (prod) => {
    setAdjustModalProduct(prod);
    setAdjustNewCount(prod.availableStock);
  };

  const handleSaveAdjust = (e) => {
    e.preventDefault();
    if (adjustModalProduct) {
      adjustStock(adjustModalProduct.id, parseInt(adjustNewCount, 10), adjustReason);
      setAdjustModalProduct(null);
    }
  };

  const handleCreatePoSubmit = (e) => {
    e.preventDefault();
    const sup = suppliers.find(s => s.id === newPoData.supplierId);
    const prod = products.find(p => p.id === newPoData.productId);
    createPurchaseOrder({
      ...newPoData,
      supplierName: sup?.name || "Fournisseur",
      productName: prod?.name || "Produit",
      totalCostDZD: newPoData.quantity * newPoData.unitCostDZD,
      expectedArrival: new Date(Date.now() + 7 * 86400000).toISOString(),
      trackingNumber: `DZCARGO-${Math.floor(100000 + Math.random() * 900000)}`
    });
    setPoModalOpen(false);
  };

  const handleExportCSV = () => {
    const headers = "SKU,Nom,Categorie,Disponible,Reserve,EnArrivage,Vendus,Retours,Endommages,PrixAchatDZD,PrixVenteDZD,MargeBrutePct\n";
    const rows = products.map(p => {
      const margin = (((p.price - p.costPrice) / p.price) * 100).toFixed(1);
      return `${p.sku},"${p.name}",${p.category},${p.availableStock},${p.reservedStock},${p.incomingStock},${p.soldQuantity},${p.returnedQuantity},${p.damagedQuantity},${p.costPrice},${p.price},${margin}%`;
    }).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `akira-inventaire-stock-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-akira-blue/20 text-akira-cyan text-[10px] font-mono uppercase font-bold border border-akira-blue/30">
              Module V4 • Feature Three
            </span>
            <span className="text-xs font-mono text-akira-text-muted">/dashboard/inventory</span>
          </div>
          <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight mt-1">
            Smart Inventory & Quarantaine Retours
          </h1>
          <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
            Réservation automatique COD, workflow d'inspection des retours et prévisions de réapprovisionnement.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setPoModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-akira-blue hover:bg-akira-blue-light text-white text-xs font-mono font-semibold transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nouveau Bon de Commande (PO)</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-akira-card border border-white/10 hover:border-akira-blue text-xs font-mono text-white transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Low Stock Alerts Banner (Mandated by Section 28) */}
      {lowStockItems.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start justify-between gap-4 text-xs font-mono">
          <div className="flex items-start gap-3 text-amber-300">
            <AlertTriangle className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
            <div>
              <strong className="font-bold uppercase tracking-wider block">
                {lowStockItems.length} Référence(s) sous le seuil d'alerte configuré !
              </strong>
              <span className="text-amber-200/80">
                {lowStockItems.map(p => `${p.name} (${p.availableStock} unités restantes)`).join(' • ')}
              </span>
            </div>
          </div>
          <button 
            onClick={() => setActiveTab('purchasing')}
            className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs shrink-0 font-bold transition"
          >
            Commander Fournisseur
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="p-4 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] font-mono uppercase text-akira-text-muted">Stock Vendable Disponible</span>
          <div className="text-2xl font-black font-display text-white">{totalAvailableUnits}</div>
          <span className="text-[10px] font-mono text-emerald-400">Prêt à l'expédition</span>
        </div>

        <div className="p-4 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] font-mono uppercase text-akira-text-muted">Stock Réservé (En Cours)</span>
          <div className="text-2xl font-black font-display text-akira-cyan">{totalReservedUnits}</div>
          <span className="text-[10px] font-mono text-akira-text-secondary">Bloqué sur commandes COD</span>
        </div>

        <div className="p-4 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] font-mono uppercase text-akira-text-muted">En Transit / Arrivage</span>
          <div className="text-2xl font-black font-display text-purple-400">+{totalIncomingUnits}</div>
          <span className="text-[10px] font-mono text-purple-300">Bons de commande émis</span>
        </div>

        <div className="p-4 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] font-mono uppercase text-akira-text-muted">Colis en Quarantaine</span>
          <div className="text-2xl font-black font-display text-rose-400">{quarantinedOrders.length}</div>
          <span className="text-[10px] font-mono text-rose-300">Inspection requise</span>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0b1424] to-akira-card border border-akira-blue/30 space-y-1">
          <span className="text-[10px] font-mono uppercase text-akira-cyan font-bold">Valorisation au Coût</span>
          <div className="text-2xl font-black font-display text-emerald-400">
            {totalValuationDZD.toLocaleString()} <span className="text-xs font-mono">DZD</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-300">Capital immobilisé</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 gap-6 text-xs font-mono overflow-x-auto no-scrollbar">
        {[
          { id: 'matrix', label: `MATRICE DE STOCK (${products.length})` },
          { id: 'quarantaine', label: `QUARANTAINE & RETOURS (${quarantinedOrders.length})`, highlight: quarantinedOrders.length > 0 },
          { id: 'forecasting', label: 'PRÉVISIONS DE RUPTURE & DEMANDE' },
          { id: 'purchasing', label: `APPROVISIONNEMENT & PO (${purchaseOrders.length})` },
          { id: 'history', label: 'HISTORIQUE DES MOUVEMENTS' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 font-semibold transition shrink-0 flex items-center gap-1.5 ${
              activeTab === tab.id
                ? 'text-akira-cyan border-b-2 border-akira-cyan'
                : 'text-akira-text-muted hover:text-white'
            }`}
          >
            <span>{tab.label}</span>
            {tab.highlight && <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />}
          </button>
        ))}
      </div>

      {/* TAB 1: PRODUCT INVENTORY MATRIX */}
      {activeTab === 'matrix' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative max-w-sm w-full">
              <Search className="w-3.5 h-3.5 text-akira-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher produit ou SKU..."
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-akira-card border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-akira-blue"
              />
            </div>
            <span className="text-[11px] font-mono text-akira-text-muted">
              Règle : Réservation automatique à la commande COD
            </span>
          </div>

          <div className="bg-akira-card border border-white/10 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
                    <th className="py-3.5 px-4">SKU / Référence</th>
                    <th className="py-3.5 px-4">Produit</th>
                    <th className="py-3.5 px-4">Disponible</th>
                    <th className="py-3.5 px-4">Réservé</th>
                    <th className="py-3.5 px-4">En Arrivage</th>
                    <th className="py-3.5 px-4">Vendus</th>
                    <th className="py-3.5 px-4">Retours Reçus</th>
                    <th className="py-3.5 px-4">Endommagés</th>
                    <th className="py-3.5 px-4">Coût Unitaire</th>
                    <th className="py-3.5 px-4">Marge Brute</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredProducts.map((p) => {
                    const isLow = p.availableStock <= p.minThreshold;
                    const isCritical = p.availableStock < 5;
                    const grossMargin = (((p.price - p.costPrice) / p.price) * 100).toFixed(1);

                    return (
                      <tr key={p.id} className="hover:bg-white/[0.02] transition">
                        <td className="py-3.5 px-4 font-bold text-akira-cyan">{p.sku}</td>
                        <td className="py-3.5 px-4 font-sans font-medium text-white max-w-[200px] truncate">
                          {p.name}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`inline-flex items-center gap-1 font-bold ${
                            isCritical ? 'text-rose-400 font-black' : isLow ? 'text-amber-400' : 'text-emerald-400'
                          }`}>
                            {p.availableStock} unités
                            {isCritical && <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-akira-text-secondary">{p.reservedStock}</td>
                        <td className="py-3.5 px-4 text-purple-400">+{p.incomingStock}</td>
                        <td className="py-3.5 px-4 text-white">{p.soldQuantity}</td>
                        <td className="py-3.5 px-4 text-akira-text-muted">{p.returnedQuantity}</td>
                        <td className="py-3.5 px-4 text-rose-400">{p.damagedQuantity}</td>
                        <td className="py-3.5 px-4 text-akira-text-secondary">{p.costPrice.toLocaleString()} DZD</td>
                        <td className="py-3.5 px-4 font-bold text-emerald-400">{grossMargin}%</td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => handleOpenAdjust(p)}
                            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white text-[11px] font-mono transition border border-white/5"
                          >
                            Ajuster
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: QUARANTAINE & RETURN INSPECTION WORKFLOW (Section 28) */}
      {activeTab === 'quarantaine' && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 font-mono flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold uppercase text-white">
                Protocole de Quarantaine AKIRA V4 : Ne jamais réintégrer aveuglément
              </strong>
              Tout colis non livré ou retourné par Yalidine/ZR Express doit subir une inspection physique avant d'être réintégré dans le stock vendable ou comptabilisé en dégradation matérielle.
            </div>
          </div>

          {quarantinedOrders.length === 0 ? (
            <div className="py-16 text-center bg-akira-card border border-white/10 rounded-3xl space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-base font-bold font-display text-white">Aucun Colis en Quarantaine</h3>
              <p className="text-xs text-akira-text-muted font-mono">
                Tous les retours reçus ont été vérifiés et réconciliés.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {quarantinedOrders.map((ord) => {
                const item = ord.items[0];
                return (
                  <div key={ord.id} className="p-6 rounded-2xl bg-akira-card border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-white text-base font-mono">{ord.id}</span>
                        <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-mono font-bold">
                          Colis Retourné ({ord.courier})
                        </span>
                        <span className="text-xs font-mono text-akira-text-muted">
                          Suivi : {ord.trackingId}
                        </span>
                      </div>

                      <div className="text-xs text-akira-text-secondary font-sans">
                        Client : <strong className="text-white">{ord.customerName}</strong> ({ord.wilayaName}) • Motif : <span className="text-rose-300">{ord.returnReason}</span>
                      </div>

                      <div className="text-xs font-mono text-akira-cyan">
                        Article : {item?.name} (Qté : {item?.qty || 1})
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        onClick={() => processReturnInspection(ord.id, item?.productId, item?.qty || 1, 'restock', 'Emballage intact, réintégration')}
                        className="px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold transition flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Réintégrer en Stock Vendable</span>
                      </button>

                      <button
                        onClick={() => processReturnInspection(ord.id, item?.productId, item?.qty || 1, 'damaged', 'Colis ouvert / produit endommagé')}
                        className="px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-mono text-xs font-bold transition flex items-center gap-1.5"
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Marquer comme Endommagé</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: INVENTORY FORECASTING (Section 28) */}
      {activeTab === 'forecasting' && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-akira-blue/10 border border-akira-blue/30 text-xs text-akira-cyan font-mono">
            ℹ️ <strong>Moteur Prédictif Distinct des Faits :</strong> Les estimations ci-dessous sont calculées sur la vélocité des ventes des 30 derniers jours et les délais moyens déclarés par vos fournisseurs.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((p) => {
              const dailyVelocity = Math.max(0.5, (p.soldQuantity / 30)).toFixed(1);
              const daysRemaining = Math.round(p.availableStock / parseFloat(dailyVelocity));
              const stockoutDate = new Date(Date.now() + daysRemaining * 86400000).toLocaleDateString('fr-DZ', { day: 'numeric', month: 'short' });
              const recommendedReorder = Math.round(parseFloat(dailyVelocity) * (p.leadTimeDays + 14));

              return (
                <div key={p.id} className="p-6 rounded-2xl bg-akira-card border border-white/10 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-base font-bold font-display text-white">{p.name}</h4>
                      <span className="text-xs font-mono text-akira-cyan">{p.sku}</span>
                    </div>
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                      daysRemaining <= 5 ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' : 'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      Rupture dans ~{daysRemaining} jours
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs font-mono pt-2 border-t border-white/5">
                    <div>
                      <span className="text-akira-text-muted text-[10px]">Vélocité Journalière</span>
                      <div className="font-bold text-white">{dailyVelocity} unités / j</div>
                    </div>
                    <div>
                      <span className="text-akira-text-muted text-[10px]">Date Rupture Estimée</span>
                      <div className="font-bold text-rose-400">{stockoutDate}</div>
                    </div>
                    <div>
                      <span className="text-akira-text-muted text-[10px]">Réappro Recommandé</span>
                      <div className="font-bold text-akira-cyan">+{recommendedReorder} unités</div>
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-akira-text-muted border-t border-white/5 pt-2 flex justify-between">
                    <span>Fournisseur : {p.supplierName}</span>
                    <span>Délai d'acheminement : {p.leadTimeDays} jours</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: PURCHASING & SUPPLIERS */}
      {activeTab === 'purchasing' && (
        <div className="space-y-6">
          <div className="bg-akira-card border border-white/10 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-sm font-bold font-display text-white uppercase">
                Bons de Commande Fournisseurs (Purchase Orders)
              </h3>
              <button
                onClick={() => setPoModalOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-akira-blue text-white text-xs font-mono font-semibold"
              >
                + Émettre un Bon de Commande
              </button>
            </div>

            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
                  <th className="py-3 px-4">N° PO</th>
                  <th className="py-3 px-4">Fournisseur</th>
                  <th className="py-3 px-4">Produit</th>
                  <th className="py-3 px-4">Quantité</th>
                  <th className="py-3 px-4">Coût Total</th>
                  <th className="py-3 px-4">Arrivée Prévue</th>
                  <th className="py-3 px-4">Statut</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {purchaseOrders.map((po) => (
                  <tr key={po.id} className="hover:bg-white/[0.02]">
                    <td className="py-3.5 px-4 font-bold text-akira-cyan">{po.id}</td>
                    <td className="py-3.5 px-4 text-white">{po.supplierName}</td>
                    <td className="py-3.5 px-4 font-sans text-akira-text-secondary">{po.productName}</td>
                    <td className="py-3.5 px-4 font-bold text-white">{po.quantity} unités</td>
                    <td className="py-3.5 px-4 text-emerald-400 font-bold">{po.totalCostDZD.toLocaleString()} DZD</td>
                    <td className="py-3.5 px-4 text-akira-text-muted">
                      {new Date(po.expectedArrival).toLocaleDateString('fr-DZ')}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        po.status === 'Received' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-purple-500/20 text-purple-300'
                      }`}>
                        {po.status === 'Received' ? 'Reçu & Stocké' : 'En Transit Hub'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {po.status !== 'Received' && (
                        <button
                          onClick={() => receivePurchaseOrder(po.id)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-400 text-[11px] font-mono font-bold transition"
                        >
                          Enregistrer Réception
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: STOCK HISTORY LOG */}
      {activeTab === 'history' && (
        <div className="bg-akira-card border border-white/10 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-white/10">
            <h3 className="text-sm font-bold font-display text-white uppercase">
              Registre d'Audit des Mouvements de Stock
            </h3>
          </div>
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
                <th className="py-3 px-4">Horodatage</th>
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Variation</th>
                <th className="py-3 px-4">Type d'Opération</th>
                <th className="py-3 px-4">Référence</th>
                <th className="py-3 px-4">Opérateur / Déclencheur</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {stockHistory.map((mov) => (
                <tr key={mov.id} className="hover:bg-white/[0.02]">
                  <td className="py-3 px-4 text-akira-text-muted">{mov.date}</td>
                  <td className="py-3 px-4 font-bold text-white">{mov.sku}</td>
                  <td className={`py-3 px-4 font-bold ${
                    mov.change > 0 ? 'text-emerald-400' : mov.change < 0 ? 'text-rose-400' : 'text-akira-text-muted'
                  }`}>
                    {mov.change > 0 ? `+${mov.change}` : mov.change}
                  </td>
                  <td className="py-3 px-4 text-akira-text-primary">{mov.type}</td>
                  <td className="py-3 px-4 text-akira-cyan">{mov.reference}</td>
                  <td className="py-3 px-4 text-akira-text-muted">{mov.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Manual Stock Adjust Modal */}
      {adjustModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b0e17] border border-white/10 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold font-display text-white">
              Ajustement de Stock : {adjustModalProduct.name}
            </h3>
            <form onSubmit={handleSaveAdjust} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-akira-text-secondary mb-1">
                  Nouveau Stock Disponible Réel
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={adjustNewCount}
                  onChange={(e) => setAdjustNewCount(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#07080d] border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-akira-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-akira-text-secondary mb-1">
                  Motif de l'Ajustement
                </label>
                <select
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#07080d] border border-white/10 text-white font-sans text-xs focus:outline-none focus:border-akira-blue"
                >
                  <option value="Inventaire physique périodique">Inventaire physique périodique</option>
                  <option value="Casse / Dégradation entrepôt">Casse / Dégradation entrepôt</option>
                  <option value="Échantillon commercial ou cadeau">Échantillon commercial ou cadeau</option>
                  <option value="Correction d'erreur de saisie">Correction d'erreur de saisie</option>
                </select>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAdjustModalProduct(null)}
                  className="w-1/2 py-2 rounded-xl bg-white/5 text-akira-text-muted hover:text-white text-xs font-mono"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2 rounded-xl bg-akira-blue text-white text-xs font-mono font-bold hover:bg-akira-blue-light transition"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create PO Modal */}
      {poModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b0e17] border border-white/10 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold font-display text-white">
              Émission Bon de Commande Fournisseur (Purchase Order)
            </h3>
            <form onSubmit={handleCreatePoSubmit} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-akira-text-secondary mb-1">Fournisseur Partenaire</label>
                <select
                  value={newPoData.supplierId}
                  onChange={(e) => setNewPoData({ ...newPoData, supplierId: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#07080d] border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-akira-blue"
                >
                  {suppliers.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.country})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-akira-text-secondary mb-1">Produit à Réapprovisionner</label>
                <select
                  value={newPoData.productId}
                  onChange={(e) => setNewPoData({ ...newPoData, productId: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#07080d] border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-akira-blue"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-akira-text-secondary mb-1">Quantité (Unités)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newPoData.quantity}
                    onChange={(e) => setNewPoData({ ...newPoData, quantity: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#07080d] border border-white/10 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-akira-text-secondary mb-1">Coût d'Achat Unitaire (DZD)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newPoData.unitCostDZD}
                    onChange={(e) => setNewPoData({ ...newPoData, unitCostDZD: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#07080d] border border-white/10 text-white text-sm"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-akira-card border border-white/5 flex justify-between font-bold text-white text-xs">
                <span>Coût Total d'Acquisition :</span>
                <span className="text-emerald-400">{(newPoData.quantity * newPoData.unitCostDZD).toLocaleString()} DZD</span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPoModalOpen(false)}
                  className="w-1/2 py-2.5 rounded-xl bg-white/5 text-akira-text-muted hover:text-white"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-xl bg-akira-blue text-white font-bold hover:bg-akira-blue-light transition"
                >
                  Émettre Bon de Commande
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

