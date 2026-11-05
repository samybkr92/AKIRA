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
  DollarSign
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
    <div className="space-y-6 font-mono text-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-[#0055FF] text-white text-[9px] uppercase font-bold tracking-wider">
              FEATURE THREE // INVENTAIRE & QUARANTAINE
            </span>
            <span className="text-white/40 text-[10px]">/dashboard/inventory</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mt-1">
            SMART INVENTORY & QUARANTAINE RETOURS
          </h1>
          <p className="text-xs text-[#A1A1A6] font-sans mt-0.5">
            Réservation automatique COD, workflow d'inspection des retours et prévisions de réapprovisionnement.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPoModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0055FF] hover:bg-[#0044DD] text-white text-xs uppercase font-bold tracking-wider transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>NOUVEAU BON DE COMMANDE (PO)</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-2 bg-black hover:bg-white hover:text-black border border-white/20 text-xs text-white transition uppercase"
          >
            <Download className="w-3.5 h-3.5 text-[#0055FF]" />
            <span>EXPORT CSV</span>
          </button>
        </div>
      </div>

      {/* Low Stock Alerts Banner (Mandated by Section 28) */}
      {lowStockItems.length > 0 && (
        <div className="p-3 bg-amber-500/10 border border-amber-500/40 flex items-start justify-between gap-4 text-xs font-mono">
          <div className="flex items-start gap-2.5 text-amber-300">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
            <div>
              <strong className="font-bold uppercase tracking-wider block">
                {lowStockItems.length} RÉFÉRENCE(S) SOUS LE SEUIL D'ALERTE CONFIGURÉ
              </strong>
              <span className="text-amber-200/80 text-[11px]">
                {lowStockItems.map(p => `${p.name} (${p.availableStock} unités restantes)`).join(' • ')}
              </span>
            </div>
          </div>
          <button 
            onClick={() => setActiveTab('purchasing')}
            className="px-3 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/50 text-[10px] shrink-0 font-bold uppercase transition"
          >
            Commander Fournisseur
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="p-4 bg-[#08080C] border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-white/40">Stock Vendable Disponible</span>
          <div className="text-2xl font-black text-white tabular-nums">{totalAvailableUnits}</div>
          <span className="text-[9px] text-emerald-400">Prêt à l'expédition</span>
        </div>

        <div className="p-4 bg-[#08080C] border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-white/40">Stock Réservé (En Cours)</span>
          <div className="text-2xl font-black text-[#0055FF] tabular-nums">{totalReservedUnits}</div>
          <span className="text-[9px] text-white/50">Bloqué sur commandes COD</span>
        </div>

        <div className="p-4 bg-[#08080C] border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-white/40">En Transit / Arrivage</span>
          <div className="text-2xl font-black text-purple-400 tabular-nums">+{totalIncomingUnits}</div>
          <span className="text-[9px] text-purple-300">Bons de commande émis</span>
        </div>

        <div className="p-4 bg-[#08080C] border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-white/40">Colis en Quarantaine</span>
          <div className="text-2xl font-black text-rose-400 tabular-nums">{quarantinedOrders.length}</div>
          <span className="text-[9px] text-rose-300">Inspection requise</span>
        </div>

        <div className="p-4 bg-[#08080C] border border-[#0055FF] space-y-1">
          <span className="text-[10px] uppercase text-[#0055FF] font-bold">Valorisation au Coût</span>
          <div className="text-2xl font-black text-emerald-400 tabular-nums">
            {totalValuationDZD.toLocaleString()} <span className="text-xs">DZD</span>
          </div>
          <span className="text-[9px] text-emerald-300">Capital immobilisé</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 gap-3 text-xs overflow-x-auto no-scrollbar">
        {[
          { id: 'matrix', label: `[01] MATRICE DE STOCK (${products.length})` },
          { id: 'quarantaine', label: `[02] QUARANTAINE & RETOURS (${quarantinedOrders.length})`, highlight: quarantinedOrders.length > 0 },
          { id: 'forecasting', label: '[03] PRÉVISIONS DE RUPTURE' },
          { id: 'purchasing', label: `[04] APPROVISIONNEMENT & PO (${purchaseOrders.length})` },
          { id: 'history', label: '[05] REGISTRE DES MOUVEMENTS' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 font-bold uppercase transition shrink-0 flex items-center gap-1.5 ${
              activeTab === tab.id
                ? 'text-white border-b-2 border-[#0055FF]'
                : 'text-white/40 hover:text-white'
            }`}
          >
            <span>{tab.label}</span>
            {tab.highlight && <span className="w-1.5 h-1.5 bg-rose-500 animate-pulse" />}
          </button>
        ))}
      </div>

      {/* TAB 1: PRODUCT INVENTORY MATRIX */}
      {activeTab === 'matrix' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative max-w-sm w-full">
              <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher produit ou SKU..."
                className="w-full pl-8 pr-3 py-1.5 bg-black border border-white/15 text-white text-xs outline-none focus:border-[#0055FF]"
              />
            </div>
            <span className="text-[10px] text-white/40">
              Règle : Réservation automatique à la commande COD
            </span>
          </div>

          <div className="bg-[#08080C] border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 uppercase text-[10px] bg-black">
                    <th className="py-2.5 px-3">SKU</th>
                    <th className="py-2.5 px-3">Produit</th>
                    <th className="py-2.5 px-3">Disponible</th>
                    <th className="py-2.5 px-3">Réservé</th>
                    <th className="py-2.5 px-3">En Arrivage</th>
                    <th className="py-2.5 px-3">Vendus</th>
                    <th className="py-2.5 px-3">Retours Reçus</th>
                    <th className="py-2.5 px-3">Endommagés</th>
                    <th className="py-2.5 px-3">Coût Unitaire</th>
                    <th className="py-2.5 px-3">Marge Brute</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredProducts.map((p) => {
                    const isLow = p.availableStock <= p.minThreshold;
                    const isCritical = p.availableStock < 5;
                    const grossMargin = (((p.price - p.costPrice) / p.price) * 100).toFixed(1);

                    return (
                      <tr key={p.id} className="hover:bg-white/[0.02] transition">
                        <td className="py-2.5 px-3 font-bold text-[#0055FF]">{p.sku}</td>
                        <td className="py-2.5 px-3 font-sans font-medium text-white max-w-[200px] truncate">
                          {p.name}
                        </td>
                        <td className="py-2.5 px-3">
                          <span className={`inline-flex items-center gap-1 font-bold tabular-nums ${
                            isCritical ? 'text-rose-400 font-black' : isLow ? 'text-amber-400' : 'text-emerald-400'
                          }`}>
                            {p.availableStock} unités
                            {isCritical && <span className="w-1.5 h-1.5 bg-rose-500 animate-ping" />}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-white/70 tabular-nums">{p.reservedStock}</td>
                        <td className="py-2.5 px-3 text-purple-400 tabular-nums">+{p.incomingStock}</td>
                        <td className="py-2.5 px-3 text-white tabular-nums">{p.soldQuantity}</td>
                        <td className="py-2.5 px-3 text-white/40 tabular-nums">{p.returnedQuantity}</td>
                        <td className="py-2.5 px-3 text-rose-400 tabular-nums">{p.damagedQuantity}</td>
                        <td className="py-2.5 px-3 text-white/70 tabular-nums">{p.costPrice.toLocaleString()} DZD</td>
                        <td className="py-2.5 px-3 font-bold text-emerald-400 tabular-nums">{grossMargin}%</td>
                        <td className="py-2.5 px-3 text-right">
                          <button
                            onClick={() => handleOpenAdjust(p)}
                            className="px-2 py-0.5 bg-white/5 hover:bg-white/10 text-white text-[10px] uppercase transition border border-white/10"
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
        <div className="space-y-4">
          <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 font-mono flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold uppercase text-white">
                Protocole de Quarantaine AKIRA V4 : Ne jamais réintégrer aveuglément
              </strong>
              Tout colis non livré ou retourné par Yalidine/ZR Express doit subir une inspection physique avant d'être réintégré dans le stock vendable ou comptabilisé en dégradation matérielle.
            </div>
          </div>

          {quarantinedOrders.length === 0 ? (
            <div className="py-12 text-center bg-[#08080C] border border-white/10 space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h3 className="text-sm font-bold uppercase text-white">Aucun Colis en Quarantaine</h3>
              <p className="text-xs text-white/50 font-mono">
                Tous les retours reçus ont été vérifiés et réconciliés.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {quarantinedOrders.map((ord) => {
                const item = ord.items[0];
                return (
                  <div key={ord.id} className="p-4 bg-[#08080C] border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm">{ord.id}</span>
                        <span className="px-1.5 py-0.2 bg-rose-500/20 text-rose-300 text-[9px] uppercase font-bold">
                          Retourné ({ord.courier})
                        </span>
                        <span className="text-[10px] text-white/40">
                          Suivi : {ord.trackingId}
                        </span>
                      </div>

                      <div className="text-xs text-white/70 font-sans">
                        Client : <strong className="text-white">{ord.customerName}</strong> ({ord.wilayaName}) • Motif : <span className="text-rose-300">{ord.returnReason}</span>
                      </div>

                      <div className="text-xs text-[#0055FF]">
                        Article : {item?.name} (Qté : {item?.qty || 1})
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => processReturnInspection(ord.id, item?.productId, item?.qty || 1, 'restock', 'Emballage intact, réintégration')}
                        className="px-3 py-2 bg-emerald-500/20 hover:bg-emerald-500 hover:text-black border border-emerald-500/40 text-emerald-300 font-bold text-xs uppercase transition flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Réintégrer Stock</span>
                      </button>

                      <button
                        onClick={() => processReturnInspection(ord.id, item?.productId, item?.qty || 1, 'damaged', 'Colis ouvert / produit endommagé')}
                        className="px-3 py-2 bg-rose-500/20 hover:bg-rose-500 hover:text-white border border-rose-500/40 text-rose-300 font-bold text-xs uppercase transition flex items-center gap-1.5"
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Marquer Endommagé</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: INVENTORY FORECASTING */}
      {activeTab === 'forecasting' && (
        <div className="space-y-4">
          <div className="p-3 bg-[#0055FF]/10 border border-[#0055FF]/30 text-xs text-[#0055FF] font-mono">
            ℹ️ <strong>Moteur Prédictif Distinct des Faits :</strong> Estimations calculées sur la vélocité des ventes des 30 derniers jours et les délais fournisseurs.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((p) => {
              const dailyVelocity = Math.max(0.5, (p.soldQuantity / 30)).toFixed(1);
              const daysRemaining = Math.round(p.availableStock / parseFloat(dailyVelocity));
              const stockoutDate = new Date(Date.now() + daysRemaining * 86400000).toLocaleDateString('fr-DZ', { day: 'numeric', month: 'short' });
              const recommendedReorder = Math.round(parseFloat(dailyVelocity) * (p.leadTimeDays + 14));

              return (
                <div key={p.id} className="p-5 bg-[#08080C] border border-white/10 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold uppercase text-white">{p.name}</h4>
                      <span className="text-xs text-[#0055FF]">{p.sku}</span>
                    </div>
                    <span className={`px-2 py-0.5 text-[10px] font-bold uppercase ${
                      daysRemaining <= 5 ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' : 'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      Rupture dans ~{daysRemaining} jours
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs pt-2 border-t border-white/5">
                    <div>
                      <span className="text-white/40 text-[9px] uppercase">Vélocité</span>
                      <div className="font-bold text-white tabular-nums">{dailyVelocity} u/j</div>
                    </div>
                    <div>
                      <span className="text-white/40 text-[9px] uppercase">Date Rupture</span>
                      <div className="font-bold text-rose-400">{stockoutDate}</div>
                    </div>
                    <div>
                      <span className="text-white/40 text-[9px] uppercase">Réappro</span>
                      <div className="font-bold text-[#0055FF] tabular-nums">+{recommendedReorder} u</div>
                    </div>
                  </div>

                  <div className="text-[10px] text-white/40 border-t border-white/5 pt-2 flex justify-between">
                    <span>Fournisseur : {p.supplierName}</span>
                    <span>Délai : {p.leadTimeDays} jours</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: PURCHASING & SUPPLIERS */}
      {activeTab === 'purchasing' && (
        <div className="space-y-4">
          <div className="bg-[#08080C] border border-white/10 overflow-hidden">
            <div className="p-3 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase text-white">
                BONS DE COMMANDE FOURNISSEURS (PURCHASE ORDERS)
              </h3>
              <button
                onClick={() => setPoModalOpen(true)}
                className="px-2.5 py-1 bg-[#0055FF] text-white text-[10px] uppercase font-bold"
              >
                + Émettre un Bon de Commande
              </button>
            </div>

            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-white/10 text-white/40 uppercase text-[10px] bg-black">
                  <th className="py-2.5 px-3">N° PO</th>
                  <th className="py-2.5 px-3">Fournisseur</th>
                  <th className="py-2.5 px-3">Produit</th>
                  <th className="py-2.5 px-3">Quantité</th>
                  <th className="py-2.5 px-3">Coût Total</th>
                  <th className="py-2.5 px-3">Arrivée Prévue</th>
                  <th className="py-2.5 px-3">Statut</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {purchaseOrders.map((po) => (
                  <tr key={po.id} className="hover:bg-white/[0.02]">
                    <td className="py-2.5 px-3 font-bold text-[#0055FF]">{po.id}</td>
                    <td className="py-2.5 px-3 text-white">{po.supplierName}</td>
                    <td className="py-2.5 px-3 font-sans text-white/70">{po.productName}</td>
                    <td className="py-2.5 px-3 font-bold text-white tabular-nums">{po.quantity} unités</td>
                    <td className="py-2.5 px-3 text-emerald-400 font-bold tabular-nums">{po.totalCostDZD.toLocaleString()} DZD</td>
                    <td className="py-2.5 px-3 text-white/40">
                      {new Date(po.expectedArrival).toLocaleDateString('fr-DZ')}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`px-1.5 py-0.5 text-[9px] uppercase font-bold ${
                        po.status === 'Received' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-purple-500/20 text-purple-300'
                      }`}>
                        {po.status === 'Received' ? 'Reçu & Stocké' : 'En Transit'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      {po.status !== 'Received' && (
                        <button
                          onClick={() => receivePurchaseOrder(po.id)}
                          className="px-2 py-0.5 bg-emerald-500/20 hover:bg-emerald-500 hover:text-black border border-emerald-500/40 text-emerald-400 text-[10px] uppercase font-bold transition"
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
        <div className="bg-[#08080C] border border-white/10 overflow-hidden">
          <div className="p-3 border-b border-white/10">
            <h3 className="text-xs font-bold uppercase text-white">
              REGISTRE D'AUDIT DES MOUVEMENTS DE STOCK
            </h3>
          </div>
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-white/40 uppercase text-[10px] bg-black">
                <th className="py-2.5 px-3">Horodatage</th>
                <th className="py-2.5 px-3">SKU</th>
                <th className="py-2.5 px-3">Variation</th>
                <th className="py-2.5 px-3">Type d'Opération</th>
                <th className="py-2.5 px-3">Référence</th>
                <th className="py-2.5 px-3">Opérateur</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {stockHistory.map((mov) => (
                <tr key={mov.id} className="hover:bg-white/[0.02]">
                  <td className="py-2.5 px-3 text-white/40">{mov.date}</td>
                  <td className="py-2.5 px-3 font-bold text-white">{mov.sku}</td>
                  <td className={`py-2.5 px-3 font-bold tabular-nums ${
                    mov.change > 0 ? 'text-emerald-400' : mov.change < 0 ? 'text-rose-400' : 'text-white/40'
                  }`}>
                    {mov.change > 0 ? `+${mov.change}` : mov.change}
                  </td>
                  <td className="py-2.5 px-3 text-white/80">{mov.type}</td>
                  <td className="py-2.5 px-3 text-[#0055FF]">{mov.reference}</td>
                  <td className="py-2.5 px-3 text-white/40">{mov.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Manual Stock Adjust Modal */}
      {adjustModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90">
          <div className="bg-[#09090D] border border-white/20 max-w-md w-full p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase text-white">
              Ajustement de Stock : {adjustModalProduct.name}
            </h3>
            <form onSubmit={handleSaveAdjust} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase text-white/50 mb-1">
                  Nouveau Stock Disponible Réel
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={adjustNewCount}
                  onChange={(e) => setAdjustNewCount(e.target.value)}
                  className="w-full px-3 py-2 bg-black border border-white/20 text-white font-mono text-sm outline-none focus:border-[#0055FF]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase text-white/50 mb-1">
                  Motif de l'Ajustement
                </label>
                <select
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  className="w-full px-3 py-2 bg-black border border-white/20 text-white text-xs outline-none focus:border-[#0055FF]"
                >
                  <option value="Inventaire physique périodique">Inventaire physique périodique</option>
                  <option value="Casse / Dégradation entrepôt">Casse / Dégradation entrepôt</option>
                  <option value="Échantillon commercial ou cadeau">Échantillon commercial ou cadeau</option>
                  <option value="Correction d'erreur de saisie">Correction d'erreur de saisie</option>
                </select>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAdjustModalProduct(null)}
                  className="w-1/2 py-2 bg-white/5 text-white/60 hover:text-white text-xs uppercase"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2 bg-[#0055FF] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#0044DD] transition"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90">
          <div className="bg-[#09090D] border border-white/20 max-w-lg w-full p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase text-white">
              Émission Bon de Commande Fournisseur (PO)
            </h3>
            <form onSubmit={handleCreatePoSubmit} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-white/50 mb-1 uppercase text-[10px]">Fournisseur Partenaire</label>
                <select
                  value={newPoData.supplierId}
                  onChange={(e) => setNewPoData({ ...newPoData, supplierId: e.target.value })}
                  className="w-full px-3 py-2 bg-black border border-white/20 text-white text-xs outline-none focus:border-[#0055FF]"
                >
                  {suppliers.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.country})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-white/50 mb-1 uppercase text-[10px]">Produit à Réapprovisionner</label>
                <select
                  value={newPoData.productId}
                  onChange={(e) => setNewPoData({ ...newPoData, productId: e.target.value })}
                  className="w-full px-3 py-2 bg-black border border-white/20 text-white text-xs outline-none focus:border-[#0055FF]"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/50 mb-1 uppercase text-[10px]">Quantité (Unités)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newPoData.quantity}
                    onChange={(e) => setNewPoData({ ...newPoData, quantity: e.target.value })}
                    className="w-full px-3 py-2 bg-black border border-white/20 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-white/50 mb-1 uppercase text-[10px]">Coût Unitaire (DZD)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newPoData.unitCostDZD}
                    onChange={(e) => setNewPoData({ ...newPoData, unitCostDZD: e.target.value })}
                    className="w-full px-3 py-2 bg-black border border-white/20 text-white text-xs"
                  />
                </div>
              </div>

              <div className="p-2.5 bg-black border border-white/10 flex justify-between font-bold text-white text-xs">
                <span>Coût Total d'Acquisition :</span>
                <span className="text-emerald-400 tabular-nums">{(newPoData.quantity * newPoData.unitCostDZD).toLocaleString()} DZD</span>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPoModalOpen(false)}
                  className="w-1/2 py-2 bg-white/5 text-white/60 hover:text-white uppercase"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2 bg-[#0055FF] text-white font-bold uppercase hover:bg-[#0044DD] transition"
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
