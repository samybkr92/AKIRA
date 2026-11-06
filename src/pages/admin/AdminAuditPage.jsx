import React from 'react';
import { History, ShieldCheck, AlertTriangle, Lock, Sparkles } from 'lucide-react';

export default function AdminAuditPage() {
  const auditLogs = [
    { id: "log-101", action: "SUSPEND_MERCHANT", target: "usr-5110 (Sétif Electro)", operator: "Admin Principal", ip: "105.101.44.12 (Alger)", time: "2026-11-05 16:40" },
    { id: "log-102", action: "PLAN_UPGRADE_VERIFIED", target: "usr-8819 (DzAir Tech)", operator: "Chargily Webhook Server", ip: "197.112.8.99", time: "2026-11-05 11:00" },
    { id: "log-103", action: "API_SECRET_ROTATION", target: "Platform Gateway", operator: "Security Bot", ip: "System Internal", time: "2026-11-04 02:00" },
    { id: "log-104", action: "QUARANTINE_OVERRIDE", target: "ORD-9845", operator: "Admin Support", ip: "105.101.44.12 (Alger)", time: "2026-11-04 18:25" },
  ];

  return (
    <div className="space-y-8 font-sans">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            Sécurité & Conformité
          </span>
          <span className="text-xs text-white/40">Registre Immuable</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Registre d'Audit & Journal des Événements
        </h1>
        <p className="text-xs sm:text-sm text-white/60 mt-1">
          Historique chiffré de toutes les actions d'administration, élévations de privilèges et suspensions marchands.
        </p>
      </div>

      <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] text-white/50 text-xs font-semibold uppercase tracking-wider bg-white/[0.01]">
                <th className="py-3.5 px-5">Horodatage</th>
                <th className="py-3.5 px-5">Action d'Audit</th>
                <th className="py-3.5 px-5">Entité Cible</th>
                <th className="py-3.5 px-5">Opérateur</th>
                <th className="py-3.5 px-5">Origine IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {auditLogs.map(l => (
                <tr key={l.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-5 text-white/40 font-mono">{l.time}</td>
                  <td className="py-3.5 px-5">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#c47c3e]/15 border border-[#c47c3e]/30 text-[#e8a46e]">
                      {l.action}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-white">{l.target}</td>
                  <td className="py-3.5 px-5 text-white/70">{l.operator}</td>
                  <td className="py-3.5 px-5 text-white/40 font-mono text-[11px]">{l.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
