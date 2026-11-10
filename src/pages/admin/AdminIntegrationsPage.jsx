import React, { useState } from 'react';
import { Plug, CheckCircle2, AlertTriangle, RefreshCw, Zap, Server, Sparkles } from 'lucide-react';

export default function AdminIntegrationsPage() {
  const [webhooks, setWebhooks] = useState([
    { id: "wh-981", source: "Yalidine Express", event: "parcel.delivered", target: "ORD-9841", status: "200 OK", time: "14:20:11", retries: 0 },
    { id: "wh-982", source: "ZR Express", event: "parcel.in_transit", target: "ORD-9844", status: "200 OK", time: "13:10:05", retries: 0 },
    { id: "wh-983", source: "Chargily Pay", event: "checkout.paid", target: "INV-2026-1101", status: "200 OK", time: "11:00:44", retries: 0 },
    { id: "wh-984", source: "Meta WhatsApp", event: "message.delivered", target: "AB-702", status: "200 OK", time: "09:15:20", retries: 0 },
  ]);

  return (
    <div className="space-y-8 font-sans">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#6b3d24]/20 text-[#b08468] border border-[#6b3d24]/30 text-xs font-semibold flex items-center gap-1.5">
            <Plug className="w-3.5 h-3.5" />
            Connecteurs &amp; Infrastructure
          </span>
          <span className="text-xs text-[#a69580]">APIs Partenaires</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Supervision des Connecteurs &amp; Webhooks Plateforme
        </h1>
        <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
          Santé des APIs tierces (Yalidine Express, ZR Express, Chargily Pay, Meta WhatsApp Cloud) et files de réessais.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { name: "Yalidine Express API", uptime: "99.8%", status: "Opérationnel", ping: "42ms" },
          { name: "ZR Express API", uptime: "99.4%", status: "Opérationnel", ping: "58ms" },
          { name: "Chargily Pay V2", uptime: "100.0%", status: "Opérationnel", ping: "31ms" },
          { name: "Meta WhatsApp Cloud", uptime: "99.9%", status: "Opérationnel", ping: "64ms" },
        ].map((c, i) => (
          <div key={i} className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] shadow-xl space-y-3 relative overflow-hidden group hover:border-[#6b3d24]/40 transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#fbf7f0] text-xs">{c.name}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="text-2xl font-black text-emerald-400 font-mono tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
              {c.uptime}
            </div>
            <div className="text-xs text-[#ded2be] flex justify-between border-t border-[rgba(230,185,141,0.1)] pt-2">
              <span>{c.status}</span>
              <span className="font-mono text-[#b08468]">{c.ping}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl overflow-hidden shadow-xl">
        <div className="p-5 border-b border-[rgba(230,185,141,0.1)] flex items-center justify-between">
          <h3 
            className="text-base font-bold text-[#fbf7f0] tracking-tight"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Flux Webhooks Temps Réel
          </h3>
          <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/25">
            File d'attente : 0 en souffrance
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(230,185,141,0.1)] text-[#a69580] text-xs font-semibold uppercase tracking-wider bg-[#18130e]/60">
                <th className="py-3.5 px-5">ID Message</th>
                <th className="py-3.5 px-5">Source</th>
                <th className="py-3.5 px-5">Événement</th>
                <th className="py-3.5 px-5">Entité Cible</th>
                <th className="py-3.5 px-5">Réponse HTTP</th>
                <th className="py-3.5 px-5">Horodatage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(230,185,141,0.06)]">
              {webhooks.map(w => (
                <tr key={w.id} className="hover:bg-[#18130e]/40 transition-colors">
                  <td className="py-3.5 px-5 font-mono text-[#ded2be] font-semibold">{w.id}</td>
                  <td className="py-3.5 px-5 text-[#b08468] font-semibold">{w.source}</td>
                  <td className="py-3.5 px-5 text-[#fbf7f0] font-mono">{w.event}</td>
                  <td className="py-3.5 px-5 text-[#ded2be] font-mono">{w.target}</td>
                  <td className="py-3.5 px-5 font-mono font-bold text-emerald-400">{w.status}</td>
                  <td className="py-3.5 px-5 text-[#a69580] font-mono">{w.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
