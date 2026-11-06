import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  RotateCcw, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  Phone, 
  Download,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  TrendingUp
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
    <div className="space-y-8 font-sans">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              Récupération Intelligente
            </span>
            <span className="text-xs text-white/40">WhatsApp Automated Flow</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Moteur de Récupération des Paniers Abandonnés
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            Conversion automatique des prospects ayant entamé un formulaire de commande COD sans le soumettre.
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
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-semibold transition shrink-0 self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5 text-[#e8a46e]" />
          <span>Exporter CSV</span>
        </button>
      </div>

      {/* Analytics KPI Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-5 rounded-2xl bg-[#0b0e14] border border-white/[0.08] shadow-lg space-y-1.5">
          <span className="text-xs text-white/50 font-medium">Paniers Détectés</span>
          <div className="text-2xl font-black text-white tabular-nums" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {campaign.stats.checkouts}
          </div>
          <span className="text-[11px] text-white/40">Avec numéro valide</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0b0e14] border border-white/[0.08] shadow-lg space-y-1.5">
          <span className="text-xs text-white/50 font-medium">Messages Envoyés</span>
          <div className="text-2xl font-black text-[#e8a46e] tabular-nums" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {campaign.stats.messagesSent}
          </div>
          <span className="text-[11px] text-white/40">Relances WhatsApp</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0b0e14] border border-white/[0.08] shadow-lg space-y-1.5">
          <span className="text-xs text-white/50 font-medium">Messages Délivrés</span>
          <div className="text-2xl font-black text-emerald-400 tabular-nums" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {campaign.stats.messagesDelivered}
          </div>
          <span className="text-[11px] text-emerald-400/80 font-medium">97.3% délivrabilité</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0b0e14] border border-white/[0.08] shadow-lg space-y-1.5">
          <span className="text-xs text-white/50 font-medium">Commandes Récupérées</span>
          <div className="text-2xl font-black text-white tabular-nums" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {campaign.stats.recoveredOrders}
          </div>
          <span className="text-[11px] text-emerald-400 font-semibold">+1 aujourd'hui</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0b0e14] border border-white/[0.08] shadow-lg space-y-1.5">
          <span className="text-xs text-white/50 font-medium">Taux Conversion</span>
          <div className="text-2xl font-black text-[#e8a46e] tabular-nums" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {campaign.stats.conversionRate}%
          </div>
          <span className="text-[11px] text-white/40">Objectif {'>'} 25%</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0b0e14] border border-[#c47c3e]/30 shadow-lg space-y-1.5">
          <span className="text-xs text-[#e8a46e] font-semibold">Chiffre Récupéré</span>
          <div className="text-xl font-black text-emerald-400 tabular-nums" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {campaign.stats.recoveredRevenueDZD.toLocaleString()} <span className="text-[11px] font-medium text-emerald-400/70">DZD</span>
          </div>
          <span className="text-[11px] text-emerald-400 font-semibold">100% Cash-on-Delivery</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/[0.06] pb-3">
        <button
          onClick={() => setActiveTab('checkouts')}
          className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
            activeTab === 'checkouts'
              ? 'bg-gradient-to-r from-[#d89052] to-[#c47c3e] text-white shadow-md shadow-[#c47c3e]/20'
              : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
          }`}
        >
          Paniers Abandonnés en Direct ({abandonedCheckouts.length})
        </button>

        <button
          onClick={() => setActiveTab('sequence')}
          className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
            activeTab === 'sequence'
              ? 'bg-gradient-to-r from-[#d89052] to-[#c47c3e] text-white shadow-md shadow-[#c47c3e]/20'
              : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
          }`}
        >
          Séquence de Relance Automatique (3 Étapes)
        </button>
      </div>

      {/* Tab: Checkouts Table */}
      {activeTab === 'checkouts' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/50 mr-1">Filtrer par état :</span>
            {[
              { id: 'all', label: 'Tous' },
              { id: 'Recovered', label: 'Récupérés' },
              { id: 'In Recovery', label: 'En Relance' },
              { id: 'Abandoned', label: 'Non Convertis' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                  selectedFilter === f.id
                    ? 'bg-white/10 text-white border border-white/20'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/[0.08] text-white/50 text-xs font-semibold uppercase tracking-wider bg-white/[0.01]">
                    <th className="py-3.5 px-5">ID Session</th>
                    <th className="py-3.5 px-5">Client & Contact</th>
                    <th className="py-3.5 px-5">Wilaya</th>
                    <th className="py-3.5 px-5">Articles</th>
                    <th className="py-3.5 px-5">Montant Panier</th>
                    <th className="py-3.5 px-5">Dernière Relance</th>
                    <th className="py-3.5 px-5">Statut</th>
                    <th className="py-3.5 px-5 text-right">Action Rapide</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {filteredCheckouts.map(c => (
                    <tr key={c.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 px-5 font-mono text-white/70 font-semibold">{c.id}</td>
                      <td className="py-3.5 px-5">
                        <div className="font-semibold text-white">{c.customerName}</div>
                        <div className="text-white/50 font-mono text-[11px]">{c.phone}</div>
                      </td>
                      <td className="py-3.5 px-5 text-white/80">{c.wilayaName}</td>
                      <td className="py-3.5 px-5 text-white/70 max-w-xs truncate">
                        {c.items.map(i => `${i.qty}x ${i.name}`).join(', ')}
                      </td>
                      <td className="py-3.5 px-5 font-bold text-white font-mono tabular-nums">
                        {c.cartValue.toLocaleString()} DZD
                      </td>
                      <td className="py-3.5 px-5 text-white/50 text-[11px]">
                        {c.lastMessageSent || 'En attente 30min'}
                      </td>
                      <td className="py-3.5 px-5">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 ${
                          c.status === 'Recovered'
                            ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400'
                            : c.status === 'In Recovery'
                            ? 'bg-[#c47c3e]/15 border border-[#c47c3e]/30 text-[#e8a46e]'
                            : 'bg-rose-500/15 border border-rose-500/30 text-rose-400'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            c.status === 'Recovered' ? 'bg-emerald-400' : c.status === 'In Recovery' ? 'bg-[#d89052]' : 'bg-rose-400'
                          }`} />
                          {c.status === 'Recovered' ? 'Récupéré' : c.status === 'In Recovery' ? 'En Relance' : 'Abandonné'}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        {c.status !== 'Recovered' && (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => triggerRecoveryMessage(c.id)}
                              className="px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-[11px] font-semibold transition"
                              title="Déclencher WhatsApp"
                            >
                              Relancer
                            </button>
                            <button
                              onClick={() => markCheckoutRecovered(c.id)}
                              className="px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold transition"
                              title="Marquer comme converti"
                            >
                              Valider COD
                            </button>
                          </div>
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

      {/* Tab: Automated Sequence Configuration */}
      {activeTab === 'sequence' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-7 bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
              <div>
                <h3 
                  className="text-lg font-bold text-white tracking-tight"
                  style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                >
                  Modèles de Relance Automatique (Multi-Étapes)
                </h3>
                <p className="text-xs text-white/50 mt-1">
                  Déclenchés uniquement si le prospect a validé la case de consentement WhatsApp.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                Actif
              </span>
            </div>

            {/* Sequence 1 */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#d89052]" />
                  <span>Relance 1 : Après 30 minutes</span>
                </span>
                <span className="text-xs text-[#e8a46e] font-medium">Taux conversion : 18.4%</span>
              </div>
              <textarea
                rows={3}
                defaultValue={campaign.template1}
                className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white text-xs outline-none focus:border-[#c47c3e] transition"
              />
            </div>

            {/* Sequence 2 */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Relance 2 : Après 6 heures</span>
                </span>
                <span className="text-xs text-emerald-400 font-medium">Taux conversion : 8.1%</span>
              </div>
              <textarea
                rows={3}
                defaultValue={campaign.template2}
                className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white text-xs outline-none focus:border-[#c47c3e] transition"
              />
            </div>

            {/* Sequence 3 */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>Relance 3 : Après 24 heures (Dernier Rappel)</span>
                </span>
                <span className="text-xs text-purple-400 font-medium">Taux conversion : 3.7%</span>
              </div>
              <textarea
                rows={3}
                defaultValue={campaign.template3}
                className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white text-xs outline-none focus:border-[#c47c3e] transition"
              />
            </div>

            <button
              onClick={() => alert("Paramètres de la séquence de relance WhatsApp enregistrés avec succès.")}
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white font-semibold text-xs shadow-lg shadow-[#c47c3e]/20 transition-all duration-200"
            >
              Enregistrer les Modèles de Messages
            </button>
          </div>

          {/* Rules & Safeguards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-7 space-y-4 shadow-xl">
              <h3 
                className="text-base font-bold text-white tracking-tight flex items-center gap-2"
                style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
              >
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>Garde-Fous Opérationnels & Consentement</span>
              </h3>
              
              <ul className="space-y-3 text-xs text-white/70">
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Exclusion automatique des commandes payées :</strong> Toute relance est annulée immédiatement dès la confirmation du bon de commande.</span>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Plafond de fréquence strict :</strong> Maximum 3 relances programmées par panier pour préserver la réputation de l'expéditeur.</span>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Opt-out instantané :</strong> Le mot-clé "STOP" désactive immédiatement tous les futurs envois.</span>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Plage horaire respectueuse :</strong> Envois autorisés uniquement entre 08h30 et 21h30 (Heure d'Alger).</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
