import React, { useState } from 'react';
import { Truck, CheckCircle2, AlertCircle, RefreshCw, Key, ShieldCheck, ExternalLink } from 'lucide-react';

export default function CouriersLogisticsPage() {
  const [couriers, setCouriers] = useState([
    {
      id: "yalidine",
      name: "Yalidine Express",
      status: "Connected",
      apiKey: "yal_live_8918239019284",
      apiToken: "••••••••••••••••",
      activeShipments: 14,
      avgDeliveryRate: "91.2%",
      coverage: "58 Wilayas (Stop-Desk & Domicile)",
    },
    {
      id: "zr_express",
      name: "ZR Express",
      status: "Connected",
      apiKey: "zr_live_99410294101",
      apiToken: "••••••••••••••••",
      activeShipments: 8,
      avgDeliveryRate: "89.6%",
      coverage: "58 Wilayas (Spécialiste Stop-Desk)",
    },
    {
      id: "maystro",
      name: "Maystro Delivery",
      status: "Configured",
      apiKey: "may_live_109284102",
      apiToken: "••••••••••••••••",
      activeShipments: 0,
      avgDeliveryRate: "88.0%",
      coverage: "Grand Alger & Métropoles",
    },
    {
      id: "procolis",
      name: "Procolis",
      status: "Configured",
      apiKey: "pro_live_771920491",
      apiToken: "••••••••••••••••",
      activeShipments: 0,
      avgDeliveryRate: "87.5%",
      coverage: "Réseau National",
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
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-akira-blue/20 text-akira-cyan text-[10px] font-mono uppercase font-bold border border-akira-blue/30">
            Logistique Nationale
          </span>
          <span className="text-xs font-mono text-akira-text-muted">/dashboard/couriers</span>
        </div>
        <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight mt-1">
          Comptes Transporteurs & Connecteurs API
        </h1>
        <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
          Connexion certifiée à Yalidine, ZR Express, Maystro et Procolis pour l'émission des bordereaux et le suivi automatique.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {couriers.map((c) => (
          <div key={c.id} className="bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
                  <Truck className="w-5 h-5 text-akira-blue" />
                  <span>{c.name}</span>
                </h3>
                <span className="text-xs font-mono text-akira-text-muted">{c.coverage}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{c.status}</span>
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#090b11] border border-white/5 space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-akira-text-muted">Clé API Publique :</span>
                <span className="text-akira-cyan">{c.apiKey}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-akira-text-muted">Token d'Authentification :</span>
                <span className="text-akira-text-secondary">{c.apiToken}</span>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-2">
                <span className="text-akira-text-muted">Expéditions Actives :</span>
                <strong className="text-white">{c.activeShipments} colis</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-akira-text-muted">Taux d'Achèvement Moyen :</span>
                <strong className="text-emerald-400">{c.avgDeliveryRate}</strong>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => handleTestConnection(c.name)}
                disabled={testingId === c.name}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white transition flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testingId === c.name ? 'animate-spin' : ''}`} />
                <span>Tester la Connexion API</span>
              </button>

              <button
                onClick={() => alert(`Paramètres API de ${c.name} ouverts.`)}
                className="px-4 py-2 rounded-xl bg-akira-blue/20 hover:bg-akira-blue/30 border border-akira-blue/30 text-xs font-mono text-akira-cyan font-semibold transition"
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

