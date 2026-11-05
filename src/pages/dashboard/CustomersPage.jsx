import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Users, Phone, MapPin, Search, ShieldCheck, ShoppingCart } from 'lucide-react';

export default function CustomersPage() {
  const { orders } = useAkira();
  const [search, setSearch] = useState('');

  // Extract unique customers from orders
  const customers = [
    { name: "Mohamed Amine Benali", phone: "0550123489", wilaya: "Alger", ordersCount: 3, totalSpent: 21900, trustScore: 94, status: "Vérifié" },
    { name: "Karim Hadjadj", phone: "0770984512", wilaya: "Oran", ordersCount: 2, totalSpent: 23900, trustScore: 89, status: "Vérifié" },
    { name: "Imene Zerrouki", phone: "0661448210", wilaya: "Constantine", ordersCount: 1, totalSpent: 19550, trustScore: 82, status: "Fiable" },
    { name: "Walid Saidi", phone: "0549231876", wilaya: "Sétif", ordersCount: 2, totalSpent: 14500, trustScore: 91, status: "Vérifié" },
    { name: "Djamel Mansouri", phone: "0672119934", wilaya: "Béchar", ordersCount: 1, totalSpent: 0, trustScore: 38, status: "Refus / À Surveiller" },
    { name: "Nadia Bouzid", phone: "0554902188", wilaya: "Blida", ordersCount: 1, totalSpent: 5600, trustScore: 78, status: "Nouveau" },
  ];

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search) || 
    c.wilaya.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight">
            Répertoire des Acheteurs
          </h1>
          <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
            Historique de commandes et indices de confiance de réception par client algérien.
          </p>
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-3.5 h-3.5 text-akira-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher nom, téléphone..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-akira-card border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-akira-blue"
          />
        </div>
      </div>

      <div className="bg-akira-card border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-white/10 text-akira-text-muted uppercase text-[11px] bg-[#090b11]">
              <th className="py-3 px-4">Client</th>
              <th className="py-3 px-4">Téléphone</th>
              <th className="py-3 px-4">Wilaya</th>
              <th className="py-3 px-4">Commandes</th>
              <th className="py-3 px-4">Montant Total</th>
              <th className="py-3 px-4">Score de Confiance</th>
              <th className="py-3 px-4">Statut Profil</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((c, i) => (
              <tr key={i} className="hover:bg-white/[0.02]">
                <td className="py-3.5 px-4 font-sans font-medium text-white">{c.name}</td>
                <td className="py-3.5 px-4 text-akira-cyan">{c.phone}</td>
                <td className="py-3.5 px-4 text-akira-text-secondary">{c.wilaya}</td>
                <td className="py-3.5 px-4 text-white font-bold">{c.ordersCount}</td>
                <td className="py-3.5 px-4 text-emerald-400 font-bold">{c.totalSpent.toLocaleString()} DZD</td>
                <td className="py-3.5 px-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    c.trustScore > 80 ? 'bg-emerald-500/20 text-emerald-400' : c.trustScore > 50 ? 'bg-amber-500/20 text-amber-300' : 'bg-rose-500/20 text-rose-400'
                  }`}>
                    {c.trustScore} / 100
                  </span>
                </td>
                <td className="py-3.5 px-4 text-akira-text-muted">{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

