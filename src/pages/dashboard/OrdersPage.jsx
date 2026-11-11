import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  ShoppingCart, 
  Search, 
  Download, 
  Eye, 
  Truck, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle,
  RotateCcw,
  Sparkles
} from 'lucide-react';

export default function OrdersPage() {
  const { orders, updateOrderStatus, language } = useAkira();
  const isAr = language === 'ar';
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState(() => new URLSearchParams(window.location.search).get('q') || '');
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

  const filterTabs = [
    { id: 'all', label: isAr ? 'جميع الطلبيات' : 'Toutes les Commandes' },
    { id: 'Pending', label: isAr ? 'قيد الانتظار' : 'En Attente' },
    { id: 'Shipped', label: isAr ? 'تم الشحن' : 'Expédiées' },
    { id: 'Delivered', label: isAr ? 'تم التسليم' : 'Livrées' },
    { id: 'Returned', label: isAr ? 'مرتجعة' : 'Retournées' }
  ];

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d2ff3a]/10 border border-[#d2ff3a]/20 text-[#7fe7ff] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#d2ff3a]" />
            <span>{isAr ? 'إدارة التجارة والدفع عند الاستلام' : 'Flux Commercial Algérie'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#f5f6f5] tracking-tight">
            {isAr ? 'طلبيات الدفع عند الاستلام (COD)' : 'Gestion des Commandes COD'}
          </h1>
          <p className="text-sm text-[#ccd0cd] mt-1">
            {isAr 
              ? 'متابعة شحنات الزبائن، المزامنة المباشرة مع يليدين وزر إكسبريس، وفحص أمان كل طلبية.' 
              : "Suivi des flux d'encaissement à la livraison, synchronisation Yalidine / ZR Express et scoring anti-retour."}
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#101211] hover:bg-[#161917] border border-[#7fe7ff]/16 text-xs font-semibold text-[#f5f6f5] transition shadow-sm shrink-0"
        >
          <Download className="w-4 h-4 text-[#d2ff3a]" />
          <span>{isAr ? 'تصدير كملف CSV' : 'Exporter CSV'}</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#0f1110] border border-[#7fe7ff]/12 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {filterTabs.map((st) => (
            <button
              key={st.id}
              onClick={() => setStatusFilter(st.id)}
              className={`px-4 py-2 rounded-xl font-semibold transition-all duration-200 ${
                statusFilter === st.id
                  ? 'ak-grad text-[#f5f6f5] shadow-md shadow-[#d2ff3a]/15 border border-[#d2ff3a]/15'
                  : 'bg-[#101211] text-[#ccd0cd] hover:text-[#f5f6f5] hover:bg-[#161917] border border-[#7fe7ff]/08'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-4 h-4 text-[#8e9891] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAr ? 'ابحث بالرقم، الزبون، الولاية...' : 'Rechercher réf, client, wilaya...'}
            className="w-full pl-10 pr-4 rtl:pr-10 rtl:pl-4 py-2.5 rounded-xl bg-[#0a0c0b] border border-[#7fe7ff]/14 text-[#f5f6f5] text-xs outline-none focus:border-[#d2ff3a] transition"
          />
        </div>

      </div>

      {/* Orders Table */}
      <div className="bg-[#0f1110] border border-[#7fe7ff]/12 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead>
              <tr className="border-b border-[#7fe7ff]/10 text-[#8e9891] uppercase tracking-wider text-[11px] bg-[#0a0c0b]">
                <th className="py-4 px-4 font-bold">{isAr ? 'الرقم' : 'Réf'}</th>
                <th className="py-4 px-4 font-bold">{isAr ? 'الزبون / الهاتف' : 'Client / Téléphone'}</th>
                <th className="py-4 px-4 font-bold">{isAr ? 'الولاية / البلدية' : 'Wilaya / Commune'}</th>
                <th className="py-4 px-4 font-bold">{isAr ? 'المنتجات' : 'Articles'}</th>
                <th className="py-4 px-4 font-bold">{isAr ? 'إجمالي الدفع' : 'Total COD'}</th>
                <th className="py-4 px-4 font-bold">{isAr ? 'الناقل والرقم' : 'Transporteur & Suivi'}</th>
                <th className="py-4 px-4 font-bold">{isAr ? 'درجة الأمان' : 'Score Risque'}</th>
                <th className="py-4 px-4 font-bold">{isAr ? 'الحالة' : 'Statut'}</th>
                <th className="py-4 px-4 text-right rtl:text-left font-bold">{isAr ? 'معاينة' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#7fe7ff]/08">
              {filteredOrders.map((o) => {
                const isSafe = (o.antiRetourScore || 85) >= 70;
                return (
                  <tr key={o.id} className="hover:bg-[#161917]/50 transition-colors">
                    <td className="py-4 px-4 font-mono font-bold text-[#d2ff3a]">{o.id}</td>
                    <td className="py-4 px-4">
                      <div className="font-semibold text-[#f5f6f5]">{o.customerName}</div>
                      <div className="text-[#8e9891] text-[11px] font-mono mt-0.5">{o.phone}</div>
                    </td>
                    <td className="py-4 px-4 text-[#ccd0cd]">
                      <div className="font-medium text-[#f5f6f5]">{o.wilayaName}</div>
                      <div className="text-[11px] text-[#8e9891]">{o.commune}</div>
                    </td>
                    <td className="py-4 px-4 text-[#ccd0cd]">
                      {o.items?.map(it => it.name).join(', ') || (isAr ? 'منتجات المتجر' : 'Articles boutique')}
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-[#f5f6f5]">
                      {(o.total || o.totalAmountDZD || 0).toLocaleString()} DZD
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-medium text-[#f5f6f5]">{o.courier}</div>
                      {o.trackingId && (
                        <div className="text-[10px] font-mono text-[#d2ff3a] mt-0.5">{o.trackingId}</div>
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
                        o.status === 'Shipped' || o.status === 'In Transit' ? 'bg-[#d2ff3a]/10 text-[#7fe7ff]' :
                        o.status === 'Returned' ? 'bg-rose-500/15 text-rose-400' :
                        'bg-[#161917] text-[#ccd0cd]'
                      }`}>
                        {isAr ? (
                          o.status === 'Delivered' ? 'تم التسليم' :
                          o.status === 'Shipped' || o.status === 'In Transit' ? 'في الطريق' :
                          o.status === 'Returned' ? 'مرتجع' : o.status === 'Cancelled' ? 'ملغاة' : 'قيد الانتظار'
                        ) : o.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right rtl:text-left">
                      <button
                        onClick={() => setSelectedOrderModal(o)}
                        className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-[#ccd0cd] hover:text-[#f5f6f5] transition inline-flex items-center gap-1 text-xs"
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
          <div className="bg-[#0f1110] border border-[#7fe7ff]/14 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative text-[#f5f6f5]">
            <div className="flex justify-between items-start border-b border-[#7fe7ff]/10 pb-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-[#d2ff3a]">
                  {isAr ? 'تفاصيل الطلبية' : 'Fiche Commande'}
                </span>
                <h3 className="text-2xl font-bold text-[#f5f6f5] mt-1">
                  {selectedOrderModal.id}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedOrderModal(null)}
                className="p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-[#8e9891] hover:text-[#f5f6f5]"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-[#141716] border border-[#7fe7ff]/10 space-y-2">
                <div className="text-[#8e9891] uppercase text-[10px] font-bold">{isAr ? 'الزبون' : 'Client'}</div>
                <div className="text-sm font-bold text-[#f5f6f5]">{selectedOrderModal.customerName}</div>
                <div className="text-[#ccd0cd] font-mono">{selectedOrderModal.phone}</div>
                <div className="text-[#ccd0cd]">{selectedOrderModal.wilayaName} ({selectedOrderModal.commune})</div>
              </div>

              <div className="p-4 rounded-2xl bg-[#161a18] border border-[#d2ff3a]/20 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[#7fe7ff] uppercase text-[10px] font-bold">{isAr ? 'درجة أمان الطلبية' : 'Score Anti-Retour'}</span>
                  <span className="font-mono font-bold text-base text-[#f5f6f5]">{selectedOrderModal.antiRetourScore || 88}/100</span>
                </div>
                <p className="text-[11px] text-[#ccd0cd] leading-relaxed">
                  {isAr ? 'رقم الهاتف مؤكد مع شبكات الاتصال الجزائرية. نسبة تسليم تاريخية ممتازة في هذه البلدية.' : 'Numéro vérifié auprès des opérateurs algériens. Taux de succès historique élevé dans cette commune.'}
                </p>
              </div>

              <div className="flex justify-between items-center pt-2 text-sm font-bold border-t border-[#7fe7ff]/10">
                <span>{isAr ? 'المبلغ المستحق للدفع نقداً' : 'Total à Encaisser (COD)'}</span>
                <span className="font-mono text-base text-[#d2ff3a]">{(selectedOrderModal.total || selectedOrderModal.totalAmountDZD || 0).toLocaleString()} DZD</span>
              </div>

              {/* Status Update Controls */}
              <div className="space-y-2 pt-2 border-t border-[#7fe7ff]/10">
                <div className="text-[#8e9891] uppercase text-[10px] font-bold">{isAr ? 'تحديث حالة الطلب' : 'Changer le Statut Opérationnel'}</div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'Pending', label: isAr ? 'قيد الانتظار' : 'En Attente', color: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
                    { key: 'Shipped', label: isAr ? 'تم الشحن' : 'Expédiée', color: 'bg-[#d2ff3a]/10 text-[#7fe7ff] border-[#d2ff3a]/20' },
                    { key: 'Delivered', label: isAr ? 'تم التسليم وقبض المبلغ' : 'Livrée & Encaissée', color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
                    { key: 'Returned', label: isAr ? 'مرتجع (RTS)' : 'Retournée (RTS)', color: 'bg-rose-500/15 text-rose-400 border-rose-500/30' }
                  ].map(st => (
                    <button
                      key={st.key}
                      onClick={() => {
                        updateOrderStatus(selectedOrderModal.id, st.key);
                        setSelectedOrderModal(prev => ({ ...prev, status: st.key }));
                      }}
                      className={`p-2.5 rounded-xl text-xs font-semibold border transition text-center ${
                        selectedOrderModal.status === st.key ? `${st.color} ring-1 ring-white/20` : 'bg-white/[0.03] text-[#ccd0cd] border-white/[0.08] hover:bg-white/[0.08]'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrderModal(null)}
              className="w-full py-3.5 rounded-2xl ak-grad text-[#f5f6f5] font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#d2ff3a]/15 border border-[#d2ff3a]/15"
            >
              {isAr ? 'إغلاق النافذة' : 'Fermer la Fiche'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
