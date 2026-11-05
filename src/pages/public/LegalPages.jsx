import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ShieldAlert, AlertTriangle, FileText, CheckCircle2 } from 'lucide-react';

export function LegalLayout({ title, subtitle, lastUpdated = "4 Novembre 2026", children }) {
  return (
    <div className="bg-[#07080b] min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
      
      {/* Mandatory Legal Warning Banner (Section 25.8) */}
      <div className="p-5 rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 text-amber-200 text-xs sm:text-sm font-mono space-y-2 shadow-xl">
        <div className="flex items-center gap-2 font-bold text-amber-300 uppercase tracking-wider">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>AVERTISSEMENT JURIDIQUE PRÉALABLE AU DÉPLOIEMENT COMMERCIAL</span>
        </div>
        <p className="leading-relaxed">
          Le document ci-dessous constitue une architecture juridique et contractuelle type rédigée selon les normes du commerce électronique et du Cash On Delivery en Algérie. <strong>Conformément aux exigences impératives de la spécification AKIRA V4.0, ce texte doit obligatoirement faire l'objet d'une révision et d'une validation par un cabinet d'avocats agréé près la Cour d'Alger avant tout lancement commercial à grande échelle.</strong>
        </p>
      </div>

      {/* Header */}
      <header className="space-y-3 border-b border-white/10 pb-6">
        <div className="text-xs font-mono uppercase tracking-widest text-akira-cyan">
          Cadre Contractuel AKIRA V4.0 • République Algérienne Démocratique et Populaire
        </div>
        <h1 className="text-3xl sm:text-5xl font-black font-display text-white">
          {title}
        </h1>
        <p className="text-sm text-akira-text-secondary">
          {subtitle} • Dernière révision : {lastUpdated}
        </p>
      </header>

      {/* Content */}
      <div className="text-akira-text-primary text-sm leading-relaxed space-y-8 font-sans">
        {children}
      </div>

      {/* Legal navigation links */}
      <footer className="border-t border-white/10 pt-8 flex flex-wrap gap-4 text-xs font-mono text-akira-text-muted">
        <Link to="/terms" className="hover:text-akira-cyan">Conditions Générales</Link>
        <span>•</span>
        <Link to="/privacy" className="hover:text-akira-cyan">Politique de Confidentialité</Link>
        <span>•</span>
        <Link to="/cookies" className="hover:text-akira-cyan">Cookies</Link>
        <span>•</span>
        <Link to="/acceptable-use" className="hover:text-akira-cyan">Usage Acceptable</Link>
        <span>•</span>
        <Link to="/refund-policy" className="hover:text-akira-cyan">Abonnements & Remboursements</Link>
      </footer>

    </div>
  );
}

export function TermsPage() {
  return (
    <LegalLayout 
      title="Conditions Générales d'Utilisation et de Vente (CGU/CGV)"
      subtitle="Modalités régissant l'accès à la plateforme SaaS AKIRA par les commerçants"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">1. Objet et Identification de l'Éditeur</h2>
        <p>
          Les présentes Conditions Générales régissent l'ensemble des relations contractuelles entre la société AKIRA TECHNOLOGIES ALGERIA (ci-après « AKIRA ») et toute personne physique ou morale enregistrée en qualité de Marchand (ci-après « l'Utilisateur » ou « le Marchand ») sur la plateforme d'intelligence commerciale AKIRA accessible à l'adresse akira-dz.com.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">2. Nature du Service SaaS et Modèle Multi-Tenant</h2>
        <p>
          AKIRA fournit une suite logicielle en mode Software as a Service (SaaS) comprenant des outils de gestion des commandes COD (Cash On Delivery), d'évaluation prédictive du risque de non-livraison (Moteur Anti-Retour), de connexion aux transporteurs (Yalidine, ZR Express) et d'automatisation des communications WhatsApp avec les acheteurs finaux.
        </p>
        <p>
          AKIRA n'est en aucun cas le vendeur des marchandises commercialisées par le Marchand et n'agit pas en qualité de transporteur physique. Le contrat de vente lie exclusivement le Marchand et son client final.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">3. Responsabilité du Marchand et Conformité Algérienne</h2>
        <p>
          Le Marchand déclare être titulaire d'un Registre de Commerce (RC) ou d'une carte d'auto-entrepreneur valide en Algérie, et se conformer strictement à la loi n° 18-05 relative au commerce électronique. Il s'interdit d'utiliser la plateforme pour commercialiser des produits illicites, contrefaits ou non autorisés à la circulation sur le territoire national.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">4. Exactitude des Données et Moteur Anti-Retour</h2>
        <p>
          Les scores anti-retour et recommandations de wilayas générés par AKIRA sont des aides algorithmiques à la décision basées sur des données statistiques. AKIRA ne garantit pas à 100% l'acceptation physique de chaque colis par l'acheteur final et ne peut être tenue responsable des frais de retour facturés par les transporteurs tiers.
        </p>
      </section>
    </LegalLayout>
  );
}

export function PrivacyPage() {
  return (
    <LegalLayout
      title="Politique de Confidentialité et Protection des Données"
      subtitle="Conformité avec la loi algérienne 18-07 relative à la protection des données personnelles"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">1. Principes Généraux de Traitement</h2>
        <p>
          AKIRA accorde une priorité absolue à la confidentialité des données commerciales de ses marchands. En vertu de la loi algérienne n° 18-07 relative à la protection des personnes physiques dans le traitement des données à caractère personnel, les informations collectées lors de l'inscription et de l'exploitation de la boutique sont strictement confidentielles.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">2. Données des Clients Finaux au Checkout</h2>
        <p>
          Lorsqu'un acheteur passe commande ou entame un formulaire de checkout sur une boutique propulsée par AKIRA, les données suivantes peuvent être collectées : Nom, Prénom, Numéro de Téléphone mobile (Ooredoo, Mobilis, Djezzy), Wilaya, Commune, Adresse physique de livraison.
        </p>
        <p>
          Ces données sont collectées exclusivement pour l'exécution du contrat de livraison et, sous réserve d'un consentement explicite (case à cocher), pour la relance des paniers abandonnés via WhatsApp.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">3. Cloisonnement Multi-Tenant et Modèles IA</h2>
        <p>
          L'Assistant IA d'AKIRA fonctionne sur un modèle cloisonné. Les données d'une boutique (chiffre d'affaires, panier moyen, marges produits, coordonnées clients) ne sont jamais utilisées pour entraîner des modèles publics ni partagées avec des boutiques concurrentes.
        </p>
      </section>
    </LegalLayout>
  );
}

export function CookiesPage() {
  return (
    <LegalLayout
      title="Politique de Gestion des Cookies & Traceurs"
      subtitle="Utilisation des témoins de connexion et sessions applicatives"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">1. Cookies Techniques Essentiels</h2>
        <p>
          AKIRA utilise des cookies strictement nécessaires au fonctionnement sécurisé de la session marchande (jetons d'authentification, statut du panier, maintien de la connexion au dashboard).
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">2. Mesure d'Audience et Événements Storefront</h2>
        <p>
          Des traceurs anonymisés mesurent les étapes de conversion (visite produit, ajout au panier, checkout commencé) afin d'alimenter les statistiques du marchand. Aucun profilage publicitaire tiers n'est revendu.
        </p>
      </section>
    </LegalLayout>
  );
}

export function AcceptableUsePage() {
  return (
    <LegalLayout
      title="Politique d'Usage Acceptable de la Plateforme"
      subtitle="Règles déontologiques et restrictions d'utilisation des services de messagerie et d'IA"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">1. Usages Interdits</h2>
        <p>Il est strictement prohibé d'utiliser AKIRA pour :</p>
        <ul className="list-disc pl-5 space-y-1 text-akira-text-secondary">
          <li>Diffuser des spams ou sollicitations non sollicitées via le module WhatsApp.</li>
          <li>Commercialiser des médicaments sous prescription sans agrément pharmaceutique officiel.</li>
          <li>Tenter de contourner les quotas de requêtes IA ou de surcharger les serveurs par scraping automatisé.</li>
          <li>Usurper l'identité d'un transporteur officiel ou d'un organisme bancaire (BaridiMob, SATIM).</li>
        </ul>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">2. Suspension de Compte</h2>
        <p>
          Tout manquement grave donne lieu à la suspension immédiate du compte marchand après enregistrement dans les journaux d'audit administratif de la plateforme.
        </p>
      </section>
    </LegalLayout>
  );
}

export function RefundPolicyPage() {
  return (
    <LegalLayout
      title="Politique d'Abonnement, Résiliation et Remboursement"
      subtitle="Conditions applicables aux souscriptions Starter, Pro, Business et Enterprise"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">1. Période d'Essai Gratuit de 14 Jours</h2>
        <p>
          Chaque nouvel utilisateur bénéficie d'une période d'évaluation gratuite de 14 jours lui permettant de tester sans frais les capacités d'AKIRA. Aucun débit n'est effectué durant cette période.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">2. Modalités de Résiliation</h2>
        <p>
          Les abonnements mensuels ou annuels peuvent être résiliés à tout moment directement depuis la rubrique Facturation du Dashboard marchand. La résiliation prend effet au terme de la période mensuelle ou annuelle en cours d'exécution.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold font-display text-white">3. Remboursements</h2>
        <p>
          En raison de la mise à disposition immédiate des quotas de serveurs et des passerelles d'API (WhatsApp, Chargily, IA), les forfaits consommés ne font pas l'objet de remboursement rétroactif, sauf en cas d'interruption prolongée du service imputable exclusivement à AKIRA.
        </p>
      </section>
    </LegalLayout>
  );
}

