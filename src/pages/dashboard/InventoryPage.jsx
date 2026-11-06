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
  Package, 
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
    const headers = "SKU,Nom,Categorie,Disponible,Reserve,PrixVenteDZD,MargeBrutePct\n";
    const rows = products.map(p => {
      const margin = (((p.price - p.costPrice) / (p.price || 1)) * 100).toFixed(1);
      return `${p.sku},"${p.name}",${p.category},${p.availableStock},${p.reservedStock},${p.price},${margin}%`;
    }).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `akira-inventaire-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <Boxes className="w-3.5 h-3.5" />
              Gestion des Stocks &amp; Quarantaine
            </span>
            <span className="text-xs text-[#a69580]">Multi-Emplacements</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2" style={{ fontFamily: 'Syne, sans-serif' }}>
            Inventaire &amp; Contrôle des Retours
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Réservation automatique COD, workflow d'inspection des retours transporteurs et réapprovisionnements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setPoModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] text-xs font-semibold shadow-lg shadow-[#804d2a]/25 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nouveau Bon de Commande</span>
          </button>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] text-xs font-semibold transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#c8864e]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-1">
          <span className="text-xs text-[#a69580] font-medium">Valeur Marchande du Stock</span>
          <div className="text-2xl font-black text-[#fbf7f0] tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {(totalValuationDZD || 0).toLocaleString()} <span className="text-sm font-normal text-[#a69580]">DZD</span>
          </div>
          <span className="text-xs text-[#a69580] block">Coût d'achat HT valorisé</span>
        </div>

        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-1">
          <span className="text-xs text-[#a69580] font-medium">Unités Physiques Disponibles</span>
          <div className="text-2xl font-black text-emerald-400 tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {totalAvailableUnits} <span className="text-sm font-normal text-emerald-400/70">pièces</span>
          </div>
          <span className="text-xs text-emerald-400/80 font-medium block">Prêtes à être expédiées</span>
        </div>

        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-1">
          <span className="text-xs text-[#a69580] font-medium">Réservations COD en Transit</span>
          <div className="text-2xl font-black text-[#c8864e] tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {totalReservedUnits} <span className="text-sm font-normal text-[#c8864e]/70">unités</span>
          </div>
          <span className="text-xs text-[#a69580] block">Colis chez Yalidine &amp; ZR</span>
        </div>

        <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-1">
          <span className="text-xs text-[#a69580] font-medium">Alertes Stock Critique</span>
          <div className="text-2xl font-black text-rose-400 tabular-nums tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {lowStockItems.length} <span className="text-sm font-normal text-rose-400/70">SKUs</span>
          </div>
          <span className="text-xs text-rose-300/80 font-medium block">Réapprovisionnement requis</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-[rgba(230,185,141,0.1)] pb-3">
        {[
          { id: 'matrix', label: `Matrice des Stocks (${products.length})` },
          { id: 'quarantine', label: `Quarantaine Retours (${quarantinedOrders.length})` },
          { id: 'orders', label: `Bons Fournisseurs (${purchaseOrders.length})` },
          { id: 'history', label: 'Historique des Mouvements' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-[#804d2a] to-[#6b3f20] text-[#fbf7f0] shadow-md shadow-[#804d2a]/25'
                : 'text-[#ded2be] hover:text-[#fbf7f0] hover:bg-[#18130e]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab: Matrix */}
      {activeTab === 'matrix' && (
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[rgba(230,185,141,0.1)] pb-4">
            <h3 className="text-base font-bold text-[#fbf7f0] tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
              Inventaire Global Multi-SKU
            </h3>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#a69580] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par nom ou SKU..."
                className="pl-9 pr-4 py-2 rounded-full bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] text-xs placeholder-[#a69580]/50 outline-none focus:border-[#804d2a] transition"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[rgba(230,185,141,0.1)] text-[#a69580] text-xs font-semibold uppercase tracking-wider bg-[#18130e]/60">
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
              <tbody className="divide-y divide-[rgba(230,185,141,0.06)]">
                {filteredProducts.map((p) => {
                  const margin = (((p.price - p.costPrice) / (p.price || 1)) * 100).toFixed(1);
                  const isLow = p.availableStock <= (p.minThreshold || 10);
                  return (
                    <tr key={p.id} className="hover:bg-[#18130e]/40 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-[#c8864e] font-bold">{p.sku}</td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-[#fbf7f0] block">{p.name}</span>
                        <span className="text-[11px] text-[#a69580]">{p.category}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`font-mono font-bold text-sm ${isLow ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {p.availableStock}
                        </span>
                        {isLow && <span className="text-[10px] text-rose-400 block font-semibold">Seuil bas</span>}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#ded2be]">{p.reservedStock}</td>
                      <td className="py-3.5 px-4 font-mono text-[#a69580]">+{p.incomingStock}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-[#fbf7f0]">{(p.price || 0).toLocaleString()} DZD</td>
                      <td className="py-3.5 px-4 font-mono text-emerald-400 font-semibold">{margin}%</td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => handleOpenAdjust(p)}
                          className="px-4 py-1.5 rounded-full bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] text-xs font-medium transition cursor-pointer"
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
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xl">
          <div className="border-b border-[rgba(230,185,141,0.1)] pb-4">
            <h3 className="text-base font-bold text-[#fbf7f0] tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
              Colis Retournés en Quarantaine d'Inspection
            </h3>
            <p className="text-xs text-[#a69580] mt-0.5">Vérifiez l'état du produit avant réintégration en stock vendable ou mise au rebut</p>
          </div>

          {quarantinedOrders.length === 0 ? (
            <div className="p-8 text-center text-[#a69580] text-xs">
              Aucun colis en quarantaine d'inspection pour le moment.
            </div>
          ) : (
            <div className="space-y-4">
              {quarantinedOrders.map(o => (
                <div key={o.id} className="p-5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#fbf7f0]">{o.id}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] bg-rose-500/15 text-rose-400 font-semibold border border-rose-500/30">
                        Retour Transporteur
                      </span>
                    </div>
                    <div className="text-xs text-[#ded2be]">
                      {o.customerName} • {o.wilayaName} • Montant : {(o.total || 0).toLocaleString()} DZD
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => processReturnInspection(o.id, 'restock')}
                      className="px-4 py-2 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-semibold transition cursor-pointer"
                    >
                      Remettre en Vente (Parfait État)
                    </button>
                    <button
                      onClick={() => processReturnInspection(o.id, 'damaged')}
                      className="px-4 py-2 rounded-full bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-400 text-xs font-semibold transition cursor-pointer"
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
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xl">
          <div className="border-b border-[rgba(230,185,141,0.1)] pb-4">
            <h3 className="text-base font-bold text-[#fbf7f0] tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
              Bons de Commande Fournisseurs (PO)
            </h3>
            <p className="text-xs text-[#a69580] mt-0.5">Suivi des réceptions d'approvisionnement</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[rgba(230,185,141,0.1)] text-[#a69580] text-xs font-semibold uppercase tracking-wider bg-[#18130e]/60">
                  <th className="py-3 px-4">Référence</th>
                  <th className="py-3 px-4">Fournisseur</th>
                  <th className="py-3 px-4">Article</th>
                  <th className="py-3 px-4">Quantité</th>
                  <th className="py-3 px-4">Coût Total</th>
                  <th className="py-3 px-4">Statut</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(230,185,141,0.06)]">
                {purchaseOrders.map((po) => (
                  <tr key={po.id} className="hover:bg-[#18130e]/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#c8864e]">{po.id}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#fbf7f0]">{po.supplierName}</td>
                    <td className="py-3.5 px-4 text-[#ded2be]">{po.productName}</td>
                    <td className="py-3.5 px-4 font-mono text-[#fbf7f0]">{po.quantity} unités</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">{(po.totalCostDZD || 0).toLocaleString()} DZD</td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${po.status === 'Received' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30'}`}>
                        {po.status === 'Received' ? 'Réceptionné' : 'En Transit'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {po.status !== 'Received' && (
                        <button
                          onClick={() => receivePurchaseOrder(po.id)}
                          className="px-3.5 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-semibold transition cursor-pointer"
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

      {/* Tab: History */}
      {activeTab === 'history' && (
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xl">
          <div className="border-b border-[rgba(230,185,141,0.1)] pb-4">
            <h3 className="text-base font-bold text-[#fbf7f0] tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
              Registre des Mouvements de Stock
            </h3>
            <p className="text-xs text-[#a69580] mt-0.5">Audit immuable des variations d'inventaire</p>
          </div>

          <div className="space-y-3">
            {stockHistory.slice(0, 10).map((h) => (
              <div key={h.id} className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.08)] flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#fbf7f0] block">{h.productName} ({h.sku})</span>
                  <span className="text-[#a69580]">{h.reason} • {new Date(h.timestamp).toLocaleString()}</span>
                </div>
                <div className={`font-mono font-bold text-sm ${h.delta > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {h.delta > 0 ? `+${h.delta}` : h.delta}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Manual Stock Adjust Modal */}
      {adjustModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.2)] rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.1)] pb-4">
              <h3 className="text-base font-bold text-[#fbf7f0] tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
                Ajuster le Stock : {adjustModalProduct.name}
              </h3>
              <button onClick={() => setAdjustModalProduct(null)} className="text-[#a69580] hover:text-[#fbf7f0] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAdjust} className="space-y-4 text-xs">
              <div>
                <label className="text-[#ded2be] block mb-1 font-medium">Nouveau Stock Physique Disponible</label>
                <input type="number" min="0" required value={adjustNewCount} onChange={(e) => setAdjustNewCount(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] font-mono text-sm outline-none focus:border-[#804d2a] transition" />
              </div>

              <div>
                <label className="text-[#ded2be] block mb-1 font-medium">Motif de la Régularisation</label>
                <select value={adjustReason} onChange={(e) => setAdjustReason(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] text-xs outline-none focus:border-[#804d2a] transition cursor-pointer">
                  <option value="Inventaire physique périodique">Inventaire physique périodique</option>
                  <option value="Casse / perte en entrepôt">Casse / perte en entrepôt</option>
                  <option value="Don commercial ou cadeau">Don commercial ou cadeau</option>
                  <option value="Correction d'erreur de saisie">Correction d'erreur de saisie</option>
                </select>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button type="button" onClick={() => setAdjustModalProduct(null)} className="w-1/2 py-2.5 rounded-full bg-[#18130e] hover:bg-[#221811] text-[#ded2be] text-xs font-semibold transition cursor-pointer">Annuler</button>
                <button type="submit" className="w-1/2 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] text-xs font-semibold shadow-lg shadow-[#804d2a]/25 transition cursor-pointer">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create PO Modal */}
      {poModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.2)] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.1)] pb-4">
              <h3 className="text-base font-bold text-[#fbf7f0] tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
                Bon de Commande Fournisseur (PO)
              </h3>
              <button onClick={() => setPoModalOpen(false)} className="text-[#a69580] hover:text-[#fbf7f0] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePoSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-[#ded2be] block mb-1 font-medium">Fournisseur Partenaire</label>
                <select value={newPoData.supplierId} onChange={(e) => setNewPoData({ ...newPoData, supplierId: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] text-xs outline-none focus:border-[#804d2a] transition cursor-pointer">
                  {suppliers.map(s => (<option key={s.id} value={s.id}>{s.name} ({s.country})</option>))}
                </select>
              </div>

              <div>
                <label className="text-[#ded2be] block mb-1 font-medium">Produit à Réapprovisionner</label>
                <select value={newPoData.productId} onChange={(e) => setNewPoData({ ...newPoData, productId: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] text-xs outline-none focus:border-[#804d2a] transition cursor-pointer">
                  {products.map(p => (<option key={p.id} value={p.id}>{p.name} ({p.sku})</option>))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#ded2be] block mb-1 font-medium">Quantité (Unités)</label>
                  <input type="number" min="1" required value={newPoData.quantity} onChange={(e) => setNewPoData({ ...newPoData, quantity: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] font-mono text-xs outline-none focus:border-[#804d2a] transition" />
                </div>
                <div>
                  <label className="text-[#ded2be] block mb-1 font-medium">Coût Unitaire (DZD)</label>
                  <input type="number" min="1" required value={newPoData.unitCostDZD} onChange={(e) => setNewPoData({ ...newPoData, unitCostDZD: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] font-mono text-xs outline-none focus:border-[#804d2a] transition" />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] flex justify-between items-center text-xs">
                <span className="text-[#ded2be]">Total Estimé :</span>
                <span className="text-base font-bold text-emerald-400 font-mono">{(newPoData.quantity * newPoData.unitCostDZD).toLocaleString()} DZD</span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button type="button" onClick={() => setPoModalOpen(false)} className="w-1/2 py-2.5 rounded-full bg-[#18130e] hover:bg-[#221811] text-[#ded2be] text-xs font-semibold transition cursor-pointer">Annuler</button>
                <button type="submit" className="w-1/2 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] text-xs font-semibold shadow-lg shadow-[#804d2a]/25 transition cursor-pointer">Émettre Bon de Commande</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}