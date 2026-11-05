import React, { useState } from 'react';
import { Plug, CheckCircle2, AlertTriangle, RefreshCw, Zap, Server } from 'lucide-react';

export default function AdminIntegrationsPage() {
  const [webhooks, setWebhooks] = useState([
    { id: "wh-981", source: "Yalidine Express", event: "parcel.delivered", target: "ORD-9841", status: "200 OK", time: "14:20:11", retries: 0 },
    { id: "wh-982", source: "ZR Express", event: "parcel.in_transit", target: "ORD-9844", status: "200 OK", time: "13:10:05", retries: 0 },
    { id: "wh-983", source: "Chargily Pay", event: "checkout.paid", target: "INV-2026-1101", status: "200 OK", time: "11:00:44", retries: 0 },
    { id: "wh-984", source: "Meta WhatsApp", event: "message.delivered", target: "AB-702", status: "200 OK", time: "09:15:20", retries: 0 },
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
          Supervision des Connecteurs & Webhooks Plateforme
        </h1>
        <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
          Santé des APIs tierces (Yalidine, ZR Express, Chargily, Meta WhatsApp) et files de réessais.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-mono text-xs">
        {[
          { name: "Yalidine Express API", uptime: "99.8%", status: "Opérationnel", ping: "42ms" },
          { name: "ZR Express API", uptime: "99.4%", status: "Opérationnel", ping: "58ms" },
          { name: "Chargily Pay V2", uptime: "100.0%", status: "Opérationnel", ping: "31ms" },
          { name: "Meta WhatsApp Cloud", uptime: "99.9%", status: "Opérationnel", ping: "64ms" },
        ].map((c, i) => (
          <div key={i} className="p-5 rounded-2xl bg-akira-card border border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white">{c.name}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="text-lg font-black text-emerald-400">{c.uptime}</div>
            <div className="text-[10px] text-akira-text-muted flex justify-between">
              <span>Statut : {c.status}</span>
              <span>Latence : {c.ping}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-akira-card border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <h3 className="text-sm font-bold font-display text-white uppercase">
            Flux Webhooks Temps Réel
          </h3>
          <span className="text-xs font-mono text-emerald-400 font-bold">File d'attente : 0 en souffrance</span>
        </div>
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
              <th className="py-3 px-4">ID</th>
              <th className="py-3 px-4">Source</th>
              <th className="py-3 px-4">Événement</th>
              <th className="py-3 px-4">Cible</th>
              <th className="py-3 px-4">Réponse HTTP</th>
              <th className="py-3 px-4">Horodatage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {webhooks.map(w => (
              <tr key={w.id} className="hover:bg-white/[0.02]">
                <td className="py-3 px-4 font-bold text-white">{w.id}</td>
                <td className="py-3 px-4 text-akira-cyan font-bold">{w.source}</td>
                <td className="py-3 px-4 text-white">{w.event}</td>
                <td className="py-3 px-4 text-akira-text-secondary">{w.target}</td>
                <td className="py-3 px-4 text-emerald-400 font-bold">{w.status}</td>
                <td className="py-3 px-4 text-akira-text-muted">{w.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

