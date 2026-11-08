import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  Users, 
  Phone, 
  MapPin, 
  Search, 
  ShieldCheck, 
  ShoppingCart, 
  Sparkles, 
  Download, 
  X, 
  ExternalLink,
  MessageCircle,
  AlertTriangle,
  UserCheck
} from 'lucide-react';

export default function CustomersPage() {
  const { orders, addBlacklistPhone, addNotification } = useAkira();
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const customers = [
    { 
      id: "cust-01",
      name: "Mohamed Amine Benali", 
      phone: "0550123489", 
      wilaya: "Alger (16)", 
      commune: "Bab Ezzouar",
      ordersCount: 3, 
      totalSpent: 21900, 
      trustScore: 94, 
      status: "Vérifié VIP",
      history: [
        { id: "ORD-9912", date: "02 Nov 2026", amount: 7300, status: "Livré", courier: "Yalidine" },
        { id: "ORD-8840", date: "15 Oct 2026", amount: 9800, status: "Livré", courier: "Yalidine" },
        { id: "ORD-7612", date: "28 Sep 2026", amount: 4800, status: "Livré", courier: "ZR Express" }
      ]
    },
    { 
      id: "cust-02",
      name: "Karim Hadjadj", 
      phone: "0770984512", 
      wilaya: "Oran (31)", 
      commune: "Bir El Djir",
      ordersCount: 2, 
      totalSpent: 23900, 
      trustScore: 89, 
      status: "Vérifié",
      history: [
        { id: "ORD-9884", date: "03 Nov 2026", amount: 11950, status: "Livré", courier: "Yalidine" },
        { id: "ORD-8921", date: "22 Oct 2026", amount: 11950, status: "Livré", courier: "Yalidine" }
      ]
    },
    { 
      id: "cust-03",
      name: "Imene Zerrouki", 
      phone: "0661448210", 
      wilaya: "Constantine (25)", 
      commune: "El Khroub",
      ordersCount: 1, 
      totalSpent: 19550, 
      trustScore: 82, 
      status: "Fiable",
      history: [
        { id: "ORD-9751", date: "29 Oct 2026", amount: 19550, status: "Livré", courier: "ZR Express" }
      ]
    },
    { 
      id: "cust-04",
      name: "Walid Saidi", 
      phone: "0549231876", 
      wilaya: "Sétif (19)", 
      commune: "El Eulma",
      ordersCount: 2, 
      totalSpent: 14500, 
      trustScore: 91, 
      status: "Vérifié",
      history: [
        { id: "ORD-9610", date: "25 Oct 2026", amount: 8900, status: "Livré", courier: "Yalidine" },
        { id: "ORD-9120", date: "10 Oct 2026", amount: 5600, status: "Livré", courier: "Yalidine" }
      ]
    },
    { 
      id: "cust-05",
      name: "Djamel Mansouri", 
      phone: "0672119934", 
      wilaya: "Béchar (08)", 
      commune: "Béchar Centre",
      ordersCount: 1, 
      totalSpent: 0, 
      trustScore: 38, 
      status: "Refus / Risque",
      history: [
        { id: "ORD-9845", date: "01 Nov 2026", amount: 8200, status: "Retourné", courier: "ZR Express" }
      ]
    },
    { 
      id: "cust-06",
      name: "Nadia Bouzid", 
      phone: "0554902188", 
      wilaya: "Blida (09)", 
      commune: "Boufarik",
      ordersCount: 1, 
      totalSpent: 5600, 
      trustScore: 78, 
      status: "Nouveau",
      history: [
        { id: "ORD-9930", date: "04 Nov 2026", amount: 5600, status: "Livré", courier: "Yalidine" }
      ]
    },
  ];

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search) || 
    c.wilaya.toLowerCase().includes(search.toLowerCase())
  );

  const handleExportCSV = () => {
    const headers = "Nom,Telephone,Wilaya,Commune,Commandes,TotalDepenseDZD,ScoreConfiance,Statut\n";
    const rows = filtered.map(c => `"${c.name}",${c.phone},"${c.wilaya}","${c.commune}",${c.ordersCount},${c.totalSpent},${c.trustScore},"${c.status}"`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `akira-acheteurs-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  const handleBlockCustomer = (c) => {
    addBlacklistPhone(c.phone, `Blocage manuel fiche client: ${c.name}`);
    addNotification('Acheteur Bloqué', `${c.name} (${c.phone}) a été ajouté à la liste noire anti-retour.`, 'warning');
    setSelectedCustomer(null);
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              Base Acheteurs Nationaux
            </span>
            <span className="text-xs text-[#a69580]">{customers.length} Profils Actifs</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Répertoire des Acheteurs &amp; Profils COD
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Historique consolidé des achats, taux de réception effective et profil de solvabilité sur les 58 wilayas.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#a69580] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher nom, tél, wilaya..."
              className="pl-9 pr-4 py-2.5 rounded-full bg-[#18130e] border border-[#e6b98d]/15 text-[#fbf7f0] text-xs placeholder-[#a69580]/60 outline-none focus:border-[#804d2a] transition w-56 sm:w-64"
            />
          </div>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] text-xs font-semibold transition shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#c8864e]" />
            <span className="hidden sm:inline">Exporter CSV</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(230,185,141,0.1)] text-[#a69580] text-xs font-semibold uppercase tracking-wider bg-[#18130e]/60">
                <th className="py-3.5 px-5">Client</th>
                <th className="py-3.5 px-5">Téléphone</th>
                <th className="py-3.5 px-5">Wilaya</th>
                <th className="py-3.5 px-5">Commandes</th>
                <th className="py-3.5 px-5">Total Encaissé</th>
                <th className="py-3.5 px-5">Score de Confiance</th>
                <th className="py-3.5 px-5">Statut</th>
                <th className="py-3.5 px-5 text-right">Détails</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(230,185,141,0.06)]">
              {filtered.map((c) => (
                <tr 
                  key={c.id} 
                  onClick={() => setSelectedCustomer(c)}
                  className="hover:bg-[#18130e]/70 transition-colors cursor-pointer"
                >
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
                  <td className="py-3.5 px-5 text-right">
                    <span className="text-[#c8864e] font-bold text-xs hover:underline">Voir ↗</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail Drawer / Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#18120c] border border-[#c8864e]/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative text-[#fbf7f0]">
            <button
              onClick={() => setSelectedCustomer(null)}
              className="absolute top-5 right-5 text-[#a69580] hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="space-y-1">
              <span className="text-xs uppercase font-bold text-[#c8864e]">Profil Acheteur Vérifié</span>
              <h3 className="text-2xl font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>
                {selectedCustomer.name}
              </h3>
              <div className="flex items-center gap-3 text-xs text-[#ded2be] pt-1">
                <span className="font-mono text-[#c8864e]">{selectedCustomer.phone}</span>
                <span>•</span>
                <span>{selectedCustomer.wilaya} ({selectedCustomer.commune})</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#140f0b] border border-white/10">
                <span className="text-[#a69580] block text-[10px] uppercase">Total Dépensé</span>
                <strong className="text-lg font-mono text-emerald-400">
                  {selectedCustomer.totalSpent.toLocaleString()} DZD
                </strong>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#140f0b] border border-white/10">
                <span className="text-[#a69580] block text-[10px] uppercase">Score Anti-Retour</span>
                <strong className={`text-lg font-mono ${selectedCustomer.trustScore > 80 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {selectedCustomer.trustScore}/100
                </strong>
              </div>
            </div>

            {/* Order History */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#a69580]">
                Historique des Commandes ({selectedCustomer.history.length})
              </span>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedCustomer.history.map((h, i) => (
                  <div key={i} className="p-3 rounded-xl bg-[#140f0b] border border-white/5 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-mono font-bold text-[#fbf7f0]">{h.id}</div>
                      <div className="text-[10px] text-[#a69580]">{h.date} • {h.courier}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-bold text-emerald-400">{h.amount.toLocaleString()} DZD</div>
                      <span className={`text-[10px] font-semibold ${h.status === 'Livré' ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {h.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <a
                href={`https://wa.me/213${selectedCustomer.phone.replace(/^0/, '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <button
                onClick={() => handleBlockCustomer(selectedCustomer)}
                className="px-4 py-3 rounded-full bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-400 font-bold text-xs flex items-center gap-1.5 transition"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Bloquer</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
