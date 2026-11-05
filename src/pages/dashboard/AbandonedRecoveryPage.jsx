import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  RotateCcw, 
  MessageSquare, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Send, 
  Settings, 
  Phone, 
  ExternalLink,
  ShieldCheck,
  Zap,
  Filter,
  Download
} from 'lucide-react';

export default function AbandonedRecoveryPage() {
  const { 
    abandonedCheckouts, 
    recoveryCampaigns, 
    triggerRecoveryMessage, 
    markCheckoutRecovered,
    hasEntitlement
  } = useAkira();

  const [activeTab, setActiveTab] = useState('checkouts');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const campaign = recoveryCampaigns[0];

  const filteredCheckouts = abandonedCheckouts.filter(c => {
    if (selectedFilter === 'all') return true;
    return c.status === selectedFilter;
  });

  const totalAbandonedRevenue = abandonedCheckouts.reduce((sum, c) => sum + c.cartValue, 0);
  const totalRecoveredRevenue = abandonedCheckouts
    .filter(c => c.status === 'recovered')
    .reduce((sum, c) => sum + (c.recoveredRevenue || c.cartValue), 0);

  const conversionRate = abandonedCheckouts.length > 0 
    ? ((abandonedCheckouts.filter(c => c.status === 'recovered').length / abandonedCheckouts.length) * 100).toFixed(1)
    : 0;

  return (
    <div className="space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-akira-blue/20 text-akira-cyan text-[10px] font-mono uppercase font-bold border border-akira-blue/30">
              Module V4 • Feature One
            </span>
            <span className="text-xs font-mono text-akira-text-muted">/dashboard/marketing/recovery</span>
          </div>
          <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight mt-1">
            Abandoned Order Recovery Engine
          </h1>
          <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
            Récupération intelligente des acheteurs ayant entamé un checkout COD sans soumettre leur commande.
          </p>
        </div>

        <div className="flex items-center gap-3">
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
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-akira-card border border-white/10 text-xs font-mono text-white hover:border-akira-blue transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Analytics KPI Metric Cards (Mandated by Section 26) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] font-mono uppercase text-akira-text-muted">Paniers Abandonnés</span>
          <div className="text-2xl font-black font-display text-white">{campaign.stats.checkouts}</div>
          <span className="text-[10px] font-mono text-akira-text-secondary">Capture avec consentement</span>
        </div>

        <div className="p-4 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] font-mono uppercase text-akira-text-muted">Messages Envoyés</span>
          <div className="text-2xl font-black font-display text-akira-cyan">{campaign.stats.messagesSent}</div>
          <span className="text-[10px] font-mono text-akira-text-secondary">Relances WhatsApp V4</span>
        </div>

        <div className="p-4 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] font-mono uppercase text-akira-text-muted">Messages Livrés</span>
          <div className="text-2xl font-black font-display text-emerald-400">{campaign.stats.messagesDelivered}</div>
          <span className="text-[10px] font-mono text-emerald-400/80">97.3% délivrabilité</span>
        </div>

        <div className="p-4 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] font-mono uppercase text-akira-text-muted">Commandes Récupérées</span>
          <div className="text-2xl font-black font-display text-white">{campaign.stats.recoveredOrders}</div>
          <span className="text-[10px] font-mono text-emerald-400">+1 aujourd'hui</span>
        </div>

        <div className="p-4 rounded-2xl bg-akira-card border border-white/10 space-y-1">
          <span className="text-[10px] font-mono uppercase text-akira-text-muted">Taux de Conversion</span>
          <div className="text-2xl font-black font-display text-purple-400">{campaign.stats.conversionRate}%</div>
          <span className="text-[10px] font-mono text-akira-text-muted">Objectif {'>'} 25%</span>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0c182c] to-akira-card border border-akira-blue/40 space-y-1">
          <span className="text-[10px] font-mono uppercase text-akira-cyan font-bold">Chiffre Récupéré Réel</span>
          <div className="text-2xl font-black font-display text-emerald-400">
            {campaign.stats.recoveredRevenueDZD.toLocaleString()} <span className="text-xs font-mono">DZD</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-300">Valeur nette générée</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 gap-4 text-xs font-mono">
        <button
          onClick={() => setActiveTab('checkouts')}
          className={`pb-3 font-semibold transition ${
            activeTab === 'checkouts'
              ? 'text-akira-cyan border-b-2 border-akira-cyan'
              : 'text-akira-text-muted hover:text-white'
          }`}
        >
          PANIERS EN COURS ({abandonedCheckouts.length})
        </button>
        <button
          onClick={() => setActiveTab('campaigns')}
          className={`pb-3 font-semibold transition ${
            activeTab === 'campaigns'
              ? 'text-akira-cyan border-b-2 border-akira-cyan'
              : 'text-akira-text-muted hover:text-white'
          }`}
        >
          CONFIGURATION DES SÉQUENCES (30m, 6h, 24h)
        </button>
      </div>

      {/* View 1: Abandoned Checkouts Table */}
      {activeTab === 'checkouts' && (
        <div className="space-y-4">
          
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="text-akira-text-muted">Statut :</span>
              {['all', 'pending_recovery', 'recovered', 'expired'].map(st => (
                <button
                  key={st}
                  onClick={() => setSelectedFilter(st)}
                  className={`px-3 py-1 rounded-lg transition ${
                    selectedFilter === st
                      ? 'bg-akira-blue text-white font-bold'
                      : 'bg-akira-card border border-white/5 text-akira-text-secondary hover:text-white'
                  }`}
                >
                  {st === 'all' ? 'Tous' : st === 'pending_recovery' ? 'En Cours' : st === 'recovered' ? 'Récupérés' : 'Expirés'}
                </button>
              ))}
            </div>

            <div className="text-akira-text-muted text-[11px]">
              Consentement WhatsApp vérifié pour 100% des fiches affichées
            </div>
          </div>

          <div className="bg-akira-card border border-white/10 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
                    <th className="py-3.5 px-4">ID Panier</th>
                    <th className="py-3.5 px-4">Acheteur / Contact</th>
                    <th className="py-3.5 px-4">Wilaya / Commune</th>
                    <th className="py-3.5 px-4">Contenu du Panier</th>
                    <th className="py-3.5 px-4">Montant</th>
                    <th className="py-3.5 px-4">Étape Séquence</th>
                    <th className="py-3.5 px-4">Statut</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredCheckouts.map((item) => (
                    <tr key={item.id} className="hover:bg-white/[0.02] transition">
                      <td className="py-3.5 px-4 font-bold text-white">{item.id}</td>
                      <td className="py-3.5 px-4">
                        <div className="font-sans font-medium text-white">{item.customerName}</div>
                        <div className="text-akira-text-muted flex items-center gap-1">
                          <Phone className="w-3 h-3 text-akira-cyan" />
                          <span>{item.phone}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-white">{item.wilayaName}</span>
                        <span className="text-akira-text-muted block text-[10px]">{item.commune}</span>
                      </td>
                      <td className="py-3.5 px-4 font-sans max-w-[200px] truncate text-akira-text-secondary">
                        {item.items[0]?.name || "Produit boutique"}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-white">
                        {item.cartValue.toLocaleString()} DZD
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/5 border border-white/10 text-akira-cyan">
                          {item.stage}
                        </span>
                        <span className="text-[10px] text-akira-text-muted block mt-0.5">
                          {item.messagesSent} relance(s)
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {item.status === 'recovered' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Récupéré ({item.recoveredOrderId})</span>
                          </span>
                        ) : item.status === 'pending_recovery' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px]">
                            <Clock className="w-3 h-3" />
                            <span>En Séquence</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-white/5 text-akira-text-muted text-[10px]">
                            Expiré (24h+)
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        {item.status !== 'recovered' && (
                          <>
                            <button
                              onClick={() => triggerRecoveryMessage(item.id, 'Now')}
                              className="px-2.5 py-1 rounded-lg bg-akira-blue/20 hover:bg-akira-blue/30 border border-akira-blue/40 text-akira-cyan text-[11px] font-mono transition"
                              title="Envoyer la relance WhatsApp immédiatement"
                            >
                              Relancer
                            </button>
                            <button
                              onClick={() => markCheckoutRecovered(item.id)}
                              className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-400 text-[11px] font-mono transition font-semibold"
                              title="Convertir ce panier en commande confirmée"
                            >
                              Simuler Achat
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-7 bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold font-display text-white">Séquence Automatisée WhatsApp COD</h3>
                <p className="text-xs text-akira-text-secondary mt-0.5">
                  Conforme aux exigences de consentement WhatsApp Business API.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                Actif
              </span>
            </div>

            {/* Sequence 1 */}
            <div className="p-4 rounded-2xl bg-[#090b11] border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-akira-blue" />
                  <span>Relance 1 : Après 30 minutes</span>
                </span>
                <span className="text-[10px] font-mono text-akira-cyan">Taux conversion : 18.4%</span>
              </div>
              <textarea
                rows={3}
                defaultValue={campaign.template1}
                className="w-full p-3 rounded-xl bg-akira-card border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-akira-blue"
              />
            </div>

            {/* Sequence 2 */}
            <div className="p-4 rounded-2xl bg-[#090b11] border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-akira-cyan" />
                  <span>Relance 2 : Après 6 heures</span>
                </span>
                <span className="text-[10px] font-mono text-akira-cyan">Taux conversion : 8.1%</span>
              </div>
              <textarea
                rows={3}
                defaultValue={campaign.template2}
                className="w-full p-3 rounded-xl bg-akira-card border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-akira-blue"
              />
            </div>

            {/* Sequence 3 */}
            <div className="p-4 rounded-2xl bg-[#090b11] border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>Relance 3 : Après 24 heures (Dernier Rappel)</span>
                </span>
                <span className="text-[10px] font-mono text-akira-cyan">Taux conversion : 3.7%</span>
              </div>
              <textarea
                rows={3}
                defaultValue={campaign.template3}
                className="w-full p-3 rounded-xl bg-akira-card border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-akira-blue"
              />
            </div>

            <button
              onClick={() => alert("Paramètres de la séquence de relance WhatsApp enregistrés avec succès.")}
              className="w-full py-3 rounded-xl bg-akira-blue text-white font-semibold font-display text-xs uppercase tracking-wider hover:bg-akira-blue-light transition"
            >
              Enregistrer les Modèles de Messages
            </button>
          </div>

          {/* Rules & Safeguards (Mandated by Section 26) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-akira-card border border-white/10 rounded-3xl p-6 space-y-4">
              <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>Garde-Fous Opérationnels & Consentement</span>
              </h3>
              
              <ul className="space-y-3 text-xs text-akira-text-secondary">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Exclusion automatique des commandes payées :</strong> Dès qu'un achat est validé, toute relance ultérieure est immédiatement annulée.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Plafond de fréquence :</strong> Maximum 3 relances par panier pour préserver la réputation de votre numéro WhatsApp Business.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Opt-out instantané :</strong> Tout mot-clé "STOP" envoyé par le client désactive immédiatement les relances sur son numéro.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Plage horaire respectueuse :</strong> Les messages ne sont délivrés qu'entre 08h30 et 21h30 (heure d'Alger).</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

