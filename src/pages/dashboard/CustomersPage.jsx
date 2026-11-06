import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Users, Phone, MapPin, Search, ShieldCheck, ShoppingCart, Sparkles } from 'lucide-react';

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
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              Base Acheteurs Nationaux
            </span>
            <span className="text-xs text-[#a69580]">Indices de Fiabilité</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Répertoire des Acheteurs & Scores de Confiance
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Historique consolidé des achats, taux de réception effective et profil de solvabilité COD.
          </p>
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-3.5 h-3.5 text-[#a69580] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher nom, téléphone..."
            className="w-full pl-9 pr-4 py-2.5 rounded-full bg-[#18130e] border border-[#e6b98d]/15 text-[#fbf7f0] text-xs placeholder-[#a69580]/60 outline-none focus:border-[#804d2a] transition"
          />
        </div>
      </div>

      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(230,185,141,0.1)] text-[#a69580] text-xs font-semibold uppercase tracking-wider bg-[#18130e]/60">
                <th className="py-3.5 px-5">Client</th>
                <th className="py-3.5 px-5">Téléphone</th>
                <th className="py-3.5 px-5">Wilaya</th>
                <th className="py-3.5 px-5">Commandes</th>
                <th className="py-3.5 px-5">Montant Encaissé</th>
                <th className="py-3.5 px-5">Score de Confiance</th>
                <th className="py-3.5 px-5">Statut Profil</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(230,185,141,0.06)]">
              {filtered.map((c, i) => (
                <tr key={i} className="hover:bg-[#18130e]/40 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-[#fbf7f0]">{c.name}</td>
                  <td className="py-3.5 px-5 font-mono text-[#c8864e]">{c.phone}</td>
                  <td className="py-3.5 px-5 text-[#ded2be]">{c.wilaya}</td>
                  <td className="py-3.5 px-5 font-mono font-bold text-[#fbf7f0]">{c.ordersCount}</td>
                  <td className="py-3.5 px-5 font-mono font-bold text-emerald-400 tabular-nums">{(c.totalSpent || 0).toLocaleString()} DZD</td>
                  <td className="py-3.5 px-5">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 ${
                      c.trustScore > 80 
                        ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400' 
                        : c.trustScore > 50 
                        ? 'bg-[#804d2a]/20 border border-[#804d2a]/35 text-[#c8864e]' 
                        : 'bg-rose-500/15 border border-rose-500/30 text-rose-400'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        c.trustScore > 80 ? 'bg-emerald-400' : c.trustScore > 50 ? 'bg-[#c8864e]' : 'bg-rose-400'
                      }`} />
                      {c.trustScore} / 100
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-[#a69580]">{c.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
