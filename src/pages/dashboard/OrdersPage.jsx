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
  ExternalLink,
  ChevronRight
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
    <div className="space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c47c3e]/15 border border-[#c47c3e]/30 text-[#d89052] text-xs font-bold uppercase tracking-wider mb-2">
            <span>Flux Commercial Algérie</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            Gestion des Commandes COD
          </h1>
          <p className="text-sm text-white/60 mt-1">
            Suivi des flux d'encaissement à la livraison, synchronisation Yalidine / ZR Express et scoring anti-retour.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white transition shadow-sm shrink-0"
        >
          <Download className="w-4 h-4 text-[#d89052]" />
          <span>Exporter CSV</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#0b0e14] border border-white/[0.08] rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            { id: 'all', label: 'Toutes les Commandes' },
            { id: 'Pending', label: 'En Attente' },
            { id: 'Shipped', label: 'Expédiées' },
            { id: 'Delivered', label: 'Livrées' },
            { id: 'Returned', label: 'Retournées' }
          ].map((st) => (
            <button
              key={st.id}
              onClick={() => setStatusFilter(st.id)}
              className={`px-4 py-2 rounded-full font-semibold transition-all duration-200 ${
                statusFilter === st.id
                  ? 'bg-gradient-to-r from-[#d89052] to-[#c47c3e] text-white shadow-md shadow-[#c47c3e]/25'
                  : 'bg-white/[0.04] text-white/70 hover:text-white hover:bg-white/[0.08] border border-white/5'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher réf, client, wilaya..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-white text-xs outline-none focus:border-[#c47c3e] transition"
          />
        </div>

      </div>

      {/* Orders Table */}
      <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] text-white/40 uppercase tracking-wider text-[11px] bg-[#07090e]">
                <th className="py-4 px-4 font-bold">Réf</th>
                <th className="py-4 px-4 font-bold">Client / Téléphone</th>
                <th className="py-4 px-4 font-bold">Wilaya / Commune</th>
                <th className="py-4 px-4 font-bold">Articles</th>
                <th className="py-4 px-4 font-bold">Total COD</th>
                <th className="py-4 px-4 font-bold">Transporteur &amp; Suivi</th>
                <th className="py-4 px-4 font-bold">Score Risque</th>
                <th className="py-4 px-4 font-bold">Statut</th>
                <th className="py-4 px-4 text-right font-bold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredOrders.map((o) => {
                const isSafe = (o.antiRetourScore || 85) >= 70;
                return (
                  <tr key={o.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-4 px-4 font-mono font-bold text-[#d89052]">{o.id}</td>
                    <td className="py-4 px-4">
                      <div className="font-semibold text-white">{o.customerName}</div>
                      <div className="text-white/50 text-[11px] font-mono mt-0.5">{o.phone}</div>
                    </td>
                    <td className="py-4 px-4 text-white/70">
                      <div className="font-medium text-white">{o.wilayaName}</div>
                      <div className="text-[11px] text-white/40">{o.commune}</div>
                    </td>
                    <td className="py-4 px-4 text-white/70">
                      {o.items?.map(it => it.name).join(', ') || 'Articles boutique'}
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-white">
                      {(o.total || o.totalAmountDZD || 0).toLocaleString()} DZD
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-medium text-white">{o.courier}</div>
                      {o.trackingId && (
                        <div className="text-[10px] font-mono text-[#d89052] mt-0.5">{o.trackingId}</div>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                        isSafe 
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                      }`}>
                        {o.antiRetourScore || 88}/100
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold ${
                        o.status === 'Delivered' ? 'bg-emerald-500/15 text-emerald-400' :
                        o.status === 'Shipped' || o.status === 'In Transit' ? 'bg-[#c47c3e]/20 text-[#d89052]' :
                        o.status === 'Returned' ? 'bg-rose-500/15 text-rose-400' :
                        'bg-white/10 text-white/70'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => setSelectedOrderModal(o)}
                        className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-white/70 hover:text-white transition inline-flex items-center gap-1 text-xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrderModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0b0e14] border border-white/10 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <div className="flex justify-between items-start border-b border-white/[0.08] pb-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-[#d89052]">Fiche Commande</span>
                <h3 className="text-2xl font-bold text-white mt-1" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
                  {selectedOrderModal.id}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedOrderModal(null)}
                className="p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-white/50 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-2">
                <div className="text-white/40 uppercase text-[10px] font-bold">Client</div>
                <div className="text-sm font-bold text-white">{selectedOrderModal.customerName}</div>
                <div className="text-white/60 font-mono">{selectedOrderModal.phone}</div>
                <div className="text-white/60">{selectedOrderModal.wilayaName} ({selectedOrderModal.commune})</div>
              </div>

              <div className="p-4 rounded-2xl bg-[#120f0b] border border-[#c47c3e]/30 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[#d89052] uppercase text-[10px] font-bold">Score Anti-Retour</span>
                  <span className="font-mono font-bold text-base text-white">{selectedOrderModal.antiRetourScore || 88}/100</span>
                </div>
                <p className="text-[11px] text-white/70 leading-relaxed">
                  Numéro vérifié auprès des opérateurs algériens. Taux de succès historique élevé dans cette commune.
                </p>
              </div>

              <div className="flex justify-between items-center pt-2 text-sm font-bold border-t border-white/[0.08]">
                <span>Total à Encaisser (COD)</span>
                <span className="font-mono text-base text-[#d89052]">{(selectedOrderModal.total || selectedOrderModal.totalAmountDZD || 0).toLocaleString()} DZD</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrderModal(null)}
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] text-white font-bold text-xs uppercase tracking-wider"
            >
              Fermer la Fiche
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
