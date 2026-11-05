import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, ShieldCheck, HelpCircle } from 'lucide-react';

export default function FaqPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(0);

  const categories = [
    { id: 'all', label: 'Toutes les Questions' },
    { id: 'setup', label: 'Démarrage & Configuration' },
    { id: 'logistics', label: 'Transport & 58 Wilayas' },
    { id: 'billing', label: 'Abonnements & Chargily Pay' },
    { id: 'antiretour', label: 'Anti-Retour & Algorithmes' },
    { id: 'privacy', label: 'Confidentialité & Données' },
  ];

  const faqItems = [
    {
      category: 'setup',
      q: "Combien de temps faut-il pour mettre en ligne sa première boutique AKIRA ?",
      a: "Moins de 10 minutes. Notre parcours d'onboarding en 7 étapes vous guide : saisie de votre profil marchand, création de vos fiches produits, connexion de vos identifiants Yalidine ou ZR Express, et publication instantanée de votre storefront avec lien personnalisé."
    },
    {
      category: 'setup',
      q: "Puis-je utiliser mon propre nom de domaine .dz ou .com ?",
      a: "Oui. Dès le forfait Pro, vous pouvez lier votre propre nom de domaine personnalisé avec certificat SSL gratuit généré automatiquement."
    },
    {
      category: 'logistics',
      q: "Comment fonctionne l'attribution automatique entre Yalidine et ZR Express ?",
      a: "AKIRA intègre une matrice de rentabilité par wilaya. Selon que votre client choisit la livraison à domicile ou le retrait en agence Stop-Desk, la plateforme suggère ou assigne automatiquement le transporteur offrant le meilleur taux d'achèvement historique et le coût le plus bas."
    },
    {
      category: 'logistics',
      q: "Prenez-vous en charge les 10 nouvelles wilayas du Sud créées récemment ?",
      a: "Absolument. AKIRA V4.0 intègre la nomenclature officielle complète des 58 Wilayas (d'Adrar 01 jusqu'à El Meniaa 58, incluant Timimoun, In Salah, Djanet, Bordj Badji Mokhtar, etc.) avec leurs barèmes tarifaires spécifiques."
    },
    {
      category: 'billing',
      q: "Comment s'effectue le paiement de mon abonnement mensuel ou annuel ?",
      a: "Les règlements sont opérés en Dinars Algériens (DZD) via la passerelle officielle Chargily Pay V2, compatible avec les cartes Edahabia d'Algérie Poste (BaridiMob) et l'ensemble des cartes bancaires CIB interbancaires."
    },
    {
      category: 'billing',
      q: "Que se passe-t-il si je dépasse mon quota mensuel de commandes ?",
      a: "Votre boutique ne s'arrête jamais. Un système de tarification au dépassement transparent (+10 DZD/commande sur le forfait Pro) prend le relais, avec une alerte préventive dès que vous atteignez 80% de votre quota."
    },
    {
      category: 'antiretour',
      q: "Le score anti-retour bloque-t-il automatiquement les commandes ?",
      a: "Non. AKIRA n'annule jamais une commande de manière arbitraire. Le score classe les commandes par niveau de risque (Faible, Modéré, Élevé) et déclenche des actions de protection proportionnées : confirmation WhatsApp obligatoire, invitation au Stop-Desk ou alerte pour le télé-opérateur."
    },
    {
      category: 'antiretour',
      q: "Quelle est la différence entre un retour vérifié et un colis endommagé ?",
      a: "AKIRA Feature 3 intègre une étape d'inspection obligatoire en quarantaine. Tout colis retourné au hub est vérifié par le marchand : soit il est réintégré en stock vendable, soit il est déclassé en dommage/perte, sans jamais fausser vos inventaires."
    },
    {
      category: 'privacy',
      q: "Mes fichiers clients sont-ils partagés avec d'autres marchands concurrents ?",
      a: "Non. Votre base clients est strictement isolée par le modèle multi-tenant d'AKIRA. Seuls les patterns anonymisés de fraude (ex: faux formats téléphoniques répétés) alimentent les règles de protection globale."
    }
  ];

  const filteredFaqs = faqItems.filter(item => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.a.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-[#07080b] min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-akira-blue font-bold">
          Centre de Connaissances
        </span>
        <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight">
          Foire Aux Questions
        </h1>
        <p className="text-akira-text-secondary text-base sm:text-lg">
          Toutes les réponses sur la configuration technique, la logistique 58 wilayas, la facturation Chargily Pay et la protection anti-retour.
        </p>

        {/* Search input */}
        <div className="relative max-w-xl mx-auto pt-4">
          <Search className="w-5 h-5 text-akira-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher une question (ex: Yalidine, Edahabia, Stop-Desk, retour...)"
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-akira-card border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue transition"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition ${
              selectedCategory === cat.id
                ? 'bg-akira-blue text-white shadow font-semibold'
                : 'bg-akira-card border border-white/10 text-akira-text-secondary hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* FAQs List */}
      <div className="space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="py-12 text-center text-akira-text-muted font-mono text-sm">
            Aucune question trouvée pour "{searchTerm}".
          </div>
        ) : (
          filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-akira-card border border-white/10 overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 text-white hover:text-akira-blue transition"
                >
                  <span className="font-display font-bold text-base sm:text-lg">
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-akira-cyan shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-akira-text-muted shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-akira-text-secondary leading-relaxed border-t border-white/5 font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}

