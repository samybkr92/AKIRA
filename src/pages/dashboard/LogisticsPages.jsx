import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Truck, Tag, Search, Download, Printer, CheckCircle2, Clock, ExternalLink, Sparkles, MapPin } from 'lucide-react';

export function ShipmentsPage() {
  const { orders } = useAkira();
  const shippedOrders = orders.filter(o => o.status === 'Shipped' || o.status === 'Delivered');

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5" />
              Transit National
            </span>
            <span className="text-xs text-white/40">Colis en Route</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Expéditions & Envois en Cours
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            Suivi consolidé de l'ensemble des colis en phase d'acheminement et de livraison finale.
          </p>
        </div>
      </div>

      <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] text-white/50 text-xs font-semibold uppercase tracking-wider bg-white/[0.01]">
                <th className="py-3.5 px-5">Commande</th>
                <th className="py-3.5 px-5">Transporteur</th>
                <th className="py-3.5 px-5">N° de Suivi</th>
                <th className="py-3.5 px-5">Destination</th>
                <th className="py-3.5 px-5">Mode</th>
                <th className="py-3.5 px-5">Montant COD</th>
                <th className="py-3.5 px-5">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {shippedOrders.map(o => (
                <tr key={o.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-5 font-bold text-white font-mono">{o.id}</td>
                  <td className="py-3.5 px-5 text-[#e8a46e] font-semibold">{o.courier}</td>
                  <td className="py-3.5 px-5 text-white/80 font-mono">{o.trackingId}</td>
                  <td className="py-3.5 px-5 text-white/70">{o.wilayaName} <span className="text-white/40 font-normal">({o.commune})</span></td>
                  <td className="py-3.5 px-5 text-white/60">{o.deliveryType === 'Stop-Desk' ? 'Agence' : 'Domicile'}</td>
                  <td className="py-3.5 px-5 text-emerald-400 font-bold font-mono tabular-nums">{o.total.toLocaleString()} DZD</td>
                  <td className="py-3.5 px-5">
                    <span className="px-3 py-1 rounded-full text-xs bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold inline-flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {o.status}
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

export function ShippingLabelsPage() {
  const { orders } = useAkira();

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              Impression Thermique
            </span>
            <span className="text-xs text-white/40">100x150mm & A4</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Génération des Bordereaux d'Envoi
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            Impression thermique rapide et bordereaux normalisés certifiés Yalidine Express et ZR Express.
          </p>
        </div>
        <button
          onClick={() => { window.print(); }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white text-xs font-semibold shadow-lg shadow-[#c47c3e]/20 transition-all duration-200 shrink-0 self-start sm:self-auto"
        >
          <Printer className="w-4 h-4" />
          <span>Imprimer Tous les Bordereaux</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {orders.slice(0, 4).map(o => (
          <div 
            key={o.id} 
            className="p-6 rounded-3xl bg-[#0b0e14] border border-white/[0.08] space-y-4 shadow-xl relative overflow-hidden group hover:border-[#c47c3e]/30 transition-all duration-300"
          >
            <div className="flex justify-between items-center border-b border-white/[0.06] pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#d89052]" />
                <span className="font-bold text-white text-sm" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
                  {o.courier} EXPRESS
                </span>
              </div>
              <span className="text-[#e8a46e] font-mono font-bold text-xs bg-[#c47c3e]/10 px-2.5 py-1 rounded-full border border-[#c47c3e]/20">
                {o.trackingId}
              </span>
            </div>
            
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-1.5 text-xs">
              <div className="text-white font-semibold flex items-center justify-between">
                <span>Destinataire : {o.customerName}</span>
                <span className="text-emerald-400 font-mono">{o.phone}</span>
              </div>
              <div className="text-white/60 flex items-center gap-1.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#d89052] shrink-0" />
                <span>{o.address}, {o.commune}, {o.wilayaName} ({o.wilayaCode})</span>
              </div>
            </div>

            <div className="border-t border-white/[0.06] pt-3 flex justify-between items-center">
              <span className="text-xs text-white/50 font-medium">Montant COD à Encaisser :</span>
              <span className="text-lg font-black text-emerald-400 font-mono tabular-nums">{o.total.toLocaleString()} DZD</span>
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
    <div className="space-y-8 max-w-2xl font-sans">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5" />
            Suivi Centralisé
          </span>
          <span className="text-xs text-white/40">Multi-Opérateurs</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Suivi Multi-Transporteurs
        </h1>
        <p className="text-xs sm:text-sm text-white/60 mt-1">
          Renseignez n'importe quel numéro de suivi pour interroger l'état d'avancement du colis.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-[#0b0e14] border border-white/[0.08] space-y-6 shadow-xl">
        <div className="flex gap-3">
          <input
            type="text"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            className="flex-1 px-4 py-3 rounded-full bg-white/[0.04] border border-white/10 text-white font-mono text-xs placeholder-white/30 outline-none focus:border-[#c47c3e] transition"
          />
          <button
            onClick={() => alert(`Suivi mis à jour pour ${trackingNumber}`)}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white text-xs font-semibold shadow-md shadow-[#c47c3e]/20 transition-all duration-200"
          >
            Vérifier
          </button>
        </div>

        <div className="pt-5 border-t border-white/[0.06] space-y-5">
          <div className="flex justify-between items-center text-white">
            <span className="font-bold text-sm" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
              {trackResult.carrier}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold text-xs flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {trackResult.status}
            </span>
          </div>

          <div className="space-y-4 pt-2">
            {trackResult.steps.map((st, i) => (
              <div key={i} className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-white text-xs font-semibold">{st.title}</div>
                  <div className="text-[11px] text-white/40 mt-0.5 font-mono">{st.date}</div>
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
    <div className="space-y-8 font-sans">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Automations & Relances
          </span>
          <span className="text-xs text-white/40">Performance Commerciale</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Campagnes & Automatisations Commerciales
        </h1>
        <p className="text-xs sm:text-sm text-white/60 mt-1">
          Déclencheurs automatisés de relance des paniers et flux promotionnels récurrents.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-[#0b0e14] border border-white/[0.08] space-y-5 shadow-xl">
        <h3 
          className="text-base font-bold text-white tracking-tight"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Campagnes Actives en Production
        </h3>
        {recoveryCampaigns.map(camp => (
          <div 
            key={camp.id} 
            className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] flex items-center justify-between text-xs transition-colors"
          >
            <div>
              <strong className="text-white block text-sm font-semibold">{camp.name}</strong>
              <span className="text-white/50 text-xs block mt-1">Déclencheurs : 30 min • 6h • 24h</span>
            </div>
            <div className="text-right">
              <span className="text-emerald-400 font-bold text-base block font-mono">
                +{camp.stats.recoveredRevenueDZD.toLocaleString()} DZD
              </span>
              <span className="text-[11px] text-white/50">{camp.stats.recoveredOrders} commandes récupérées</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
