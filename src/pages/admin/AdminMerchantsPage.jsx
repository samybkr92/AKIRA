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
  Download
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
      stage: "Active Usage",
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
      stage: "Active Usage",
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
      stage: "First Storefront Published",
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
      stage: "Suspended",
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
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
            Gestion du Cycle de Vie des Marchands
          </h1>
          <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
            Suivi des 7 étapes du parcours marchand, suspension administrative et audits de sécurité.
          </p>
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-3.5 h-3.5 text-akira-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher boutique, gérant..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-akira-card border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      {/* Merchants Table */}
      <div className="bg-akira-card border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
              <th className="py-3.5 px-4">ID Marchand</th>
              <th className="py-3.5 px-4">Boutique / Responsable</th>
              <th className="py-3.5 px-4">Wilaya</th>
              <th className="py-3.5 px-4">Forfait Actif</th>
              <th className="py-3.5 px-4">Étape du Cycle de Vie</th>
              <th className="py-3.5 px-4">Volume Commandes</th>
              <th className="py-3.5 px-4">Statut</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((m) => (
              <tr key={m.id} className="hover:bg-white/[0.02] transition">
                <td className="py-3.5 px-4 font-bold text-white">{m.id}</td>
                <td className="py-3.5 px-4">
                  <div className="font-sans font-medium text-white">{m.businessName}</div>
                  <div className="text-akira-text-muted text-[10px]">{m.ownerName} • {m.phone}</div>
                </td>
                <td className="py-3.5 px-4 text-akira-text-secondary">{m.wilaya}</td>
                <td className="py-3.5 px-4 text-akira-cyan font-bold">{m.plan}</td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-white/5 border border-white/10 text-white">
                    {m.stage}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-bold text-white">{m.ordersProcessed} cdes</td>
                <td className="py-3.5 px-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    m.status === 'Actif' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                  }`}>
                    {m.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right space-x-2">
                  <button
                    onClick={() => setSelectedMerchant(m)}
                    className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-akira-text-secondary hover:text-white"
                    title="Voir le cycle de vie complet"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => toggleStatus(m.id)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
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

      {/* Lifecycle Modal */}
      {selectedMerchant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b0e17] border border-white/15 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl text-xs font-mono">
            <h3 className="text-base font-bold font-display text-white">
              Cycle de Vie : {selectedMerchant.businessName}
            </h3>

            <div className="space-y-2">
              {[
                { label: "1. Inscription du Compte", done: selectedMerchant.lifecycle.registration },
                { label: "2. Complétion de l'Onboarding", done: selectedMerchant.lifecycle.onboardingComplete },
                { label: "3. Premier Produit Créé", done: selectedMerchant.lifecycle.firstProduct },
                { label: "4. Storefront Publié", done: selectedMerchant.lifecycle.firstStorefront },
                { label: "5. Première Commande Reçue", done: selectedMerchant.lifecycle.firstOrder },
                { label: "6. Premier Paiement d'Abonnement", done: selectedMerchant.lifecycle.firstPayment },
                { label: "7. Usage Actif Régulier", done: selectedMerchant.lifecycle.activeUsage },
              ].map((step, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-[#08090d] border border-white/5">
                  <span className={step.done ? "text-white" : "text-akira-text-muted"}>{step.label}</span>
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
              className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold"
            >
              Fermer
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

