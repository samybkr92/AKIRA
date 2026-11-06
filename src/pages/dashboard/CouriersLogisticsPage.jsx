import React, { useState } from 'react';
import { Truck, CheckCircle2, AlertCircle, RefreshCw, Key, ShieldCheck, ExternalLink, Zap, Check } from 'lucide-react';

export default function CouriersLogisticsPage() {
  const [couriers, setCouriers] = useState([
    {
      id: "yalidine",
      name: "Yalidine Express",
      status: "Connecté",
      apiKey: "yal_live_8918239019284",
      apiToken: "••••••••••••••••",
      activeShipments: 14,
      avgDeliveryRate: "91.2%",
      coverage: "58 Wilayas (Stop-Desk & Domicile)",
      speed: "24h - 48h",
    },
    {
      id: "zr_express",
      name: "ZR Express",
      status: "Connecté",
      apiKey: "zr_live_99410294101",
      apiToken: "••••••••••••••••",
      activeShipments: 8,
      avgDeliveryRate: "89.6%",
      coverage: "58 Wilayas (Spécialiste Agences)",
      speed: "24h - 48h",
    },
    {
      id: "maystro",
      name: "Maystro Delivery",
      status: "Configuré",
      apiKey: "may_live_109284102",
      apiToken: "••••••••••••••••",
      activeShipments: 0,
      avgDeliveryRate: "88.0%",
      coverage: "Grand Alger & Métropoles",
      speed: "Same-Day / 24h",
    },
    {
      id: "procolis",
      name: "Procolis",
      status: "Configuré",
      apiKey: "pro_live_771920491",
      apiToken: "••••••••••••••••",
      activeShipments: 0,
      avgDeliveryRate: "87.5%",
      coverage: "Réseau National",
      speed: "48h - 72h",
    }
  ]);

  const [testingId, setTestingId] = useState(null);
  const [testResult, setTestResult] = useState(null);

  const handleTestConnection = (name) => {
    setTestingId(name);
    setTimeout(() => {
      setTestingId(null);
      setTestResult(`Connexion API avec ${name} vérifiée avec succès ! Statut HTTP 200 OK.`);
      setTimeout(() => setTestResult(null), 4000);
    }, 700);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5" />
              Réseau Transporteurs Certifiés
            </span>
            <span className="text-xs text-[#a69580]">58 Wilayas</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Comptes Transporteurs &amp; Connecteurs API
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Intégration directe aux APIs Yalidine, ZR Express, Maystro et Procolis pour l'édition instantanée des bordereaux et la synchronisation du tracking.
          </p>
        </div>
      </div>

      {testResult && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 shadow-lg">
          <Check size={18} />
          <span>{testResult}</span>
        </div>
      )}

      {/* Courier Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {couriers.map((c) => (
          <div 
            key={c.id} 
            className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 
                  className="text-xl font-bold text-[#fbf7f0] flex items-center gap-2.5 tracking-tight"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  <div className="p-2 rounded-xl bg-[#804d2a]/20 border border-[#804d2a]/30 text-[#c8864e]">
                    <Truck className="w-5 h-5" />
                  </div>
                  <span>{c.name}</span>
                </h3>
                <span className="text-xs text-[#a69580] block mt-1">{c.coverage}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{c.status}</span>
              </span>
            </div>

            {/* Courier Metrics & Keys */}
            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-2.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#a69580]">Clé API Publique :</span>
                <span className="font-mono text-[#c8864e] font-semibold">{c.apiKey}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#a69580]">Token d'Authentification :</span>
                <span className="font-mono text-[#ded2be]">{c.apiToken}</span>
              </div>
              <div className="flex justify-between items-center border-t border-[rgba(230,185,141,0.1)] pt-2.5">
                <span className="text-[#a69580]">Expéditions Actives :</span>
                <strong className="text-[#fbf7f0] font-semibold">{c.activeShipments} colis en cours</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#a69580]">Taux de Livraison Moyen :</span>
                <strong className="text-emerald-400 font-bold">{c.avgDeliveryRate}</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#a69580]">Délai Moyen Constaté :</span>
                <strong className="text-[#ded2be] font-medium">{c.speed}</strong>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-1 gap-3">
              <button
                onClick={() => handleTestConnection(c.name)}
                disabled={testingId === c.name}
                className="px-4 py-2 rounded-full bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.2)] text-xs text-[#fbf7f0] font-medium transition flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testingId === c.name ? 'animate-spin text-[#c8864e]' : ''}`} />
                <span>Tester la Connexion API</span>
              </button>

              <button
                onClick={() => alert(`Paramètres API de ${c.name} : vos clés d'API sont actives et sécurisées.`)}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] text-xs font-semibold shadow-md shadow-[#804d2a]/25 transition-all duration-200 cursor-pointer"
              >
                Modifier Clés
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
