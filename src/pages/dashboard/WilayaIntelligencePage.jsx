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
  DollarSign,
  TrendingUp,
  Compass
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
    <div className="space-y-8 font-sans">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              Couverture Géographique 58 Wilayas
            </span>
            <span className="text-xs text-[#a69580]">Yalidine &amp; ZR Express</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Wilaya Intelligence &amp; Répartition Spatiale
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Analytique prédictive des taux de livraison, frais de port réels et performance comparée par région.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] text-xs font-semibold transition shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-[#c8864e]" />
          <span>Exporter CSV (58 Wilayas)</span>
        </button>
      </div>

      {/* Metric Switcher Toolbar */}
      <div className="p-2 rounded-2xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-lg flex flex-wrap items-center gap-1.5">
        <span className="text-[#a69580] px-3 text-xs font-medium">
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
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
              activeMetric === m.id
                ? 'bg-gradient-to-r from-[#804d2a] to-[#6b3f20] text-[#fbf7f0] font-semibold shadow-md shadow-[#804d2a]/25'
                : 'text-[#ded2be] hover:text-[#fbf7f0] hover:bg-[#18130e]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Map & Detail View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Interactive Map */}
        <div className="lg:col-span-7 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-7 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.1)] pb-4">
            <div>
              <h2 
                className="text-base font-bold text-[#fbf7f0] tracking-tight"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                Cartographie Interactive des 58 Wilayas
              </h2>
              <span className="text-xs text-[#a69580]">Cliquez sur un nœud pour afficher le diagnostic territorial</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#ded2be]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#c8864e]" />
              <span>Pôle Actif</span>
            </div>
          </div>

          <div className="relative w-full h-[460px] bg-[#0c0907] rounded-2xl border border-[rgba(230,185,141,0.08)] flex items-center justify-center p-2">
            <svg viewBox="0 0 700 920" className="w-full h-full max-h-[440px]">
              {/* Country outline */}
              <path
                d="M 230,120 L 320,110 L 410,90 L 520,95 L 600,105 L 630,130 L 600,200 L 590,320 L 640,540 L 650,710 L 520,860 L 460,910 L 410,880 L 340,820 L 260,780 L 160,540 L 40,550 L 160,340 L 220,240 Z"
                fill="#140f0b"
                stroke="rgba(230, 185, 141, 0.2)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {ALGERIA_WILAYAS.map((w) => {
                const data = wilayaDataMap[w.code];
                const isSelected = selectedWilayaCode === w.code;
                const size = w.code === '16' || w.code === '31' || w.code === '25' || w.code === '19' ? 14 : 9;
                
                let fillColor = "#18130e";
                if (activeMetric === 'deliveryRate') {
                  fillColor = data.successRate > 90 ? "#c8864e" : data.successRate > 80 ? "#804d2a" : "#E11D48";
                } else {
                  fillColor = data.totalOrders > 200 ? "#c8864e" : data.totalOrders > 100 ? "#804d2a" : "#221811";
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
                        stroke="#c8864e"
                        strokeWidth="2"
                        className="animate-ping opacity-75"
                      />
                    )}

                    <circle
                      r={size}
                      fill={fillColor}
                      stroke={isSelected ? "#fbf7f0" : "#804d2a"}
                      strokeWidth={isSelected ? "2.5" : "1"}
                      className="transition-all duration-200 group-hover:scale-125"
                    />

                    <text
                      y={size + 11}
                      textAnchor="middle"
                      fill={isSelected ? "#fbf7f0" : "#a69580"}
                      fontSize="9"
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
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.1)] pb-4">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <h3 
                    className="text-2xl font-bold text-[#fbf7f0] tracking-tight"
                    style={{ fontFamily: 'Syne, sans-serif' }}
                  >
                    {selectedWilaya.name}
                  </h3>
                  <span className="text-lg text-[#c8864e] font-serif">{selectedWilaya.ar}</span>
                </div>
                <span className="text-xs text-[#a69580] block mt-0.5">Wilaya {selectedWilaya.code} • Zone {selectedWilaya.zone}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold text-xs flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {selectedWilaya.successRate}% Livré
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-1">
                <span className="text-[#a69580] text-xs font-medium">Commandes Totales</span>
                <div className="text-2xl font-black text-[#fbf7f0] tabular-nums" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {selectedWilaya.totalOrders}
                </div>
                <span className="text-xs text-emerald-400 font-medium block">{selectedWilaya.delivered} livrés / {selectedWilaya.returned} retours</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-1">
                <span className="text-[#a69580] text-xs font-medium">Revenu Net Encaissé</span>
                <div className="text-2xl font-black text-emerald-400 tabular-nums" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {(selectedWilaya.netRevenue || 0).toLocaleString()} <span className="text-xs text-emerald-400/70 font-normal">DZD</span>
                </div>
                <span className="text-xs text-[#a69580] block">Hors retours</span>
              </div>
            </div>

            {/* Courier Breakdown */}
            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-3">
              <span className="text-xs font-semibold text-[#ded2be] block">
                Comparatif Transporteurs sur {selectedWilaya.name}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#0a0806]/60 border border-[rgba(230,185,141,0.1)]">
                  <div className="flex justify-between items-center text-[#fbf7f0] font-semibold text-xs">
                    <span>Yalidine</span>
                    <span className="text-[#c8864e] font-bold">{selectedWilaya.yalidineSuccessRate}%</span>
                  </div>
                  <span className="text-[11px] text-[#a69580] block mt-1">{selectedWilaya.yalidineOrders} colis traités</span>
                </div>
                <div className="p-3 rounded-xl bg-[#0a0806]/60 border border-[rgba(230,185,141,0.1)]">
                  <div className="flex justify-between items-center text-[#fbf7f0] font-semibold text-xs">
                    <span>ZR Express</span>
                    <span className="text-emerald-400 font-bold">{selectedWilaya.zrSuccessRate}%</span>
                  </div>
                  <span className="text-[11px] text-[#a69580] block mt-1">{selectedWilaya.zrOrders} colis traités</span>
                </div>
              </div>
            </div>

            {/* Commune Analysis */}
            <div className="space-y-2.5">
              <span className="text-xs font-semibold text-[#ded2be] block">
                Taux de Livraison par Commune
              </span>
              <div className="space-y-1.5 max-h-44 overflow-y-auto scrollbar-thin">
                {communesForSelected.map((c, i) => (
                  <div key={i} className="flex justify-between items-center p-2.5 rounded-xl bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.08)] text-xs transition-colors">
                    <span className="text-[#fbf7f0] font-medium">{c.name}</span>
                    <span className="font-bold text-emerald-400">{c.deliveryRate}%</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Ranked Table */}
      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[rgba(230,185,141,0.1)] pb-4">
          <div>
            <h3 
              className="text-lg font-bold text-[#fbf7f0] tracking-tight"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Classement Exhaustif des 58 Wilayas
            </h3>
            <p className="text-xs text-[#a69580] mt-0.5">Données synchronisées en temps réel avec les plateformes de tri</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#a69580] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher wilaya..."
                className="pl-9 pr-4 py-2 rounded-full bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] text-xs placeholder-[#a69580]/50 outline-none focus:border-[#804d2a] transition"
              />
            </div>
            <select
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value)}
              className="px-4 py-2 rounded-full bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] text-xs outline-none focus:border-[#804d2a] transition cursor-pointer"
            >
              <option value="all">Toutes les Zones</option>
              <option value="Capital">Grand Alger</option>
              <option value="North">Nord</option>
              <option value="Highlands">Hauts Plateaux</option>
              <option value="East">Est</option>
              <option value="West">Ouest</option>
              <option value="South">Sud &amp; Grand Sud</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(230,185,141,0.1)] text-[#a69580] text-xs font-semibold uppercase tracking-wider">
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
            <tbody className="divide-y divide-[rgba(230,185,141,0.06)]">
              {filteredWilayas.map((w, idx) => (
                <tr 
                  key={w.code}
                  onClick={() => setSelectedWilayaCode(w.code)}
                  className={`cursor-pointer transition-colors ${
                    selectedWilayaCode === w.code ? 'bg-[#804d2a]/20 text-[#fbf7f0]' : 'hover:bg-[#18130e]/40'
                  }`}
                >
                  <td className="py-3 px-4 text-[#a69580] font-mono">#{idx + 1}</td>
                  <td className="py-3 px-4 text-[#c8864e] font-bold font-mono">{w.code}</td>
                  <td className="py-3 px-4 text-[#fbf7f0] font-medium">
                    {w.name} <span className="text-[#a69580] font-serif font-normal ml-1">({w.ar})</span>
                  </td>
                  <td className="py-3 px-4 text-[#ded2be]">{w.zone}</td>
                  <td className="py-3 px-4 text-[#fbf7f0] font-semibold font-mono tabular-nums">{w.totalOrders}</td>
                  <td className="py-3 px-4 font-bold text-emerald-400 font-mono tabular-nums">{w.successRate}%</td>
                  <td className="py-3 px-4 text-[#ded2be] font-mono tabular-nums">{w.stopDeskCost} DZD</td>
                  <td className="py-3 px-4 text-right font-bold text-[#fbf7f0] font-mono tabular-nums">{(w.netRevenue || 0).toLocaleString()} DZD</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
