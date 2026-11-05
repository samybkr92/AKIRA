import React from 'react';
import { History, ShieldCheck, AlertTriangle, Lock } from 'lucide-react';

export default function AdminAuditPage() {
  const auditLogs = [
    { id: "log-101", action: "SUSPEND_MERCHANT", target: "usr-5110 (Sétif Electro)", operator: "Admin Principal", ip: "105.101.44.12 (Alger)", time: "2026-11-05 16:40" },
    { id: "log-102", action: "PLAN_UPGRADE_VERIFIED", target: "usr-8819 (DzAir Tech)", operator: "Chargily Webhook Server", ip: "197.112.8.99", time: "2026-11-05 11:00" },
    { id: "log-103", action: "API_SECRET_ROTATION", target: "Platform Gateway", operator: "Security Bot", ip: "System Internal", time: "2026-11-04 02:00" },
    { id: "log-104", action: "QUARANTINE_OVERRIDE", target: "ORD-9845", operator: "Admin Support", ip: "105.101.44.12 (Alger)", time: "2026-11-04 18:25" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
          Registre d'Audit & Sécurité de la Plateforme
        </h1>
        <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
          Historique immuable de toutes les actions d'administration, suspensions et vérifications de paiement.
        </p>
      </div>

      <div className="bg-akira-card border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
              <th className="py-3 px-4">Horodatage</th>
              <th className="py-3 px-4">Action d'Audit</th>
              <th className="py-3 px-4">Entité Cible</th>
              <th className="py-3 px-4">Opérateur</th>
              <th className="py-3 px-4">Adresse IP / Origine</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {auditLogs.map(l => (
              <tr key={l.id} className="hover:bg-white/[0.02]">
                <td className="py-3.5 px-4 text-akira-text-muted">{l.time}</td>
                <td className="py-3.5 px-4 font-bold text-amber-300">{l.action}</td>
                <td className="py-3.5 px-4 text-white">{l.target}</td>
                <td className="py-3.5 px-4 text-akira-cyan">{l.operator}</td>
                <td className="py-3.5 px-4 text-akira-text-secondary">{l.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

