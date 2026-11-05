import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  ShoppingCart, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Truck, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  RotateCcw,
  ExternalLink
} from 'lucide-react';

export default function OrdersPage() {
  const { orders, processReturnInspection } = useAkira();
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrderModal, setSelectedOrderModal] = useState(null);

  const filteredOrders = orders.filter(o => {
    const matchStatus = statusFilter === 'all' || o.status === statusFilter;
    const matchSearch = o.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        o.phone.includes(searchQuery) ||
                        o.wilayaName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        (o.trackingId && o.trackingId.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchStatus && matchSearch;
  });

  const handleExportCSV = () => {
    const headers = "ID,Client,Telephone,Wilaya,Commune,Montant,FraisPort,Total,Transporteur,Suivi,AntiRetourScore,Statut\n";
    const rows = filteredOrders.map(o => 
      `${o.id},"${o.customerName}",${o.phone},"${o.wilayaName}","${o.commune}",${o.subtotal},${o.shippingCost},${o.total},${o.courier},${o.trackingId},${o.antiRetourScore},${o.status}`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `akira-commandes-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
            Gestion des Commandes COD
          </h1>
          <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
            Suivi des flux d'encaissement à la livraison, synchronisation Yalidine / ZR Express et scoring anti-retour.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-akira-card border border-white/10 hover:border-akira-blue text-xs font-mono text-white transition shrink-0"
        >
          <Download className="w-3.5 h-3.5 text-akira-cyan" />
          <span>Exporter CSV</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-akira-card border border-white/10 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          {['all', 'Pending', 'Shipped', 'Delivered', 'Returned'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl transition ${
                statusFilter === st
                  ? 'bg-akira-blue text-white font-bold'
                  : 'bg-[#08090d] text-akira-text-secondary hover:text-white border border-white/5'
              }`}
            >
              {st === 'all' ? 'Toutes les Commandes' : st === 'Pending' ? 'En Attente' : st === 'Shipped' ? 'Expédiées' : st === 'Delivered' ? 'Livrées' : 'Retournées'}
            </button>
          ))}
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-3.5 h-3.5 text-akira-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher réf, client, wilaya..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#08090d] border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-akira-blue"
          />
        </div>

      </div>

      {/* Orders Table */}
      <div className="bg-akira-card border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
                <th className="py-3.5 px-4">Réf</th>
                <th className="py-3.5 px-4">Client / Téléphone</th>
                <th className="py-3.5 px-4">Wilaya / Commune</th>
                <th className="py-3.5 px-4">Articles</th>
                <th className="py-3.5 px-4">Total COD</th>
                <th className="py-3.5 px-4">Transporteur & Suivi</th>
                <th className="py-3.5 px-4">Score Risque</th>
                <th className="py-3.5 px-4">Statut</th>
                <th className="py-3.5 px-4 text-right">Détails</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-white/[0.02] transition">
                  <td className="py-3.5 px-4 font-bold text-white">{ord.id}</td>
                  
                  <td className="py-3.5 px-4">
                    <div className="font-sans font-medium text-white">{ord.customerName}</div>
                    <div className="text-akira-text-muted flex items-center gap-1">
                      <Phone className="w-3 h-3 text-akira-cyan" />
                      <span>{ord.phone}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="text-white font-medium">{ord.wilayaName}</span>
                    <span className="text-akira-text-muted block text-[10px]">
                      {ord.commune} ({ord.deliveryType})
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-sans max-w-[180px] truncate text-akira-text-secondary">
                    {ord.items[0]?.name}
                    {ord.items.length > 1 && ` (+${ord.items.length - 1})`}
                  </td>

                  <td className="py-3.5 px-4 font-bold text-emerald-400">
                    {ord.total.toLocaleString()} DZD
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="text-white font-semibold flex items-center gap-1">
                      <Truck className="w-3 h-3 text-akira-blue" />
                      <span>{ord.courier}</span>
                    </div>
                    <span className="text-[10px] text-akira-cyan block font-mono">
                      {ord.trackingId}
                    </span>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      ord.antiRetourScore > 80 
                        ? 'bg-emerald-500/20 text-emerald-400' 
                        : ord.antiRetourScore > 50 
                        ? 'bg-amber-500/20 text-amber-300' 
                        : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {ord.antiRetourScore}/100
                    </span>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      ord.status === 'Delivered'
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : ord.status === 'Returned'
                        ? 'bg-rose-500/15 text-rose-400'
                        : ord.status === 'Shipped'
                        ? 'bg-akira-blue/15 text-akira-cyan'
                        : 'bg-amber-500/15 text-amber-300'
                    }`}>
                      {ord.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedOrderModal(ord)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-akira-text-secondary hover:text-white transition"
                      title="Inspecter la fiche commande"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b0e17] border border-white/15 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl text-xs font-mono">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-base font-bold font-display text-white">
                  Fiche Commande : {selectedOrderModal.id}
                </h3>
                <span className="text-[10px] text-akira-text-muted">
                  Créée le {new Date(selectedOrderModal.createdAt).toLocaleString('fr-DZ')}
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded bg-akira-blue/20 text-akira-cyan font-bold">
                {selectedOrderModal.status}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#08090e] border border-white/5 space-y-2 font-sans">
              <div className="text-white font-semibold">Destinataire : {selectedOrderModal.customerName}</div>
              <div className="text-akira-text-secondary text-xs flex items-center gap-1 font-mono">
                <Phone className="w-3.5 h-3.5 text-akira-cyan" />
                <span>{selectedOrderModal.phone}</span>
              </div>
              <div className="text-akira-text-muted text-xs">
                Adresse : {selectedOrderModal.address}, {selectedOrderModal.commune}, {selectedOrderModal.wilayaName} ({selectedOrderModal.wilayaCode})
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#08090e] border border-white/5 space-y-2">
              <span className="text-akira-text-muted uppercase text-[10px] block">Articles Commandés :</span>
              {selectedOrderModal.items.map((it, idx) => (
                <div key={idx} className="flex justify-between text-white">
                  <span>{it.name} (x{it.qty})</span>
                  <span className="font-bold">{(it.price * it.qty).toLocaleString()} DZD</span>
                </div>
              ))}
              <div className="flex justify-between text-akira-text-secondary pt-1 border-t border-white/5">
                <span>Frais de Livraison ({selectedOrderModal.deliveryType}) :</span>
                <span>{selectedOrderModal.shippingCost} DZD</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold text-sm pt-1 border-t border-white/5">
                <span>Total à Encaisser (COD) :</span>
                <span>{selectedOrderModal.total.toLocaleString()} DZD</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setSelectedOrderModal(null)}
                className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold"
              >
                Fermer la Fiche
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

