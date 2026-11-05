import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import KineticPosterVisual from '../../components/common/KineticPosterVisual';
import { 
  ArrowRight, 
  Play, 
  Zap, 
  MapPin, 
  RotateCcw, 
  Boxes, 
  Bot, 
  CreditCard, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp,
  Activity,
  Layers,
  Sparkles
} from 'lucide-react';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';

export default function HomePage() {
  const [testPhone, setTestPhone] = useState('0550123489');
  const [testWilaya, setTestWilaya] = useState('16');
  const [testDeliveryType, setTestDeliveryType] = useState('Home');
  const [simResult, setSimResult] = useState({
    score: 94,
    status: "FAIBLE RISQUE",
    desc: "Numéro mobile Ooredoo valide. Historique d'adresse sans incident sur Alger. Expédition recommandée en direct.",
    badgeClass: "bg-[#0044FF] text-white"
  });

  const handleSimulate = (e) => {
    e.preventDefault();
    const clean = testPhone.replace(/\s+/g, '');
    let sc = 85;
    if (clean.startsWith('05') || clean.startsWith('06') || clean.startsWith('07')) sc += 8;
    else sc -= 35;
    if (testDeliveryType === 'Stop-Desk') sc += 6;
    if (testWilaya === '08' || testWilaya === '11') sc -= 10;

    const final = Math.max(12, Math.min(99, sc));
    let st = "FAIBLE RISQUE";
    let desc = "Profil client conforme. Taux de complétion estimé à 94.2%. Expédition immédiate autorisée.";
    let badgeClass = "bg-[#0044FF] text-white";

    if (final < 60) {
      st = "RISQUE CRITIQUE";
      desc = "Suspicion de numéro jetable ou historique d'injoignabilité. Confirmation WhatsApp obligatoire.";
      badgeClass = "bg-rose-600 text-white";
    } else if (final < 80) {
      st = "RISQUE MODÉRÉ";
      desc = "Adresse valide. Recommandation : privilégier le retrait en agence Stop-Desk pour sécuriser la marge.";
      badgeClass = "bg-white text-black font-bold";
    }

    setSimResult({ score: final, status: st, desc, badgeClass });
  };

  const [isAnnual, setIsAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: "Comment AKIRA réduit-il concrètement les colis non livrés (anti-retour) ?",
      a: "AKIRA combine 3 mécanismes : l'analyse prédictive du numéro algérien (détection de faux numéros), l'envoi d'une confirmation interactive WhatsApp bilingue (Français/Darija) avant l'émission de la lettre de transport, et l'orientation intelligente vers le retrait Stop-Desk dans les wilayas à risque."
    },
    {
      q: "Quels transporteurs algériens sont directement connectés ?",
      a: "AKIRA V4.0 dispose de connecteurs certifiés pour Yalidine Express, ZR Express, Maystro Delivery et Procolis. Vous pouvez émettre vos bordereaux au format thermique ou A4 en un clic et synchroniser les statuts de transit."
    },
    {
      q: "Comment fonctionne le moteur de récupération des paniers abandonnés ?",
      a: "Dès qu'un visiteur renseigne son numéro de téléphone au checkout sans soumettre la commande, et avec son consentement explicite, une séquence paramétrable (30 min, 6 heures, 24 heures) déclenche une relance WhatsApp lui permettant de finaliser son achat en un clic."
    },
    {
      q: "Le paiement des abonnements s'effectue-t-il en Dinars Algériens (DZD) ?",
      a: "Oui. AKIRA intègre nativement la passerelle Chargily Pay, vous permettant de régler votre abonnement en DZD par carte Edahabia (BaridiMob) ou carte CIB bancaire avec facturation fiscale automatique."
    },
    {
      q: "L'assistant IA a-t-il accès aux données d'autres marchands ?",
      a: "Absolument pas. L'assistant IA d'AKIRA repose sur une architecture multi-tenant strictement cloisonnée. Chaque requête analytique est confinée à votre propre base de données marchand."
    }
  ];

  return (
    <div className="bg-[#050507] text-[#F5F5F7] overflow-hidden">
      
      {/* =======================================================
          HERO SECTION (Massive Brutalist Poster Aesthetic)
      ======================================================= */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bold Editorial Typography */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Tagline pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black border border-white/20 text-[11px] font-mono tracking-widest uppercase text-white">
              <span className="w-2 h-2 rounded-full bg-[#0044FF] animate-pulse" />
              <span>ALGERIA COMMERCE INTELLIGENCE • V4.0</span>
            </div>

            {/* Massive Poster Headline */}
            <h1 className="text-5xl sm:text-7xl md:text-8xl xl:text-9xl font-black font-display tracking-[-0.06em] text-white uppercase leading-[0.85] select-none">
              YOUR ORDERS<span className="text-[#0044FF]">.</span><br />
              OUR INTELLIGENCE<span className="text-[#0044FF]">.</span>
            </h1>

            {/* Subheadline (Section 25.1 Requirement) */}
            <p className="text-lg sm:text-xl text-[#A1A1A6] max-w-xl font-normal leading-relaxed">
              Reduce failed deliveries, automate your COD operations, and grow your Algerian commerce business with one intelligent platform.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                to="/register"
                className="px-8 py-4 rounded-full bg-[#0044FF] hover:bg-[#0038D1] text-white font-display font-black text-sm tracking-wider uppercase transition shadow-[0_0_30px_-5px_rgba(0,68,255,0.6)] text-center flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Démarrer l'Essai Gratuit 14 Jours</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/store/dzair-tech"
                className="px-8 py-4 rounded-full bg-black hover:bg-[#111116] border border-white/20 text-white font-mono text-xs tracking-wider uppercase transition text-center flex items-center justify-center gap-2"
              >
                <Play className="w-3.5 h-3.5 text-[#0044FF]" />
                <span>Tester la Boutique Démo</span>
              </Link>
            </div>

            {/* Technical Highlights Bar */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-3 gap-6 font-mono text-xs">
              <div>
                <span className="text-[#6E6E73] block uppercase text-[10px]">Taux de Retour</span>
                <strong className="text-2xl sm:text-3xl font-black font-display text-white">-18.4%</strong>
                <span className="text-[#A1A1A6] text-[10px] block mt-0.5">Économies nettes DZD</span>
              </div>

              <div>
                <span className="text-[#6E6E73] block uppercase text-[10px]">Couverture</span>
                <strong className="text-2xl sm:text-3xl font-black font-display text-[#0044FF]">58 Wilayas</strong>
                <span className="text-[#A1A1A6] text-[10px] block mt-0.5">Nomenclature officielle</span>
              </div>

              <div>
                <span className="text-[#6E6E73] block uppercase text-[10px]">Transporteurs</span>
                <strong className="text-2xl sm:text-3xl font-black font-display text-white">Yalidine + ZR</strong>
                <span className="text-[#A1A1A6] text-[10px] block mt-0.5">Bordereaux en 1 clic</span>
              </div>
            </div>

          </div>

          {/* Right Column: Exact Graphic Art Visual inspired by user's poster */}
          <div className="lg:col-span-5">
            <KineticPosterVisual />
          </div>

        </div>

      </section>

      {/* =======================================================
          INTERACTIVE TERMINAL: LIVE COD ANTI-RETOUR SIMULATOR
      ======================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10">
        
        <div className="max-w-2xl mb-12 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#0044FF] font-bold">
            01 / INTERFACE DE DÉMONSTRATION DIRECTE
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-display text-white uppercase tracking-tight">
            Évaluez une Commande en Temps Réel
          </h2>
          <p className="text-[#A1A1A6] text-sm font-sans">
            Observez comment l'algorithme AKIRA inspecte le préfixe téléphonique algérien et calcule le risque d'échec de livraison.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#0A0A0E] border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl">
          
          {/* Controls */}
          <form onSubmit={handleSimulate} className="lg:col-span-6 space-y-5 font-mono text-xs">
            <div>
              <label className="block text-[#A1A1A6] uppercase tracking-wider text-[11px] mb-2 font-bold">
                Numéro Mobile Algérien
              </label>
              <input
                type="text"
                value={testPhone}
                onChange={(e) => setTestPhone(e.target.value)}
                placeholder="0550123489 ou 0770..."
                className="w-full px-4 py-3.5 rounded-xl bg-black border border-white/20 text-white font-mono text-sm focus:outline-none focus:border-[#0044FF] transition"
              />
              <span className="text-[10px] text-[#6E6E73] mt-1 block">
                Algorithmes calibrés pour Mobilis (06), Djezzy (07), Ooredoo (05).
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#A1A1A6] uppercase tracking-wider text-[11px] mb-2 font-bold">
                  Wilaya Destinataire
                </label>
                <select
                  value={testWilaya}
                  onChange={(e) => setTestWilaya(e.target.value)}
                  className="w-full px-3 py-3.5 rounded-xl bg-black border border-white/20 text-white font-sans text-xs focus:outline-none focus:border-[#0044FF]"
                >
                  {ALGERIA_WILAYAS.slice(0, 25).map((w) => (
                    <option key={w.code} value={w.code} className="bg-black">
                      {w.code} - {w.name} ({w.ar})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#A1A1A6] uppercase tracking-wider text-[11px] mb-2 font-bold">
                  Mode de Livraison
                </label>
                <select
                  value={testDeliveryType}
                  onChange={(e) => setTestDeliveryType(e.target.value)}
                  className="w-full px-3 py-3.5 rounded-xl bg-black border border-white/20 text-white font-sans text-xs focus:outline-none focus:border-[#0044FF]"
                >
                  <option value="Home">À Domicile</option>
                  <option value="Stop-Desk">Stop-Desk (Agence)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-[#0044FF] hover:bg-[#0038D1] text-white font-display font-black text-xs uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              <span>Calculer le Score de Risque</span>
            </button>
          </form>

          {/* Telemetry Output */}
          <div className="lg:col-span-6 bg-black rounded-2xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between space-y-6 font-mono">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-[10px] uppercase text-[#6E6E73] font-bold">
                TÉLÉMÉTRIE ANTI-RETOUR V4
              </span>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${simResult.badgeClass}`}>
                {simResult.status}
              </span>
            </div>

            <div className="flex items-baseline gap-4">
              <div className="text-7xl font-black font-display text-white tracking-tighter">
                {simResult.score}
              </div>
              <div className="text-xs text-[#6E6E73]">
                / 100 POINTS DE FIABILITÉ<br />
                <span className="text-[#0044FF] font-bold">RÉSEAU VALIDÉ ALGERIE</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0E0E14] border border-white/5 text-xs text-[#A1A1A6] leading-relaxed font-sans">
              <strong className="text-white block font-mono text-[11px] mb-1 uppercase">
                Diagnostic Algorithmique :
              </strong>
              {simResult.desc}
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#6E6E73] border-t border-white/5 pt-3">
              <span>Transporteur Conseillé : Yalidine Express</span>
              <Link to="/dashboard/antiretour" className="text-[#0044FF] hover:underline flex items-center gap-1 font-bold">
                <span>Dashboard Anti-Retour</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

      </section>

      {/* =======================================================
          THE FIVE EXPANSION FEATURES (Swiss Grid Layout)
      ======================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10">
        
        <div className="max-w-2xl mb-16 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#0044FF] font-bold">
            02 / MOTEURS OPÉRATIONNELS OBLIGATOIRES
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-display text-white uppercase tracking-tight">
            Cinq Capacités Indissociables
          </h2>
          <p className="text-[#A1A1A6] text-sm">
            Aucun plugin tiers requis. Chaque module fait partie intégrante de la plateforme AKIRA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="p-8 rounded-3xl bg-[#0A0A0E] border border-white/10 hover:border-[#0044FF] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-black border border-white/15 flex items-center justify-center text-[#0044FF] font-mono font-bold text-lg group-hover:bg-[#0044FF] group-hover:text-white transition">
                01
              </div>
              <h3 className="text-2xl font-black font-display text-white group-hover:text-[#0044FF] transition">
                Abandoned Order Recovery
              </h3>
              <p className="text-xs text-[#A1A1A6] leading-relaxed font-sans">
                Capture légale des contacts ayant débuté le checkout sans finaliser. Relances WhatsApp automatiques programmées à 30 min, 6h et 24h.
              </p>
            </div>
            <div className="pt-6 border-t border-white/10 mt-6 flex justify-between items-center text-xs font-mono">
              <span className="text-emerald-400 font-bold">+30.2% Taux de Récupération</span>
              <Link to="/dashboard/marketing/recovery" className="text-[#0044FF] hover:underline flex items-center gap-1">
                <span>Détails</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-3xl bg-[#0A0A0E] border border-white/10 hover:border-[#0044FF] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-black border border-white/15 flex items-center justify-center text-[#0044FF] font-mono font-bold text-lg group-hover:bg-[#0044FF] group-hover:text-white transition">
                02
              </div>
              <h3 className="text-2xl font-black font-display text-white group-hover:text-[#0044FF] transition">
                Wilaya Intelligence 58
              </h3>
              <p className="text-xs text-[#A1A1A6] leading-relaxed font-sans">
                Cartographie interactive des 58 wilayas d'Algérie avec drill-down communal. Comparateur direct de performance entre Yalidine et ZR Express.
              </p>
            </div>
            <div className="pt-6 border-t border-white/10 mt-6 flex justify-between items-center text-xs font-mono">
              <span className="text-[#0044FF] font-bold">58 Wilayas & Communes</span>
              <Link to="/dashboard/analytics/locations" className="text-[#0044FF] hover:underline flex items-center gap-1">
                <span>Détails</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-3xl bg-[#0A0A0E] border border-white/10 hover:border-[#0044FF] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-black border border-white/15 flex items-center justify-center text-[#0044FF] font-mono font-bold text-lg group-hover:bg-[#0044FF] group-hover:text-white transition">
                03
              </div>
              <h3 className="text-2xl font-black font-display text-white group-hover:text-[#0044FF] transition">
                Smart Inventory & Quarantaine
              </h3>
              <p className="text-xs text-[#A1A1A6] leading-relaxed font-sans">
                Réservation temps réel du stock, protocole de quarantaine obligatoire pour les retours, alertes de rupture et gestion des bons de commande (PO).
              </p>
            </div>
            <div className="pt-6 border-t border-white/10 mt-6 flex justify-between items-center text-xs font-mono">
              <span className="text-amber-400 font-bold">Quarantaine Retours</span>
              <Link to="/dashboard/inventory" className="text-[#0044FF] hover:underline flex items-center gap-1">
                <span>Détails</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 4 */}
          <div className="p-8 rounded-3xl bg-[#0A0A0E] border border-white/10 hover:border-[#0044FF] transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-black border border-white/15 flex items-center justify-center text-[#0044FF] font-mono font-bold text-lg group-hover:bg-[#0044FF] group-hover:text-white transition">
                04
              </div>
              <h3 className="text-2xl font-black font-display text-white group-hover:text-[#0044FF] transition">
                Subscription & Revenue Engine
              </h3>
              <p className="text-xs text-[#A1A1A6] leading-relaxed font-sans">
                Passerelle Chargily Pay native (Edahabia/CIB) en DZD. Compteurs de consommation mensuels (commandes, WhatsApp, IA) avec tarification au dépassement.
              </p>
            </div>
            <div className="pt-6 border-t border-white/10 mt-6 flex justify-between items-center text-xs font-mono">
              <span className="text-white font-bold">Chargily Pay V2 DZD</span>
              <Link to="/pricing" className="text-[#0044FF] hover:underline flex items-center gap-1">
                <span>Détails</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 5 (Double Width) */}
          <div className="p-8 rounded-3xl bg-[#0A0A0E] border border-white/10 hover:border-[#0044FF] transition-all flex flex-col justify-between md:col-span-2 lg:col-span-2 group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-black border border-white/15 flex items-center justify-center text-[#0044FF] font-mono font-bold text-lg group-hover:bg-[#0044FF] group-hover:text-white transition">
                05
              </div>
              <h3 className="text-2xl font-black font-display text-white group-hover:text-[#0044FF] transition">
                AKIRA AI Merchant Assistant
              </h3>
              <p className="text-xs text-[#A1A1A6] leading-relaxed font-sans max-w-xl">
                Assistant conversationnel connecté exclusivement aux données privées de votre boutique. Distingue formellement les faits vérifiés en base, les calculs de vélocité et les recommandations logistiques.
              </p>
            </div>
            <div className="pt-6 border-t border-white/10 mt-6 flex justify-between items-center text-xs font-mono">
              <span className="text-purple-400 font-bold">Cloisonnement Multi-Tenant & Faits Vérifiés</span>
              <Link to="/dashboard/ai" className="text-[#0044FF] hover:underline flex items-center gap-1">
                <span>Ouvrir l'Assistant IA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

      </section>

      {/* =======================================================
          PRICING PREVIEW
      ======================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10">
        
        <div className="max-w-2xl mb-12 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#0044FF] font-bold">
            03 / FORFAITS SAAS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-display text-white uppercase tracking-tight">
            Tarifs Payables en DZD
          </h2>
          <p className="text-[#A1A1A6] text-sm">
            14 jours d'essai sans engagement. Règlements acceptés par BaridiMob (Edahabia) et CIB.
          </p>

          <div className="inline-flex items-center gap-3 p-1 rounded-full bg-black border border-white/15 text-xs font-mono mt-4">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-1.5 rounded-full font-bold transition ${
                !isAnnual ? 'bg-[#0044FF] text-white' : 'text-[#6E6E73] hover:text-white'
              }`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-1.5 rounded-full font-bold transition ${
                isAnnual ? 'bg-[#0044FF] text-white' : 'text-[#6E6E73] hover:text-white'
              }`}
            >
              Annuel (-20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const price = isAnnual ? Math.round(plan.priceAnnual / 12) : plan.priceMonthly;
            return (
              <div
                key={plan.id}
                className={`p-7 rounded-3xl flex flex-col justify-between transition-all ${
                  plan.popular
                    ? 'bg-[#0E0E16] border-2 border-[#0044FF] shadow-[0_0_35px_-5px_rgba(0,68,255,0.4)]'
                    : 'bg-[#0A0A0E] border border-white/10'
                }`}
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-black font-display text-white uppercase">{plan.name}</h3>
                    <p className="text-[11px] text-[#A1A1A6] font-sans mt-1 min-h-[30px]">{plan.tagline}</p>
                  </div>

                  <div>
                    <div className="text-3xl sm:text-4xl font-black font-display text-white">
                      {price.toLocaleString()} <span className="text-xs text-[#6E6E73]">DZD/m</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-black border border-white/10 space-y-1 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-[#6E6E73]">Commandes :</span>
                      <strong className="text-white">{plan.orderLimit} / mois</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6E6E73]">WhatsApp :</span>
                      <strong className="text-[#0044FF]">{plan.whatsappLimit} / mois</strong>
                    </div>
                  </div>

                  <ul className="space-y-2 text-[11px] font-sans text-[#A1A1A6] pt-2">
                    {plan.features.slice(0, 5).map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0044FF] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/register"
                  className={`mt-6 w-full py-3 rounded-xl text-center text-xs font-display font-black uppercase tracking-wider transition ${
                    plan.popular
                      ? 'bg-[#0044FF] text-white hover:bg-[#0038D1]'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Choisir {plan.name}
                </Link>
              </div>
            );
          })}
        </div>

      </section>

      {/* =======================================================
          FAQ ACCORDION
      ======================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="mb-12 space-y-2 text-center">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#0044FF] font-bold">
            04 / FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-white uppercase tracking-tight">
            Questions Fréquentes
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="rounded-2xl bg-[#0A0A0E] border border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 text-white hover:text-[#0044FF] transition"
                >
                  <span className="font-display font-bold text-base sm:text-lg">
                    {faq.q}
                  </span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-[#0044FF]" /> : <ChevronDown className="w-5 h-5 text-[#6E6E73]" />}
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-[#A1A1A6] font-sans leading-relaxed border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
