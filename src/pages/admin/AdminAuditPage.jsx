import React, { useState } from 'react';
import { History, ShieldCheck, AlertTriangle, Lock, Download, Search, Filter } from 'lucide-react';

export default function AdminAuditPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAction, setSelectedAction] = useState('ALL');

  const auditLogs = [
    { id: "log-101", action: "SUSPEND_MERCHANT", target: "usr-5110 (Sétif Electro)", operator: "Admin Principal", ip: "105.101.44.12 (Alger)", time: "2026-11-05 16:40", severity: "HIGH" },
    { id: "log-102", action: "PLAN_UPGRADE_VERIFIED", target: "usr-8819 (DzAir Tech)", operator: "Chargily Webhook Server", ip: "197.112.8.99", time: "2026-11-05 11:00", severity: "NORMAL" },
    { id: "log-103", action: "API_SECRET_ROTATION", target: "Platform Gateway", operator: "Security Bot", ip: "System Internal", time: "2026-11-04 02:00", severity: "SECURITY" },
    { id: "log-104", action: "QUARANTINE_OVERRIDE", target: "ORD-9845", operator: "Admin Support", ip: "105.101.44.12 (Alger)", time: "2026-11-04 18:25", severity: "HIGH" },
    { id: "log-105", action: "CARRIER_SYNC_UPDATE", target: "Yalidine Gateway DZ", operator: "Crontab Orchestrator", ip: "127.0.0.1", time: "2026-11-04 06:00", severity: "NORMAL" },
    { id: "log-106", action: "CHARGILY_PAY_CONFIG", target: "EDAHABIA / CIB Gateway", operator: "Admin Finance", ip: "105.101.44.12 (Alger)", time: "2026-11-03 14:12", severity: "SECURITY" }
  ];

  const filteredLogs = auditLogs.filter(log => {
    const matchSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        log.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        log.operator.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        log.ip.includes(searchTerm);
    const matchAction = selectedAction === 'ALL' || log.action === selectedAction;
    return matchSearch && matchAction;
  });

  const exportAuditCSV = () => {
    const headers = ["ID,Horodatage,Action,Cible,Operateur,IP,Severite"];
    const rows = filteredLogs.map(l => `"${l.id}","${l.time}","${l.action}","${l.target}","${l.operator}","${l.ip}","${l.severity}"`);
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `akira_audit_logs_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#6b3d24]/20 text-[#b08468] border border-[#6b3d24]/40 text-xs font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Sécurité & Conformité
            </span>
            <span className="text-xs text-[#a69580]">Registre Immuable SHA-256</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Registre d'Audit & Journal des Événements
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Historique chiffré de toutes les actions d'administration, élévations de privilèges et suspensions marchands.
          </p>
        </div>

        <button
          onClick={exportAuditCSV}
          className="px-4 py-2.5 rounded-xl bg-[#18130e] hover:bg-[#24160f] border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] text-xs font-semibold flex items-center gap-2 transition"
        >
          <Download className="w-4 h-4 text-[#b08468]" />
          <span>Exporter CSV</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] p-4 rounded-2xl">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a69580]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher par action, cible, opérateur ou IP..."
            className="w-full pl-10 pr-4 py-2 bg-[#18130e] border border-[rgba(230,185,141,0.15)] rounded-xl text-xs text-[#fbf7f0] placeholder-[#a69580] outline-none focus:border-[#b08468]"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-[#b08468]" />
          <select
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 bg-[#18130e] border border-[rgba(230,185,141,0.15)] rounded-xl text-xs text-[#ded2be] outline-none focus:border-[#b08468]"
          >
            <option value="ALL">Toutes les actions</option>
            <option value="SUSPEND_MERCHANT">SUSPEND_MERCHANT</option>
            <option value="PLAN_UPGRADE_VERIFIED">PLAN_UPGRADE_VERIFIED</option>
            <option value="API_SECRET_ROTATION">API_SECRET_ROTATION</option>
            <option value="QUARANTINE_OVERRIDE">QUARANTINE_OVERRIDE</option>
          </select>
        </div>
      </div>

      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(230,185,141,0.1)] text-[#a69580] text-xs font-semibold uppercase tracking-wider bg-[#18130e]">
                <th className="py-3.5 px-5">Horodatage</th>
                <th className="py-3.5 px-5">Action d'Audit</th>
                <th className="py-3.5 px-5">Entité Cible</th>
                <th className="py-3.5 px-5">Opérateur</th>
                <th className="py-3.5 px-5">Origine IP</th>
                <th className="py-3.5 px-5">Sévérité</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(230,185,141,0.06)]">
              {filteredLogs.map(l => (
                <tr key={l.id} className="hover:bg-[rgba(230,185,141,0.03)] transition-colors">
                  <td className="py-3.5 px-5 text-[#a69580] font-mono">{l.time}</td>
                  <td className="py-3.5 px-5">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#6b3d24]/20 border border-[#6b3d24]/40 text-[#b08468]">
                      {l.action}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-[#fbf7f0]">{l.target}</td>
                  <td className="py-3.5 px-5 text-[#ded2be]">{l.operator}</td>
                  <td className="py-3.5 px-5 text-[#a69580] font-mono text-[11px]">{l.ip}</td>
                  <td className="py-3.5 px-5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${
                      l.severity === 'HIGH' ? 'bg-amber-950/40 text-amber-300 border border-amber-600/30' :
                      l.severity === 'SECURITY' ? 'bg-red-950/40 text-red-300 border border-red-600/30' :
                      'bg-[#18130e] text-[#ded2be] border border-[rgba(230,185,141,0.2)]'
                    }`}>
                      {l.severity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}