import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  Boxes, 
  AlertTriangle, 
  Plus, 
  Download, 
  Search, 
  CheckCircle2, 
  ShieldAlert, 
  DollarSign,
  Package,
  Sparkles,
  ArrowRight,
  X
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

  const [activeTab, setActiveTab] = useState('matrix');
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

  const totalValuationDZD = products.reduce((sum, p) => sum + (p.availableStock * (p.costPrice || 2500)), 0);
  const totalAvailableUnits = products.reduce((sum, p) => sum + p.availableStock, 0);
  const totalReservedUnits = products.reduce((sum, p) => sum + p.reservedStock, 0);
  const totalIncomingUnits = products.reduce((sum, p) => sum + p.incomingStock, 0);
  const lowStockItems = products.filter(p => p.availableStock <= (p.minThreshold || 10));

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
    <div className="space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
              <Boxes className="w-3.5 h-3.5" />
              Gestion des Stocks & Quarantaine
            </span>
            <span className="text-xs text-white/40">Multi-Emplacements</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Inventaire & Contrôle des Retours
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            Réservation automatique COD, workflow d'inspection des retours transporteurs et réapprovisionnements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setPoModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white text-xs font-semibold shadow-lg shadow-[#c47c3e]/20 transition-all duration-200"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nouveau Bon de Commande</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-semibold transition"
          >
            <Download className="w-3.5 h-3.5 text-[#e8a46e]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-3xl bg-[#0b0e14] border border-white/[0.08] shadow-xl space-y-2">
          <span className="text-xs text-white/50 font-medium">Valeur Marchande du Stock</span>
          <div className="text-2xl sm:text-3xl font-black text-white tabular-nums tracking-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {totalValuationDZD.toLocaleString()} <span className="text-sm font-normal text-white/40">DZD</span>
          </div>
          <span className="text-xs text-white/40 block">Coût d'achat HT valorisé</span>
        </div>

        <div className="p-6 rounded-3xl bg-[#0b0e14] border border-white/[0.08] shadow-xl space-y-2">
          <span className="text-xs text-white/50 font-medium">Unités Physiques Disponibles</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums tracking-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {totalAvailableUnits} <span className="text-sm font-normal text-emerald-400/70">pièces</span>
          </div>
          <span className="text-xs text-emerald-400/80 font-medium block">Prêtes à être expédiées</span>
        </div>

        <div className="p-6 rounded-3xl bg-[#0b0e14] border border-white/[0.08] shadow-xl space-y-2">
          <span className="text-xs text-white/50 font-medium">Réservations COD en Transit</span>
          <div className="text-2xl sm:text-3xl font-black text-[#e8a46e] tabular-nums tracking-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {totalReservedUnits} <span className="text-sm font-normal text-[#e8a46e]/70">unités</span>
          </div>
          <span className="text-xs text-white/40 block">Colis chez Yalidine & ZR</span>
        </div>

        <div className="p-6 rounded-3xl bg-[#0b0e14] border border-white/[0.08] shadow-xl space-y-2">
          <span className="text-xs text-white/50 font-medium">Alertes Stock Critique</span>
          <div className="text-2xl sm:text-3xl font-black text-rose-400 tabular-nums tracking-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {lowStockItems.length} <span className="text-sm font-normal text-rose-400/70">SKUs</span>
          </div>
          <span className="text-xs text-rose-300/80 font-medium block">Réapprovisionnement requis</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-white/[0.06] pb-3">
        {[
          { id: 'matrix', label: `Matrice des Stocks (${products.length})` },
          { id: 'quarantine', label: `Quarantaine Retours (${quarantinedOrders.length})` },
          { id: 'orders', label: `Bons Fournisseurs (${purchaseOrders.length})` },
          { id: 'history', label: 'Historique des Mouvements' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-[#d89052] to-[#c47c3e] text-white shadow-md shadow-[#c47c3e]/20'
                : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab: Matrix */}
      {activeTab === 'matrix' && (
        <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
            <h3 
              className="text-base font-bold text-white tracking-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              Inventaire Global Multi-SKU
            </h3>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par nom ou SKU..."
                className="pl-9 pr-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-white text-xs placeholder-white/30 outline-none focus:border-[#c47c3e] transition"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/[0.08] text-white/50 text-xs font-semibold uppercase tracking-wider">
                  <th className="py-3 px-4">SKU</th>
                  <th className="py-3 px-4">Article</th>
                  <th className="py-3 px-4">Disponible</th>
                  <th className="py-3 px-4">Réservé COD</th>
                  <th className="py-3 px-4">Arrivage</th>
                  <th className="py-3 px-4">Prix Vente</th>
                  <th className="py-3 px-4">Marge</th>
                  <th className="py-3 px-4 text-right">Ajustement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {filteredProducts.map((p) => {
                  const margin = (((p.price - p.costPrice) / p.price) * 100).toFixed(1);
                  const isLow = p.availableStock <= (p.minThreshold || 10);
                  return (
                    <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 px-4 font-mono text-[#e8a46e] font-bold">{p.sku}</td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-white block">{p.name}</span>
                        <span className="text-[11px] text-white/40">{p.category}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`font-mono font-bold text-sm ${isLow ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {p.availableStock}
                        </span>
                        {isLow && <span className="text-[10px] text-rose-400 block font-semibold">Seuil bas</span>}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-white/80">{p.reservedStock}</td>
                      <td className="py-3.5 px-4 font-mono text-white/60">+{p.incomingStock}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-white">{p.price.toLocaleString()} DZD</td>
                      <td className="py-3.5 px-4 font-mono text-emerald-400 font-semibold">{margin}%</td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => handleOpenAdjust(p)}
                          className="px-4 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-medium transition"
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
      )}

      {/* Tab: Quarantine */}
      {activeTab === 'quarantine' && (
        <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xl">
          <div className="border-b border-white/[0.06] pb-4">
            <h3 
              className="text-base font-bold text-white tracking-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              Colis Retournés en Quarantaine d'Inspection
            </h3>
            <p className="text-xs text-white/50 mt-0.5">Vérifiez l'état du produit avant réintégration en stock vendable ou mise au rebut</p>
          </div>

          {quarantinedOrders.length === 0 ? (
            <div className="p-8 text-center text-white/40 text-xs">
              Aucun colis en quarantaine d'inspection pour le moment.
            </div>
          ) : (
            <div className="space-y-4">
              {quarantinedOrders.map(o => (
                <div key={o.id} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white">{o.id}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] bg-rose-500/15 text-rose-400 font-semibold border border-rose-500/30">
                        Retour Transporteur
                      </span>
                    </div>
                    <div className="text-xs text-white/70">
                      {o.customerName} • {o.wilayaName} • Montant : {o.total.toLocaleString()} DZD
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => processReturnInspection(o.id, 'restock')}
                      className="px-4 py-2 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-semibold transition"
                    >
                      Remettre en Vente (Parfait État)
                    </button>
                    <button
                      onClick={() => processReturnInspection(o.id, 'damaged')}
                      className="px-4 py-2 rounded-full bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-400 text-xs font-semibold transition"
                    >
                      Classer Endommagé
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Purchase Orders */}
      {activeTab === 'orders' && (
        <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xl">
          <div className="border-b border-white/[0.06] pb-4">
            <h3 
              className="text-base font-bold text-white tracking-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              Bons de Commande Fournisseurs (PO)
            </h3>
            <p className="text-xs text-white/50 mt-0.5">Suivi des réceptions d'approvisionnement</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/[0.08] text-white/50 text-xs font-semibold uppercase tracking-wider">
                  <th className="py-3 px-4">Référence</th>
                  <th className="py-3 px-4">Fournisseur</th>
                  <th className="py-3 px-4">Article</th>
                  <th className="py-3 px-4">Quantité</th>
                  <th className="py-3 px-4">Coût Total</th>
                  <th className="py-3 px-4">Statut</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {purchaseOrders.map(po => (
                  <tr key={po.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4 font-mono text-[#e8a46e] font-bold">{po.id}</td>
                    <td className="py-3.5 px-4 text-white font-medium">{po.supplierName}</td>
                    <td className="py-3.5 px-4 text-white/80">{po.productName}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-white">{po.quantity} pcs</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">{po.totalCostDZD?.toLocaleString()} DZD</td>
                    <td className="py-3.5 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 ${
                        po.status === 'Received'
                          ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400'
                          : 'bg-[#c47c3e]/15 border border-[#c47c3e]/30 text-[#e8a46e]'
                      }`}>
                        {po.status === 'Received' ? 'Réceptionné' : 'En Acheminement'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {po.status !== 'Received' && (
                        <button
                          onClick={() => receivePurchaseOrder(po.id)}
                          className="px-4 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-semibold transition"
                        >
                          Valider Réception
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

      {/* Tab: Stock Movement History */}
      {activeTab === 'history' && (
        <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xl">
          <div className="border-b border-white/[0.06] pb-4">
            <h3 
              className="text-base font-bold text-white tracking-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              Journal d'Audit des Mouvements de Stock
            </h3>
            <p className="text-xs text-white/50 mt-0.5">Traçabilité complète des ajustements manuels et automatiques</p>
          </div>

          <div className="space-y-3">
            {stockHistory.map((h, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-white block">{h.productName}</span>
                  <span className="text-white/40 text-[11px]">{h.reason}</span>
                </div>
                <div className="text-right">
                  <span className={`font-mono font-bold block ${h.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {h.change >= 0 ? `+${h.change}` : h.change} pcs
                  </span>
                  <span className="text-[10px] text-white/40 font-mono">{h.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Adjust Stock Modal */}
      {adjustModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0b0e14] border border-white/[0.1] rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
              <h3 
                className="text-base font-bold text-white tracking-tight"
                style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
              >
                Ajustement Manuel de Stock
              </h3>
              <button onClick={() => setAdjustModalProduct(null)} className="text-white/40 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAdjust} className="space-y-4 text-xs">
              <div>
                <label className="text-white/60 block mb-1 font-medium">Article Sélectionné</label>
                <div className="font-semibold text-white text-sm">{adjustModalProduct.name} ({adjustModalProduct.sku})</div>
              </div>

              <div>
                <label className="text-white/60 block mb-1 font-medium">Nouvelle Quantité Disponible</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={adjustNewCount}
                  onChange={(e) => setAdjustNewCount(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-sm outline-none focus:border-[#c47c3e] transition"
                />
              </div>

              <div>
                <label className="text-white/60 block mb-1 font-medium">Motif de la Régularisation</label>
                <select
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#07080c] border border-white/10 text-white text-xs outline-none focus:border-[#c47c3e] transition"
                >
                  <option value="Inventaire physique périodique">Inventaire physique périodique</option>
                  <option value="Casse / perte en entrepôt">Casse / perte en entrepôt</option>
                  <option value="Don commercial ou cadeau">Don commercial ou cadeau</option>
                  <option value="Correction d'erreur de saisie">Correction d'erreur de saisie</option>
                </select>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAdjustModalProduct(null)}
                  className="w-1/2 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white/70 text-xs font-semibold transition"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white text-xs font-semibold shadow-lg shadow-[#c47c3e]/20 transition"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0b0e14] border border-white/[0.1] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
              <h3 
                className="text-base font-bold text-white tracking-tight"
                style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
              >
                Bon de Commande Fournisseur (PO)
              </h3>
              <button onClick={() => setPoModalOpen(false)} className="text-white/40 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePoSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-white/60 block mb-1 font-medium">Fournisseur Partenaire</label>
                <select
                  value={newPoData.supplierId}
                  onChange={(e) => setNewPoData({ ...newPoData, supplierId: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#07080c] border border-white/10 text-white text-xs outline-none focus:border-[#c47c3e] transition"
                >
                  {suppliers.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.country})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-white/60 block mb-1 font-medium">Produit à Réapprovisionner</label>
                <select
                  value={newPoData.productId}
                  onChange={(e) => setNewPoData({ ...newPoData, productId: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#07080c] border border-white/10 text-white text-xs outline-none focus:border-[#c47c3e] transition"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-white/60 block mb-1 font-medium">Quantité (Unités)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newPoData.quantity}
                    onChange={(e) => setNewPoData({ ...newPoData, quantity: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs outline-none focus:border-[#c47c3e] transition"
                  />
                </div>
                <div>
                  <label className="text-white/60 block mb-1 font-medium">Coût Unitaire (DZD)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newPoData.unitCostDZD}
                    onChange={(e) => setNewPoData({ ...newPoData, unitCostDZD: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs outline-none focus:border-[#c47c3e] transition"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex justify-between items-center text-xs">
                <span className="text-white/60">Total Estimé :</span>
                <span className="text-base font-bold text-emerald-400 font-mono">
                  {(newPoData.quantity * newPoData.unitCostDZD).toLocaleString()} DZD
                </span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPoModalOpen(false)}
                  className="w-1/2 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white/70 text-xs font-semibold transition"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white text-xs font-semibold shadow-lg shadow-[#c47c3e]/20 transition"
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
