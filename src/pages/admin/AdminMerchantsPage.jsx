import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  ShieldCheck, 
  Ban, 
  CheckCircle2, 
  AlertTriangle, 
  Eye, 
  ArrowRight,
  Filter,
  Download,
  Sparkles,
  X
} from 'lucide-react';

export default function AdminMerchantsPage() {
  const [merchants, setMerchants] = useState([
    {
      id: "usr-8819",
      businessName: "DzAir Tech Store",
      ownerName: "Mohamed Amine",
      email: "amine@dzairtech.dz",
      phone: "0550123489",
      wilaya: "16 - Alger",
      plan: "Pro (Mensuel)",
      stage: "Usage Actif",
      status: "Actif",
      ordersProcessed: 742,
      registeredAt: "2026-10-10",
      lifecycle: {
        registration: true,
        onboardingComplete: true,
        firstProduct: true,
        firstStorefront: true,
        firstOrder: true,
        firstPayment: true,
        activeUsage: true,
      }
    },
    {
      id: "usr-7412",
      businessName: "El Mordjane Couture",
      ownerName: "Karim Hadjadj",
      email: "karim@elmordjane.dz",
      phone: "0770984512",
      wilaya: "31 - Oran",
      plan: "Business (Annuel)",
      stage: "Usage Actif",
      status: "Actif",
      ordersProcessed: 1420,
      registeredAt: "2026-09-14",
      lifecycle: {
        registration: true,
        onboardingComplete: true,
        firstProduct: true,
        firstStorefront: true,
        firstOrder: true,
        firstPayment: true,
        activeUsage: true,
      }
    },
    {
      id: "usr-6091",
      businessName: "BioDz Blida Parfums",
      ownerName: "Dr. Meriem Chaib",
      email: "meriem@biodz.dz",
      phone: "0661448210",
      wilaya: "09 - Blida",
      plan: "Starter (Essai)",
      stage: "Boutique Publiée",
      status: "Actif",
      ordersProcessed: 12,
      registeredAt: "2026-11-02",
      lifecycle: {
        registration: true,
        onboardingComplete: true,
        firstProduct: true,
        firstStorefront: true,
        firstOrder: false,
        firstPayment: false,
        activeUsage: false,
      }
    },
    {
      id: "usr-5110",
      businessName: "Sétif Electro Express",
      ownerName: "Walid Saidi",
      email: "walid@setifelectro.dz",
      phone: "0549231876",
      wilaya: "19 - Sétif",
      plan: "Pro (Mensuel)",
      stage: "Suspendu",
      status: "Suspendu",
      ordersProcessed: 48,
      registeredAt: "2026-10-28",
      lifecycle: {
        registration: true,
        onboardingComplete: true,
        firstProduct: true,
        firstStorefront: true,
        firstOrder: true,
        firstPayment: true,
        activeUsage: false,
      }
    }
  ]);

  const [search, setSearch] = useState('');
  const [selectedMerchant, setSelectedMerchant] = useState(null);

  const toggleStatus = (id) => {
    setMerchants(prev => prev.map(m => {
      if (m.id === id) {
        const nextStatus = m.status === 'Actif' ? 'Suspendu' : 'Actif';
        return { ...m, status: nextStatus };
      }
      return m;
    }));
    alert(`Le statut du compte marchand a été modifié avec inscription au registre d'audit.`);
  };

  const filtered = merchants.filter(m => 
    m.businessName.toLowerCase().includes(search.toLowerCase()) || 
    m.ownerName.toLowerCase().includes(search.toLowerCase()) ||
    m.phone.includes(search) ||
    m.wilaya.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              Répertoire National des Marchands
            </span>
            <span className="text-xs text-white/40">248 Comptes Actifs</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Gestion du Cycle de Vie des Marchands
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            Suivi des 7 étapes du parcours d'activation, suspensions administratives et conformité légale.
          </p>
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-3.5 h-3.5 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher boutique, gérant..."
            className="w-full pl-9 pr-4 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-white text-xs placeholder-white/30 outline-none focus:border-[#c47c3e] transition"
          />
        </div>
      </div>

      {/* Merchants Table */}
      <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] text-white/50 text-xs font-semibold uppercase tracking-wider bg-white/[0.01]">
                <th className="py-3.5 px-5">ID Marchand</th>
                <th className="py-3.5 px-5">Boutique / Responsable</th>
                <th className="py-3.5 px-5">Wilaya</th>
                <th className="py-3.5 px-5">Forfait Actif</th>
                <th className="py-3.5 px-5">Étape Cycle de Vie</th>
                <th className="py-3.5 px-5">Volume</th>
                <th className="py-3.5 px-5">Statut</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {filtered.map((m) => (
                <tr key={m.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-5 font-mono text-[#e8a46e] font-bold">{m.id}</td>
                  <td className="py-3.5 px-5">
                    <div className="font-semibold text-white">{m.businessName}</div>
                    <div className="text-white/40 text-[11px]">{m.ownerName} • {m.phone}</div>
                  </td>
                  <td className="py-3.5 px-5 text-white/70">{m.wilaya}</td>
                  <td className="py-3.5 px-5 text-white font-medium">{m.plan}</td>
                  <td className="py-3.5 px-5">
                    <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/[0.04] border border-white/10 text-white/80">
                      {m.stage}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 font-mono font-bold text-white tabular-nums">{m.ordersProcessed} cdes</td>
                  <td className="py-3.5 px-5">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 ${
                      m.status === 'Actif' 
                        ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400' 
                        : 'bg-rose-500/15 border border-rose-500/30 text-rose-400'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${m.status === 'Actif' ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                      {m.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right space-x-2">
                    <button
                      onClick={() => setSelectedMerchant(m)}
                      className="p-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-white/60 hover:text-white transition inline-flex items-center justify-center"
                      title="Voir le cycle de vie complet"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleStatus(m.id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                        m.status === 'Actif' 
                          ? 'bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30' 
                          : 'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {m.status === 'Actif' ? 'Suspendre' : 'Restaurer'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lifecycle Modal */}
      {selectedMerchant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0b0e14] border border-white/[0.1] rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl text-xs">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
              <h3 
                className="text-base font-bold text-white tracking-tight"
                style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
              >
                Cycle de Vie : {selectedMerchant.businessName}
              </h3>
              <button onClick={() => setSelectedMerchant(null)} className="text-white/40 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {[
                { label: "1. Inscription du Compte", done: selectedMerchant.lifecycle.registration },
                { label: "2. Complétion de l'Onboarding", done: selectedMerchant.lifecycle.onboardingComplete },
                { label: "3. Premier Produit Créé", done: selectedMerchant.lifecycle.firstProduct },
                { label: "4. Storefront Publié", done: selectedMerchant.lifecycle.firstStorefront },
                { label: "5. Première Commande Reçue", done: selectedMerchant.lifecycle.firstOrder },
                { label: "6. Premier Paiement d'Abonnement", done: selectedMerchant.lifecycle.firstPayment },
                { label: "7. Usage Actif Régulier", done: selectedMerchant.lifecycle.activeUsage },
              ].map((step, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <span className={step.done ? "text-white font-medium" : "text-white/40"}>{step.label}</span>
                  {step.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedMerchant(null)}
              className="w-full py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white font-semibold transition"
            >
              Fermer
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
