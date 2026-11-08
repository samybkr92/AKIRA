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
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5" />
              Transit National
            </span>
            <span className="text-xs text-[#a69580]">Colis en Route</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Expéditions &amp; Envois en Cours
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Suivi consolidé de l'ensemble des colis en phase d'acheminement et de livraison finale.
          </p>
        </div>
      </div>

      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(230,185,141,0.1)] text-[#a69580] text-xs font-semibold uppercase tracking-wider bg-[#18130e]/60">
                <th className="py-3.5 px-5">Commande</th>
                <th className="py-3.5 px-5">Transporteur</th>
                <th className="py-3.5 px-5">N° de Suivi</th>
                <th className="py-3.5 px-5">Destination</th>
                <th className="py-3.5 px-5">Mode</th>
                <th className="py-3.5 px-5">Montant COD</th>
                <th className="py-3.5 px-5">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(230,185,141,0.06)]">
              {shippedOrders.map(o => (
                <tr key={o.id} className="hover:bg-[#18130e]/40 transition-colors">
                  <td className="py-3.5 px-5 font-bold text-[#fbf7f0] font-mono">{o.id}</td>
                  <td className="py-3.5 px-5 text-[#c8864e] font-semibold">{o.courier}</td>
                  <td className="py-3.5 px-5 text-[#ded2be] font-mono">{o.trackingId}</td>
                  <td className="py-3.5 px-5 text-[#ded2be]">{o.wilayaName} <span className="text-[#a69580] font-normal">({o.commune})</span></td>
                  <td className="py-3.5 px-5 text-[#a69580]">{o.deliveryType === 'Stop-Desk' ? 'Agence' : 'Domicile'}</td>
                  <td className="py-3.5 px-5 text-emerald-400 font-bold font-mono tabular-nums">{(o.total || 0).toLocaleString()} DZD</td>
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
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              Impression Thermique
            </span>
            <span className="text-xs text-[#a69580]">100x150mm &amp; A4</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Génération des Bordereaux d'Envoi
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Impression thermique rapide et bordereaux normalisés certifiés Yalidine Express et ZR Express.
          </p>
        </div>
        <button
          onClick={() => { window.print(); }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] text-xs font-semibold shadow-lg shadow-[#804d2a]/25 transition-all duration-200 shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Imprimer Tous les Bordereaux</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {orders.slice(0, 4).map(o => (
          <div 
            key={o.id} 
            className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-4 shadow-xl relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300"
          >
            <div className="flex justify-between items-center border-b border-[rgba(230,185,141,0.1)] pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#c8864e]" />
                <span className="font-bold text-[#fbf7f0] text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {o.courier} EXPRESS
                </span>
              </div>
              <span className="text-[#c8864e] font-mono font-bold text-xs bg-[#804d2a]/20 px-2.5 py-1 rounded-full border border-[#804d2a]/30">
                {o.trackingId}
              </span>
            </div>
            
            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-1.5 text-xs">
              <div className="text-[#fbf7f0] font-semibold flex items-center justify-between">
                <span>Destinataire : {o.customerName}</span>
                <span className="text-emerald-400 font-mono">{o.phone}</span>
              </div>
              <div className="text-[#ded2be] flex items-center gap-1.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#c8864e] shrink-0" />
                <span>{o.address}, {o.commune}, {o.wilayaName} ({o.wilayaCode})</span>
              </div>
            </div>

            <div className="border-t border-[rgba(230,185,141,0.1)] pt-3 flex justify-between items-center">
              <span className="text-xs text-[#a69580] font-medium">Montant COD à Encaisser :</span>
              <span className="text-lg font-black text-emerald-400 font-mono tabular-nums">{(o.total || 0).toLocaleString()} DZD</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState('YAL-DZ-881924');
  const [trackAlert, setTrackAlert] = useState(false);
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
          <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5" />
            Suivi Centralisé
          </span>
          <span className="text-xs text-[#a69580]">Multi-Opérateurs</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Suivi Multi-Transporteurs
        </h1>
        <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
          Renseignez n'importe quel numéro de suivi pour interroger l'état d'avancement du colis.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-6 shadow-xl">
        <div className="flex gap-3">
          <input
            type="text"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            className="flex-1 px-4 py-3 rounded-full bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] font-mono text-xs placeholder-[#a69580]/50 outline-none focus:border-[#804d2a] transition"
          />
          <button
            onClick={() => {
              setTrackAlert(true);
              setTimeout(() => setTrackAlert(false), 3000);
            }}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] text-xs font-semibold shadow-md shadow-[#804d2a]/25 transition-all duration-200 cursor-pointer"
          >
            Vérifier
          </button>
        </div>

        {trackAlert && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Suivi télémétrique actualisé en direct avec le hub transporteur.</span>
          </div>
        )}

        <div className="pt-5 border-t border-[rgba(230,185,141,0.1)] space-y-5">
          <div className="flex justify-between items-center text-[#fbf7f0]">
            <span className="font-bold text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>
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
                  <div className="text-[#fbf7f0] text-xs font-semibold">{st.title}</div>
                  <div className="text-[11px] text-[#a69580] mt-0.5 font-mono">{st.date}</div>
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
          <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Automations &amp; Relances
          </span>
          <span className="text-xs text-[#a69580]">Performance Commerciale</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Campagnes &amp; Automatisations Commerciales
        </h1>
        <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
          Déclencheurs automatisés de relance des paniers et flux promotionnels récurrents.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-5 shadow-xl">
        <h3 
          className="text-base font-bold text-[#fbf7f0] tracking-tight"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Campagnes Actives en Production
        </h3>
        {recoveryCampaigns.map(camp => (
          <div 
            key={camp.id} 
            className="p-5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] hover:border-[#804d2a]/30 flex items-center justify-between text-xs transition-colors"
          >
            <div>
              <strong className="text-[#fbf7f0] block text-sm font-semibold">{camp.name}</strong>
              <span className="text-[#a69580] text-xs block mt-1">Déclencheurs : 30 min • 6h • 24h</span>
            </div>
            <div className="text-right">
              <span className="text-emerald-400 font-bold text-base block font-mono">
                +{(camp.stats?.recoveredRevenueDZD || 0).toLocaleString()} DZD
              </span>
              <span className="text-[11px] text-[#ded2be]">{camp.stats?.recoveredOrders || 0} commandes récupérées</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
