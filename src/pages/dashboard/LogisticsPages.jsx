import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Truck, Tag, Search, Download, Printer, CheckCircle2, Clock, ExternalLink } from 'lucide-react';

export function ShipmentsPage() {
  const { orders } = useAkira();
  const shippedOrders = orders.filter(o => o.status === 'Shipped' || o.status === 'Delivered');

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
        Expéditions & Envois en Cours
      </h1>
      <div className="bg-akira-card border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
              <th className="py-3 px-4">Commande</th>
              <th className="py-3 px-4">Transporteur</th>
              <th className="py-3 px-4">N° de Suivi</th>
              <th className="py-3 px-4">Destination</th>
              <th className="py-3 px-4">Mode</th>
              <th className="py-3 px-4">Montant COD</th>
              <th className="py-3 px-4">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {shippedOrders.map(o => (
              <tr key={o.id} className="hover:bg-white/[0.02]">
                <td className="py-3.5 px-4 font-bold text-white">{o.id}</td>
                <td className="py-3.5 px-4 text-akira-cyan font-bold">{o.courier}</td>
                <td className="py-3.5 px-4 text-white">{o.trackingId}</td>
                <td className="py-3.5 px-4 text-akira-text-secondary">{o.wilayaName} ({o.commune})</td>
                <td className="py-3.5 px-4">{o.deliveryType}</td>
                <td className="py-3.5 px-4 text-emerald-400 font-bold">{o.total.toLocaleString()} DZD</td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-400 font-bold">
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ShippingLabelsPage() {
  const { orders } = useAkira();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
            Génération des Bordereaux d'Envoi
          </h1>
          <p className="text-xs text-akira-text-secondary mt-0.5">
            Impression thermique 100x150mm ou format A4 compatible Yalidine Express et ZR Express.
          </p>
        </div>
        <button
          onClick={() => { window.print(); }}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-akira-blue text-white text-xs font-mono font-bold"
        >
          <Printer className="w-4 h-4" />
          <span>Imprimer Tous les Bordereaux</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {orders.slice(0, 4).map(o => (
          <div key={o.id} className="p-6 rounded-2xl bg-akira-card border border-white/10 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="font-bold text-white text-sm">{o.courier} EXPRESS</span>
              <span className="text-akira-cyan font-bold">{o.trackingId}</span>
            </div>
            <div className="space-y-1 font-sans">
              <div className="text-white font-semibold">Destinataire : {o.customerName}</div>
              <div className="text-akira-text-secondary text-xs">Tél : {o.phone}</div>
              <div className="text-akira-text-muted text-xs">Adresse : {o.address}, {o.commune}, {o.wilayaName} ({o.wilayaCode})</div>
            </div>
            <div className="border-t border-white/10 pt-2 flex justify-between font-bold text-white text-sm">
              <span>Montant COD à Encaisser :</span>
              <span className="text-emerald-400">{o.total.toLocaleString()} DZD</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState('YAL-DZ-881924');
  const [trackResult, setTrackResult] = useState({
    carrier: "Yalidine Express",
    status: "Livré à destination",
    step: 4,
    steps: [
      { title: "Colis enregistré et étiquette émise", date: "4 Nov 10:14", done: true },
      { title: "Pris en charge au Hub d'Alger", date: "4 Nov 18:30", done: true },
      { title: "En cours d'acheminement agence destination", date: "5 Nov 08:20", done: true },
      { title: "Remis au client & Montant COD encaissé", date: "5 Nov 14:20", done: true },
    ]
  });

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
        Suivi Multi-Transporteurs
      </h1>
      <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#090b11] border border-white/10 text-white font-mono text-xs"
          />
          <button
            onClick={() => alert(`Suivi mis à jour pour ${trackingNumber}`)}
            className="px-4 py-2.5 rounded-xl bg-akira-blue text-white font-mono text-xs font-bold"
          >
            Vérifier
          </button>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-4 font-mono text-xs">
          <div className="flex justify-between items-center text-white">
            <span className="font-bold">{trackResult.carrier}</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">{trackResult.status}</span>
          </div>

          <div className="space-y-3 pt-2">
            {trackResult.steps.map((st, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-sans">{st.title}</div>
                  <div className="text-[10px] text-akira-text-muted">{st.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CampaignsPage() {
  const { recoveryCampaigns } = useAkira();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
        Campagnes & Automatisations Commerciales
      </h1>
      <div className="p-6 rounded-3xl bg-akira-card border border-white/10 space-y-4">
        <h3 className="text-lg font-bold font-display text-white">Campagnes Actives</h3>
        {recoveryCampaigns.map(camp => (
          <div key={camp.id} className="p-4 rounded-2xl bg-[#090b11] border border-white/5 flex items-center justify-between text-xs font-mono">
            <div>
              <strong className="text-white block font-sans text-sm">{camp.name}</strong>
              <span className="text-akira-text-muted">Déclencheurs : 30 min • 6h • 24h</span>
            </div>
            <div className="text-right">
              <span className="text-emerald-400 font-bold text-sm block">+{camp.stats.recoveredRevenueDZD.toLocaleString()} DZD</span>
              <span className="text-[10px] text-akira-text-muted">{camp.stats.recoveredOrders} commandes récupérées</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

