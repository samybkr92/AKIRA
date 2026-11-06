import React, { useState } from 'react';
import { Truck, CheckCircle2, AlertCircle, RefreshCw, Key, ShieldCheck, ExternalLink, Zap } from 'lucide-react';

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

  const handleTestConnection = (id) => {
    setTestingId(id);
    setTimeout(() => {
      setTestingId(null);
      alert(`Connexion API avec ${id} vérifiée avec succès ! Statut HTTP 200 OK.`);
    }, 800);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5" />
              Réseau Transporteurs Certifiés
            </span>
            <span className="text-xs text-white/40">58 Wilayas</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Comptes Transporteurs & Connecteurs API
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            Intégration directe aux APIs Yalidine, ZR Express, Maystro et Procolis pour l'édition instantanée des bordereaux et la synchronisation du tracking.
          </p>
        </div>
      </div>

      {/* Courier Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {couriers.map((c) => (
          <div 
            key={c.id} 
            className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden group hover:border-[#c47c3e]/30 transition-all duration-300"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 
                  className="text-xl font-bold text-white flex items-center gap-2.5 tracking-tight"
                  style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                >
                  <div className="p-2 rounded-xl bg-gradient-to-br from-[#d89052]/20 to-[#c47c3e]/10 border border-[#c47c3e]/30 text-[#e8a46e]">
                    <Truck className="w-5 h-5" />
                  </div>
                  <span>{c.name}</span>
                </h3>
                <span className="text-xs text-white/50 block mt-1">{c.coverage}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{c.status}</span>
              </span>
            </div>

            {/* Courier Metrics & Keys */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-2.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-white/50">Clé API Publique :</span>
                <span className="font-mono text-[#e8a46e] font-semibold">{c.apiKey}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/50">Token d'Authentification :</span>
                <span className="font-mono text-white/70">{c.apiToken}</span>
              </div>
              <div className="flex justify-between items-center border-t border-white/[0.06] pt-2.5">
                <span className="text-white/50">Expéditions Actives :</span>
                <strong className="text-white font-semibold">{c.activeShipments} colis en cours</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/50">Taux de Livraison Moyen :</span>
                <strong className="text-emerald-400 font-bold">{c.avgDeliveryRate}</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/50">Délai Moyen Constaté :</span>
                <strong className="text-white/80 font-medium">{c.speed}</strong>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-1 gap-3">
              <button
                onClick={() => handleTestConnection(c.name)}
                disabled={testingId === c.name}
                className="px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs text-white font-medium transition flex items-center gap-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testingId === c.name ? 'animate-spin text-[#d89052]' : ''}`} />
                <span>Tester la Connexion API</span>
              </button>

              <button
                onClick={() => alert(`Paramètres API de ${c.name} ouverts.`)}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white text-xs font-semibold shadow-md shadow-[#c47c3e]/20 transition-all duration-200"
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
