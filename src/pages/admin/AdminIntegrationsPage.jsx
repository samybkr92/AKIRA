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
          <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
            <Plug className="w-3.5 h-3.5" />
            Connecteurs & Infrastructure
          </span>
          <span className="text-xs text-white/40">APIs Partenaires</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Supervision des Connecteurs & Webhooks Plateforme
        </h1>
        <p className="text-xs sm:text-sm text-white/60 mt-1">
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
          <div key={i} className="p-6 rounded-3xl bg-[#0b0e14] border border-white/[0.08] shadow-xl space-y-3 relative overflow-hidden group hover:border-[#c47c3e]/30 transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white text-xs">{c.name}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="text-2xl font-black text-emerald-400 font-mono tracking-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
              {c.uptime}
            </div>
            <div className="text-xs text-white/50 flex justify-between border-t border-white/[0.06] pt-2">
              <span>{c.status}</span>
              <span className="font-mono text-[#e8a46e]">{c.ping}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl overflow-hidden shadow-xl">
        <div className="p-5 border-b border-white/[0.06] flex items-center justify-between">
          <h3 
            className="text-base font-bold text-white tracking-tight"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Flux Webhooks Temps Réel
          </h3>
          <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            File d'attente : 0 en souffrance
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] text-white/50 text-xs font-semibold uppercase tracking-wider bg-white/[0.01]">
                <th className="py-3.5 px-5">ID Message</th>
                <th className="py-3.5 px-5">Source</th>
                <th className="py-3.5 px-5">Événement</th>
                <th className="py-3.5 px-5">Entité Cible</th>
                <th className="py-3.5 px-5">Réponse HTTP</th>
                <th className="py-3.5 px-5">Horodatage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {webhooks.map(w => (
                <tr key={w.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-5 font-mono text-white/60 font-semibold">{w.id}</td>
                  <td className="py-3.5 px-5 text-[#e8a46e] font-semibold">{w.source}</td>
                  <td className="py-3.5 px-5 text-white font-mono">{w.event}</td>
                  <td className="py-3.5 px-5 text-white/70 font-mono">{w.target}</td>
                  <td className="py-3.5 px-5 font-mono font-bold text-emerald-400">{w.status}</td>
                  <td className="py-3.5 px-5 text-white/40 font-mono">{w.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
