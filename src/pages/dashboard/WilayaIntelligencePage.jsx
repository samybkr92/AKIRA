import React, { useState, useMemo } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { ALGERIA_WILAYAS, SAMPLE_COMMUNES } from '../../data/algeriaWilayas';
import { 
  MapPin, 
  Truck, 
  Download, 
  Search, 
  AlertCircle, 
  CheckCircle2, 
  DollarSign
} from 'lucide-react';

export default function WilayaIntelligencePage() {
  const { orders } = useAkira();

  const [activeMetric, setActiveMetric] = useState('totalOrders');
  const [selectedWilayaCode, setSelectedWilayaCode] = useState('16');
  const [searchQuery, setSearchQuery] = useState('');
  const [zoneFilter, setZoneFilter] = useState('all');

  const wilayaDataMap = useMemo(() => {
    const map = {};

    ALGERIA_WILAYAS.forEach((w) => {
      const matchingOrders = orders.filter(o => o.wilayaCode === w.code);
      const total = matchingOrders.length + (w.code === '16' ? 420 : w.code === '31' ? 280 : w.code === '25' ? 210 : w.code === '19' ? 240 : w.code === '09' ? 190 : Math.floor(10 + Math.random() * 40));
      const returned = matchingOrders.filter(o => o.status === 'Returned').length + (w.zone === 'South' || w.zone === 'Deep South' ? Math.floor(total * 0.22) : Math.floor(total * 0.08));
      const delivered = total - returned;
      const successRate = total > 0 ? parseFloat(((delivered / total) * 100).toFixed(1)) : 90;
      const retRate = total > 0 ? parseFloat(((returned / total) * 100).toFixed(1)) : 10;
      const avgCost = w.homeCost;
      const revenue = delivered * 7500;

      const yalidineOrders = Math.floor(total * 0.6);
      const zrOrders = total - yalidineOrders;
      const yalidineSuccess = Math.floor(yalidineOrders * (successRate / 100));
      const zrSuccess = Math.floor(zrOrders * (successRate / 100) * 1.02);

      map[w.code] = {
        ...w,
        totalOrders: total,
        delivered,
        returned,
        successRate,
        returnRate: retRate,
        avgShippingCost: avgCost,
        netRevenue: revenue,
        avgDuration: w.avgDays,
        yalidineOrders,
        zrOrders,
        yalidineSuccessRate: ((yalidineSuccess / Math.max(1, yalidineOrders)) * 100).toFixed(1),
        zrSuccessRate: ((zrSuccess / Math.max(1, zrOrders)) * 100).toFixed(1),
      };
    });

    return map;
  }, [orders]);

  const allWilayasRanked = useMemo(() => {
    const list = Object.values(wilayaDataMap);
    return list.sort((a, b) => b[activeMetric === 'revenue' ? 'netRevenue' : activeMetric === 'deliveryRate' ? 'successRate' : activeMetric === 'returnRate' ? 'returnRate' : 'totalOrders'] - a[activeMetric === 'revenue' ? 'netRevenue' : activeMetric === 'deliveryRate' ? 'successRate' : activeMetric === 'returnRate' ? 'returnRate' : 'totalOrders']);
  }, [wilayaDataMap, activeMetric]);

  const filteredWilayas = allWilayasRanked.filter(w => {
    const matchZone = zoneFilter === 'all' || w.zone === zoneFilter;
    const matchSearch = w.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        w.code.includes(searchQuery) || 
                        w.ar.includes(searchQuery);
    return matchZone && matchSearch;
  });

  const selectedWilaya = wilayaDataMap[selectedWilayaCode] || wilayaDataMap['16'];
  const communesForSelected = SAMPLE_COMMUNES[selectedWilayaCode] || [
    { name: `${selectedWilaya.name} Chef-Lieu`, orders: Math.floor(selectedWilaya.totalOrders * 0.6), deliveryRate: selectedWilaya.successRate, avgCost: selectedWilaya.avgShippingCost },
    { name: "Périphérie / Daïra 1", orders: Math.floor(selectedWilaya.totalOrders * 0.25), deliveryRate: selectedWilaya.successRate - 4, avgCost: selectedWilaya.avgShippingCost + 50 },
    { name: "Zone Rurale / Daïra 2", orders: Math.floor(selectedWilaya.totalOrders * 0.15), deliveryRate: selectedWilaya.successRate - 8, avgCost: selectedWilaya.avgShippingCost + 100 },
  ];

  const handleExportCSV = () => {
    const headers = "Code,Wilaya,Arabe,Zone,CommandesTotales,Livrées,Retournées,TauxSuccesPct,FraisPortDZD,RevenuNetDZD\n";
    const rows = allWilayasRanked.map(w => 
      `${w.code},"${w.name}","${w.ar}",${w.zone},${w.totalOrders},${w.delivered},${w.returned},${w.successRate},${w.avgShippingCost},${w.netRevenue}`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `akira-wilaya-intelligence-58-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  return (
    <div className="space-y-8 font-mono">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#0044FF] text-white text-[10px] uppercase font-bold">
              FEATURE TWO • 58 WILAYAS
            </span>
            <span className="text-xs text-[#6E6E73]">/dashboard/analytics/locations</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black font-display text-white uppercase tracking-tight mt-1">
            Wilaya Intelligence Engine
          </h1>
          <p className="text-xs text-[#A1A1A6] font-sans mt-0.5">
            Analytique géographique exhaustive des 58 wilayas d'Algérie et comparatif transporteurs Yalidine vs ZR Express.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-black hover:bg-[#121218] border border-white/20 text-xs text-white uppercase tracking-wider font-bold transition shrink-0"
        >
          <Download className="w-3.5 h-3.5 text-[#0044FF]" />
          <span>Exporter CSV (58 Wilayas)</span>
        </button>
      </div>

      {/* Metric Switcher Toolbar */}
      <div className="bg-[#09090D] border border-white/10 rounded-2xl p-2.5 flex flex-wrap items-center gap-1.5 text-xs">
        <span className="text-[#6E6E73] px-2 uppercase text-[10px] font-bold">
          Métrique :
        </span>
        {[
          { id: 'totalOrders', label: 'Commandes' },
          { id: 'delivered', label: 'Livrées' },
          { id: 'returned', label: 'Retours' },
          { id: 'revenue', label: 'Revenu Net' },
          { id: 'avgCost', label: 'Frais Port' },
          { id: 'deliveryRate', label: 'Taux Livraison %' },
          { id: 'returnRate', label: 'Taux Retour %' },
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => setActiveMetric(m.id)}
            className={`px-3 py-1.5 rounded-xl uppercase text-[11px] font-bold transition ${
              activeMetric === m.id
                ? 'bg-[#0044FF] text-white shadow-[0_0_15px_-3px_rgba(0,68,255,0.6)]'
                : 'text-[#A1A1A6] hover:text-white hover:bg-white/5'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Map & Detail View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Interactive Map */}
        <div className="lg:col-span-7 bg-[#09090D] border border-white/10 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <h2 className="text-xs uppercase font-bold text-white tracking-wider">
                Cartographie 58 Wilayas
              </h2>
              <span className="text-[10px] text-[#6E6E73]">Cliquez sur un nœud pour charger les détails</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[#6E6E73]">
              <span className="w-2 h-2 rounded-full bg-[#0044FF]" />
              <span>Volume Élevé</span>
            </div>
          </div>

          <div className="relative w-full h-[460px] bg-black rounded-2xl border border-white/5 flex items-center justify-center p-2">
            <svg viewBox="0 0 700 920" className="w-full h-full max-h-[440px]">
              {/* Country outline */}
              <path
                d="M 230,120 L 320,110 L 410,90 L 520,95 L 600,105 L 630,130 L 600,200 L 590,320 L 640,540 L 650,710 L 520,860 L 460,910 L 410,880 L 340,820 L 260,780 L 160,540 L 40,550 L 160,340 L 220,240 Z"
                fill="#050508"
                stroke="#1B1E2B"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {ALGERIA_WILAYAS.map((w) => {
                const data = wilayaDataMap[w.code];
                const isSelected = selectedWilayaCode === w.code;
                const size = w.code === '16' || w.code === '31' || w.code === '25' || w.code === '19' ? 14 : 9;
                
                let fillColor = "#161B26";
                if (activeMetric === 'deliveryRate') {
                  fillColor = data.successRate > 90 ? "#00D2FF" : data.successRate > 80 ? "#0044FF" : "#E11D48";
                } else {
                  fillColor = data.totalOrders > 200 ? "#00D2FF" : data.totalOrders > 100 ? "#0044FF" : "#1B1E2B";
                }

                return (
                  <g 
                    key={w.code} 
                    transform={`translate(${w.x}, ${w.y})`}
                    onClick={() => setSelectedWilayaCode(w.code)}
                    className="cursor-pointer group"
                  >
                    {isSelected && (
                      <circle
                        r={size + 8}
                        fill="none"
                        stroke="#00D2FF"
                        strokeWidth="2"
                        className="animate-ping opacity-75"
                      />
                    )}

                    <circle
                      r={size}
                      fill={fillColor}
                      stroke={isSelected ? "#ffffff" : "#0044FF"}
                      strokeWidth={isSelected ? "2.5" : "1"}
                      className="transition-all duration-200 group-hover:scale-125"
                    />

                    <text
                      y={size + 11}
                      textAnchor="middle"
                      fill={isSelected ? "#ffffff" : "#8E8E93"}
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight={isSelected ? "bold" : "normal"}
                    >
                      {w.code}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Selected Wilaya Detail */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#09090D] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black font-display text-white">{selectedWilaya.name}</h3>
                  <span className="text-base text-[#00D2FF] font-serif">{selectedWilaya.ar}</span>
                </div>
                <span className="text-xs text-[#6E6E73]">Wilaya {selectedWilaya.code} • Zone {selectedWilaya.zone}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#0044FF] text-white font-bold text-xs">
                {selectedWilaya.successRate}% Livré
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-black border border-white/5 space-y-1">
                <span className="text-[#6E6E73] text-[10px] uppercase">Commandes</span>
                <div className="text-xl font-bold text-white">{selectedWilaya.totalOrders}</div>
                <span className="text-[10px] text-emerald-400">{selectedWilaya.delivered} livrés / {selectedWilaya.returned} retours</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-black border border-white/5 space-y-1">
                <span className="text-[#6E6E73] text-[10px] uppercase">Revenu Net Encaissé</span>
                <div className="text-xl font-bold text-emerald-400">{selectedWilaya.netRevenue.toLocaleString()} DZD</div>
                <span className="text-[10px] text-[#6E6E73]">Hors retours</span>
              </div>
            </div>

            {/* Courier Breakdown */}
            <div className="p-4 rounded-2xl bg-black border border-white/5 space-y-2">
              <span className="text-[10px] uppercase text-[#6E6E73] font-bold block">
                COMPARAISON TRANSPORTEURS SUR {selectedWilaya.name}
              </span>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-2.5 rounded-xl bg-[#09090D] border border-white/5">
                  <div className="flex justify-between items-center text-white font-bold">
                    <span>Yalidine</span>
                    <span className="text-[#00D2FF]">{selectedWilaya.yalidineSuccessRate}%</span>
                  </div>
                  <span className="text-[10px] text-[#6E6E73]">{selectedWilaya.yalidineOrders} colis</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#09090D] border border-white/5">
                  <div className="flex justify-between items-center text-white font-bold">
                    <span>ZR Express</span>
                    <span className="text-emerald-400">{selectedWilaya.zrSuccessRate}%</span>
                  </div>
                  <span className="text-[10px] text-[#6E6E73]">{selectedWilaya.zrOrders} colis</span>
                </div>
              </div>
            </div>

            {/* Commune Analysis */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase text-[#6E6E73] font-bold block">
                Détail par Commune
              </span>
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {communesForSelected.map((c, i) => (
                  <div key={i} className="flex justify-between items-center p-2 rounded-xl bg-black border border-white/5 text-xs">
                    <span className="text-white font-sans">{c.name}</span>
                    <span className="font-bold text-emerald-400">{c.deliveryRate}%</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Ranked Table */}
      <div className="bg-[#09090D] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-base font-bold font-display text-white uppercase">
            Classement Exhaustif des 58 Wilayas
          </h3>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#6E6E73] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrer wilaya..."
                className="pl-8 pr-3 py-1.5 rounded-xl bg-black border border-white/10 text-white text-xs focus:outline-none focus:border-[#0044FF]"
              />
            </div>
            <select
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-black border border-white/10 text-white text-xs focus:outline-none focus:border-[#0044FF]"
            >
              <option value="all">Toutes les Zones</option>
              <option value="Capital">Grand Alger</option>
              <option value="North">Nord</option>
              <option value="Highlands">Hauts Plateaux</option>
              <option value="East">Est</option>
              <option value="West">Ouest</option>
              <option value="South">Sud & Grand Sud</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-[#6E6E73] uppercase text-[10px] bg-black">
                <th className="py-3 px-4">Rang</th>
                <th className="py-3 px-4">Code</th>
                <th className="py-3 px-4">Wilaya</th>
                <th className="py-3 px-4">Zone</th>
                <th className="py-3 px-4">Commandes</th>
                <th className="py-3 px-4">Taux Succès</th>
                <th className="py-3 px-4">Frais Stop-Desk</th>
                <th className="py-3 px-4 text-right">Revenu Net</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredWilayas.map((w, idx) => (
                <tr 
                  key={w.code}
                  onClick={() => setSelectedWilayaCode(w.code)}
                  className={`cursor-pointer transition ${
                    selectedWilayaCode === w.code ? 'bg-[#0044FF]/20 text-white' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <td className="py-3 px-4 text-[#6E6E73]">#{idx + 1}</td>
                  <td className="py-3 px-4 text-[#00D2FF] font-bold">{w.code}</td>
                  <td className="py-3 px-4 text-white font-sans font-medium">{w.name} ({w.ar})</td>
                  <td className="py-3 px-4 text-[#A1A1A6]">{w.zone}</td>
                  <td className="py-3 px-4 text-white font-bold">{w.totalOrders}</td>
                  <td className="py-3 px-4 font-bold text-emerald-400">{w.successRate}%</td>
                  <td className="py-3 px-4 text-[#A1A1A6]">{w.stopDeskCost} DZD</td>
                  <td className="py-3 px-4 text-right font-bold text-white">{w.netRevenue.toLocaleString()} DZD</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
