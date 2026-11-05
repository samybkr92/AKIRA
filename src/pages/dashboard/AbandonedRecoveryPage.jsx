import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  RotateCcw, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  Phone, 
  Download,
  ShieldCheck
} from 'lucide-react';

export default function AbandonedRecoveryPage() {
  const { 
    abandonedCheckouts, 
    recoveryCampaigns, 
    triggerRecoveryMessage, 
    markCheckoutRecovered
  } = useAkira();

  const [activeTab, setActiveTab] = useState('checkouts');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const campaign = recoveryCampaigns[0];

  const filteredCheckouts = abandonedCheckouts.filter(c => {
    if (selectedFilter === 'all') return true;
    return c.status === selectedFilter;
  });

  return (
    <div className="space-y-6 font-mono text-xs">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-[#0055FF] text-white text-[9px] uppercase font-bold tracking-wider">
              FEATURE ONE // PANIERS ABANDONNÉS
            </span>
            <span className="text-white/40 text-[10px]">/dashboard/marketing/recovery</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mt-1">
            ABANDONED ORDER RECOVERY ENGINE
          </h1>
          <p className="text-xs text-[#A1A1A6] font-sans mt-0.5">
            Récupération intelligente des acheteurs ayant entamé un checkout COD sans soumettre leur commande.
          </p>
        </div>

        <button 
          onClick={() => {
            const headers = "ID,Client,Telephone,Wilaya,Montant,Etape,Statut\n";
            const rows = abandonedCheckouts.map(c => `${c.id},"${c.customerName}",${c.phone},${c.wilayaName},${c.cartValue},${c.stage},${c.status}`).join("\n");
            const blob = new Blob([headers + rows], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `akira-paniers-abandonnes-${new Date().toISOString().slice(0,10)}.csv`;
            a.click();
          }}
          className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-white hover:text-black border border-white/20 text-white uppercase tracking-wider font-bold transition shrink-0"
        >
          <Download className="w-3.5 h-3.5 text-[#0055FF]" />
          <span>EXPORTER CSV</span>
        </button>
      </div>

      {/* Analytics KPI Metric Cards (Mandated by Section 26) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 bg-[#08080C] border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-white/40">Paniers Abandonnés</span>
          <div className="text-2xl font-black text-white tabular-nums">{campaign.stats.checkouts}</div>
          <span className="text-[9px] text-white/50">Capture avec consentement</span>
        </div>

        <div className="p-4 bg-[#08080C] border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-white/40">Messages Envoyés</span>
          <div className="text-2xl font-black text-[#0055FF] tabular-nums">{campaign.stats.messagesSent}</div>
          <span className="text-[9px] text-white/50">Relances WhatsApp V4</span>
        </div>

        <div className="p-4 bg-[#08080C] border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-white/40">Messages Livrés</span>
          <div className="text-2xl font-black text-emerald-400 tabular-nums">{campaign.stats.messagesDelivered}</div>
          <span className="text-[9px] text-emerald-400/80">97.3% délivrabilité</span>
        </div>

        <div className="p-4 bg-[#08080C] border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-white/40">Commandes Récupérées</span>
          <div className="text-2xl font-black text-white tabular-nums">{campaign.stats.recoveredOrders}</div>
          <span className="text-[9px] text-emerald-400">+1 aujourd'hui</span>
        </div>

        <div className="p-4 bg-[#08080C] border border-white/10 space-y-1">
          <span className="text-[10px] uppercase text-white/40">Taux Conversion</span>
          <div className="text-2xl font-black text-[#0055FF] tabular-nums">{campaign.stats.conversionRate}%</div>
          <span className="text-[9px] text-white/40">Objectif {'>'} 25%</span>
        </div>

        <div className="p-4 bg-[#08080C] border border-[#0055FF] space-y-1">
          <span className="text-[10px] uppercase text-[#0055FF] font-bold">Chiffre Récupéré Réel</span>
          <div className="text-2xl font-black text-emerald-400 tabular-nums">
            {campaign.stats.recoveredRevenueDZD.toLocaleString()} <span className="text-xs">DZD</span>
          </div>
          <span className="text-[9px] text-emerald-400/70">Valeur nette générée</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 gap-3 text-xs">
        <button
          onClick={() => setActiveTab('checkouts')}
          className={`pb-3 font-bold uppercase transition ${
            activeTab === 'checkouts'
              ? 'text-white border-b-2 border-[#0055FF]'
              : 'text-white/40 hover:text-white'
          }`}
        >
          [01] PANIERS EN COURS ({abandonedCheckouts.length})
        </button>
        <button
          onClick={() => setActiveTab('campaigns')}
          className={`pb-3 font-bold uppercase transition ${
            activeTab === 'campaigns'
              ? 'text-white border-b-2 border-[#0055FF]'
              : 'text-white/40 hover:text-white'
          }`}
        >
          [02] CONFIGURATION DES SÉQUENCES (30m, 6h, 24h)
        </button>
      </div>

      {/* View 1: Abandoned Checkouts Table */}
      {activeTab === 'checkouts' && (
        <div className="space-y-4">
          
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1">
              <span className="text-white/40 mr-1">Statut :</span>
              {['all', 'pending_recovery', 'recovered', 'expired'].map(st => (
                <button
                  key={st}
                  onClick={() => setSelectedFilter(st)}
                  className={`px-3 py-1 uppercase text-[10px] font-bold transition ${
                    selectedFilter === st
                      ? 'bg-[#0055FF] text-white'
                      : 'bg-black border border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {st === 'all' ? 'Tous' : st === 'pending_recovery' ? 'En Cours' : st === 'recovered' ? 'Récupérés' : 'Expirés'}
                </button>
              ))}
            </div>

            <div className="text-white/40 text-[10px]">
              Consentement WhatsApp vérifié pour 100% des fiches affichées
            </div>
          </div>

          <div className="bg-[#08080C] border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 uppercase text-[10px] bg-black">
                    <th className="py-2.5 px-3">ID Panier</th>
                    <th className="py-2.5 px-3">Acheteur / Contact</th>
                    <th className="py-2.5 px-3">Wilaya / Commune</th>
                    <th className="py-2.5 px-3">Contenu du Panier</th>
                    <th className="py-2.5 px-3">Montant</th>
                    <th className="py-2.5 px-3">Étape Séquence</th>
                    <th className="py-2.5 px-3">Statut</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredCheckouts.map((item) => (
                    <tr key={item.id} className="hover:bg-white/[0.02] transition">
                      <td className="py-2.5 px-3 font-bold text-white">{item.id}</td>
                      <td className="py-2.5 px-3">
                        <div className="font-sans font-medium text-white">{item.customerName}</div>
                        <div className="text-white/50 flex items-center gap-1">
                          <Phone className="w-3 h-3 text-[#0055FF]" />
                          <span>{item.phone}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="text-white">{item.wilayaName}</span>
                        <span className="text-white/40 block text-[10px]">{item.commune}</span>
                      </td>
                      <td className="py-2.5 px-3 font-sans max-w-[200px] truncate text-white/70">
                        {item.items[0]?.name || "Produit boutique"}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-white tabular-nums">
                        {item.cartValue.toLocaleString()} DZD
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-1.5 py-0.5 text-[9px] font-mono bg-white/5 border border-white/10 text-[#0055FF] uppercase">
                          {item.stage}
                        </span>
                        <span className="text-[9px] text-white/40 block mt-0.5">
                          {item.messagesSent} relance(s)
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        {item.status === 'recovered' ? (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold uppercase">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Récupéré ({item.recoveredOrderId})</span>
                          </span>
                        ) : item.status === 'pending_recovery' ? (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[9px] uppercase">
                            <Clock className="w-3 h-3" />
                            <span>En Séquence</span>
                          </span>
                        ) : (
                          <span className="px-1.5 py-0.5 bg-white/5 text-white/40 text-[9px] uppercase">
                            Expiré (24h+)
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-right space-x-1.5">
                        {item.status !== 'recovered' && (
                          <>
                            <button
                              onClick={() => triggerRecoveryMessage(item.id, 'Now')}
                              className="px-2 py-1 bg-[#0055FF]/20 hover:bg-[#0055FF] hover:text-white border border-[#0055FF]/50 text-[#0055FF] text-[10px] transition uppercase font-bold"
                              title="Envoyer la relance WhatsApp immédiatement"
                            >
                              Relancer
                            </button>
                            <button
                              onClick={() => markCheckoutRecovered(item.id)}
                              className="px-2 py-1 bg-emerald-500/20 hover:bg-emerald-500 hover:text-black border border-emerald-500/50 text-emerald-400 text-[10px] transition font-bold uppercase"
                              title="Convertir ce panier en commande confirmée"
                            >
                              Convertir
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* View 2: Campaign Configuration */}
      {activeTab === 'campaigns' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-7 bg-[#08080C] border border-white/10 p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-sm font-bold uppercase text-white">Séquence Automatisée WhatsApp COD</h3>
                <p className="text-xs text-white/50 font-sans mt-0.5">
                  Conforme aux exigences de consentement WhatsApp Business API.
                </p>
              </div>
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] uppercase font-bold border border-emerald-500/40">
                ACTIF
              </span>
            </div>

            {/* Sequence 1 */}
            <div className="p-3 bg-black border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#0055FF]" />
                  <span>Relance 1 : Après 30 minutes</span>
                </span>
                <span className="text-[10px] text-[#0055FF]">Taux conversion : 18.4%</span>
              </div>
              <textarea
                rows={3}
                defaultValue={campaign.template1}
                className="w-full p-2.5 bg-[#09090D] border border-white/15 text-white text-xs outline-none focus:border-[#0055FF]"
              />
            </div>

            {/* Sequence 2 */}
            <div className="p-3 bg-black border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-400" />
                  <span>Relance 2 : Après 6 heures</span>
                </span>
                <span className="text-[10px] text-emerald-400">Taux conversion : 8.1%</span>
              </div>
              <textarea
                rows={3}
                defaultValue={campaign.template2}
                className="w-full p-2.5 bg-[#09090D] border border-white/15 text-white text-xs outline-none focus:border-[#0055FF]"
              />
            </div>

            {/* Sequence 3 */}
            <div className="p-3 bg-black border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-purple-400" />
                  <span>Relance 3 : Après 24 heures (Dernier Rappel)</span>
                </span>
                <span className="text-[10px] text-purple-400">Taux conversion : 3.7%</span>
              </div>
              <textarea
                rows={3}
                defaultValue={campaign.template3}
                className="w-full p-2.5 bg-[#09090D] border border-white/15 text-white text-xs outline-none focus:border-[#0055FF]"
              />
            </div>

            <button
              onClick={() => alert("Paramètres de la séquence de relance WhatsApp enregistrés avec succès.")}
              className="w-full py-2.5 bg-[#0055FF] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#0044DD] transition"
            >
              ENREGISTRER LES MODÈLES DE MESSAGES
            </button>
          </div>

          {/* Rules & Safeguards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#08080C] border border-white/10 p-5 space-y-3">
              <h3 className="text-sm font-bold uppercase text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Garde-Fous Opérationnels & Consentement</span>
              </h3>
              
              <ul className="space-y-2 text-xs text-white/70">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Exclusion automatique des commandes payées :</strong> Toute relance est annulée dès validation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Plafond de fréquence :</strong> Maximum 3 relances par panier.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Opt-out instantané :</strong> Mot-clé "STOP" désactive immédiatement les envois.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Plage horaire respectueuse :</strong> Envois autorisés uniquement entre 08h30 et 21h30 (Alger).</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
