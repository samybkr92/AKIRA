import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  MapPin, 
  Boxes, 
  MessageSquare, 
  Bot, 
  Truck, 
  BarChart3, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Zap,
  RotateCcw
} from 'lucide-react';

export default function FeaturesPage() {
  const [activeTab, setActiveTab] = useState('antiretour');

  const features = [
    {
      id: 'antiretour',
      icon: ShieldCheck,
      title: 'Anti-Retour Intelligence',
      badge: 'Cœur de la Plateforme',
      tagline: 'Éliminez les commandes fantômes avant de payer les frais de transport',
      description: 'En Algérie, chaque colis refusé coûte entre 800 et 1 400 DZD au commerçant. AKIRA analyse instantanément l’indicatif, le préfixe opérateur (Mobilis, Djezzy, Ooredoo), la cohérence wilaya/commune et l’historique pour assigner un score de confiance de 0 à 100.',
      points: [
        'Détection algorithmique des faux numéros et numéros incomplets',
        'Vérification croisée avec la base mutualisée des adresses à risque',
        'Confirmation WhatsApp bilingue obligatoire sur les scores < 70',
        'Recommandation automatique du Stop-Desk pour les wilayas sensibles',
        'Tableau de bord préventif des économies réalisées en DZD'
      ],
      ctaLink: '/dashboard/antiretour',
      ctaText: 'Explorer le Moteur Anti-Retour'
    },
    {
      id: 'checkout',
      icon: Zap,
      title: 'Smart COD Checkout',
      badge: 'Conversion & Ergonomie',
      tagline: 'Le formulaire de commande le plus rapide et fluide d’Algérie',
      description: 'Conçu sur-mesure pour les acheteurs algériens sur mobile : saisie ultra-rapide en 3 champs, liste déroulante des 58 wilayas officielles avec calcul instantané des tarifs Stop-Desk vs Domicile, et option prépaiement Chargily Pay (Edahabia/CIB).',
      points: [
        'Formulaire 1-page optimisé pour les connexions 3G/4G lentes',
        'Sélecteur automatique des 58 Wilayas et communes associées',
        'Affichage clair des frais de port selon le mode Stop-Desk / Domicile',
        'Option de prépaiement BaridiMob & CIB avec incitation financière',
        'Capture discrète et légale du contact pour la relance des paniers'
      ],
      ctaLink: '/store/dzair-tech',
      ctaText: 'Tester le Formulaire Checkout'
    },
    {
      id: 'whatsapp',
      icon: MessageSquare,
      title: 'WhatsApp Automation',
      badge: 'Fidélisation & Confirmation',
      tagline: 'Automatisez la confirmation et le suivi en Darija et Français',
      description: 'Envoyez des messages interactifs avec boutons de confirmation en 1 clic. Réduisez le temps passé par vos télé-opérateurs de 80% tout en garantissant un contact traçable avant chaque expédition.',
      points: [
        'Templates interactifs approuvés avec boutons [Confirmer] / [Annuler]',
        'Support natif des variables dynamiques en Darija algérienne',
        'Notification automatique du numéro de suivi Yalidine / ZR Express',
        'Détection des réponses client et synchronisation avec le statut de commande',
        'Respect strict des quotas d’envoi et des consentements légaux'
      ],
      ctaLink: '/dashboard/whatsapp',
      ctaText: 'Configurer les Automatisations WhatsApp'
    },
    {
      id: 'logistics',
      icon: Truck,
      title: 'Logistics Automation',
      badge: 'Yalidine & ZR Express',
      tagline: 'Génération de bordereaux en masse et suivi multi-transporteurs',
      description: 'Connectez directement vos comptes professionnels Yalidine, ZR Express, Maystro ou Procolis. Émettez vos bordereaux au format PDF A4 ou thermique 100x150mm en 1 clic et suivez les étapes de transit.',
      points: [
        'Impression groupée d’étiquettes d’expédition avec code-barres officiel',
        'Attribution intelligente du transporteur selon la wilaya la plus rentable',
        'Remontée automatique des statuts : Expédié, En agence, Livré, Retourné',
        'Gestion des ramassages quotidiens (Pick-up requests)',
        'Rapprochement automatique des encaissements COD perçus par le transporteur'
      ],
      ctaLink: '/dashboard/couriers',
      ctaText: 'Voir les Intégrations Transporteurs'
    },
    {
      id: 'analytics',
      icon: BarChart3,
      title: 'Wilaya & Regional Analytics',
      badge: '58 Wilayas Intégrées',
      tagline: 'Sachez exactement où votre boutique gagne et perd de l’argent',
      description: 'Visualisez vos ventes sur la carte interactive de l’Algérie. Identifiez les wilayas à fort volume et comparez les taux d’échec et les coûts de livraison réels pour ajuster vos budgets publicitaires Meta et TikTok.',
      points: [
        'Carte thermique dynamique des 58 Wilayas avec métriques commutables',
        'Zoom approfondi sur les communes principales (Alger, Oran, Constantine, etc.)',
        'Comparateur direct des performances réelles Yalidine vs ZR Express',
        'Calcul du chiffre d’affaires net après déduction des frais de retour',
        'Export CSV exhaustif pour vos bilans comptables'
      ],
      ctaLink: '/dashboard/analytics/locations',
      ctaText: 'Explorer la Carte Wilaya Intelligence'
    },
    {
      id: 'ai',
      icon: Bot,
      title: 'AI Merchant Assistant',
      badge: 'Intelligence Opérationnelle',
      tagline: 'Votre directeur e-commerce virtuel disponible 24h/24',
      description: 'Posez n’importe quelle question en langage naturel sur vos ventes, vos transporteurs ou vos stocks. L’IA consulte vos données privées en toute sécurité et formule des réponses claires distinguant faits vérifiés et recommandations.',
      points: [
        'Analyse instantanée : "Combien de commandes livrées à Oran ce mois-ci ?"',
        'Diagnostic transporteur : "Quel livreur est le plus fiable sur Sétif ?"',
        'Conseil de réapprovisionnement basé sur la vélocité des ventes',
        'Calcul précis du coût total des colis retournés',
        'Cloisonnement strict : aucune fuite de données vers d’autres boutiques'
      ],
      ctaLink: '/dashboard/ai',
      ctaText: 'Discuter avec l’Assistant IA'
    },
    {
      id: 'inventory',
      icon: Boxes,
      title: 'Smart Inventory & Quarantaine',
      badge: 'Contrôle des Stocks',
      tagline: 'Ne remettez plus jamais un retour en vente sans vérification',
      description: 'Système complet de gestion de stock avec réservation automatique à la commande et protocole d’inspection des retours. Prévenez les ruptures et suivez la marge brute réelle de chaque référence.',
      points: [
        'Réservation immédiate du stock dès la validation de commande',
        'Flux de quarantaine : inspection obligatoire des colis retournés',
        'Prévisions intelligentes de rupture avec alertes paramétrables',
        'Gestion des bons de commande fournisseurs et des réceptions',
        'Calcul automatique de la valorisation de stock et de la marge unitaire'
      ],
      ctaLink: '/dashboard/inventory',
      ctaText: 'Gérer l’Inventaire Intelligent'
    }
  ];

  const currentFeature = features.find(f => f.id === activeTab) || features[0];

  return (
    <div className="bg-[#07080b] min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-akira-blue font-bold">
          Plateforme Complète V4.0
        </span>
        <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight">
          Une Suite Complète pour le E-Commerce Algérien
        </h1>
        <p className="text-akira-text-secondary text-base sm:text-lg">
          Tous les modules sont synchronisés en temps réel. Découvrez les 7 piliers de la solution AKIRA.
        </p>
      </div>

      {/* Feature Selector Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-akira-card border border-white/10 max-w-5xl mx-auto">
        {features.map((f) => {
          const Icon = f.icon;
          const isSelected = activeTab === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setActiveTab(f.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold font-display tracking-wide transition-all ${
                isSelected
                  ? 'bg-akira-blue text-white shadow-lg shadow-akira-blue/30 scale-105'
                  : 'text-akira-text-secondary hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{f.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Feature Deep Dive Card */}
      <div className="bg-akira-card border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-akira-blue/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-akira-blue/20 border border-akira-blue/40 text-akira-cyan text-xs font-mono font-semibold">
                {currentFeature.badge}
              </span>
              <span className="text-xs font-mono text-akira-text-muted uppercase">
                Module V4 Certifié
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black font-display text-white">
              {currentFeature.title}
            </h2>

            <p className="text-lg font-medium text-white/90">
              {currentFeature.tagline}
            </p>

            <p className="text-sm text-akira-text-secondary leading-relaxed">
              {currentFeature.description}
            </p>

            <div className="space-y-3 pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-akira-text-muted block">
                Fonctionnalités Clés Incluses :
              </span>
              <ul className="space-y-2.5">
                {currentFeature.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-akira-text-primary">
                    <CheckCircle2 className="w-4 h-4 text-akira-blue shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Link
                to={currentFeature.ctaLink}
                className="px-6 py-3.5 rounded-xl bg-akira-blue hover:bg-akira-blue-light text-white font-display font-bold text-sm tracking-wide shadow-lg shadow-akira-blue/30 transition flex items-center gap-2"
              >
                <span>{currentFeature.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/register"
                className="px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium text-sm transition"
              >
                Tester en Démo
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 rounded-2xl bg-[#090b11] border border-white/10 shadow-inner">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-akira-blue to-akira-cyan flex items-center justify-center text-white mb-6 shadow-xl shadow-akira-blue/30">
              <currentFeature.icon className="w-10 h-10" />
            </div>

            <div className="text-center space-y-2">
              <span className="text-xs font-mono uppercase text-akira-text-muted">Impact Mesurable</span>
              <div className="text-4xl font-black font-display text-white">100% Intégré</div>
              <p className="text-xs text-akira-text-secondary max-w-xs mx-auto">
                Données partagées en temps réel avec vos modules de facturation, de stock et d'expéditions.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

