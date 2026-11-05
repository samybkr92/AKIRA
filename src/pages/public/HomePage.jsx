import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import KineticPosterVisual from '../../components/common/KineticPosterVisual';
import { 
  ArrowRight, 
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
  Sparkles,
  Terminal,
  Truck,
  MessageSquare,
  Lock,
  Building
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
    badgeClass: "bg-[#0055FF] text-white"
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
    let badgeClass = "bg-[#0055FF] text-white";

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
    <div className="bg-[#050507] text-[#F5F5F7] overflow-hidden font-sans">
      
      {/* =======================================================
          HERO SECTION (Massive Brutalist Poster Aesthetic)
      ======================================================= */}
      <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/15">
        
        {/* Subtle grid coordinates */}
        <div className="flex justify-between items-center text-[10px] font-mono text-white/40 mb-8 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#0055FF]" />
            <span>ALGERIA COD INTELLIGENCE ENGINE</span>
          </div>
          <div className="hidden sm:block">
            <span>PLATE: V4.0 // 58 WILAYAS ARCHITECTURE</span>
          </div>
          <div>
            <span>AUTONOMOUS COMMERCE PLATFORM</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bold Editorial Typography */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Classification Stamp */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/15 text-xs font-mono tracking-widest uppercase">
              <span className="w-2 h-2 bg-[#0055FF] animate-pulse" />
              <span className="text-white font-bold">AKIRA V4.0</span>
              <span className="text-white/40">|</span>
              <span className="text-[#0055FF]">COMMERCIAL SAAS</span>
            </div>

            {/* MANDATORY HERO HEADLINE: "YOUR ORDERS. OUR INTELLIGENCE." */}
            <div className="space-y-2">
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-[-0.07em] uppercase leading-[0.85] text-white">
                YOUR ORDERS<span className="text-[#0055FF]">.</span><br />
                <span className="italic font-light text-white/90">OUR INTELLIGENCE</span><span className="text-[#0055FF]">.</span>
              </h1>
            </div>

            {/* MANDATORY SUBHEADLINE */}
            <p className="text-base sm:text-xl text-[#A1A1A6] font-normal leading-relaxed max-w-2xl">
              Reduce failed deliveries, automate your COD operations, and grow your Algerian commerce business with one intelligent platform.
            </p>

            {/* Micro Specs */}
            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-b border-white/10 py-4 font-mono text-xs">
              <div>
                <div className="text-[10px] text-white/40 uppercase">WILAYAS</div>
                <div className="text-lg font-bold text-white">58 / 58</div>
                <div className="text-[9px] text-[#0055FF]">Réseau National</div>
              </div>
              <div>
                <div className="text-[10px] text-white/40 uppercase">ANTI-RETOUR</div>
                <div className="text-lg font-bold text-emerald-400">-34%</div>
                <div className="text-[9px] text-white/60">Taux de retour moyen</div>
              </div>
              <div>
                <div className="text-[10px] text-white/40 uppercase">TRANSPORTEURS</div>
                <div className="text-lg font-bold text-white">Yalidine + ZR</div>
                <div className="text-[9px] text-[#0055FF]">APIs directes</div>
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                to="/register"
                className="px-8 py-4 bg-white hover:bg-[#0055FF] text-black hover:text-white font-mono text-xs font-black uppercase tracking-widest transition border border-white flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                <span>DÉMARRER EN DZD AVEC CHARGILY</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <Link
                to="/store/dzair-tech"
                className="px-6 py-4 bg-transparent hover:bg-white/10 text-white font-mono text-xs font-bold uppercase tracking-widest transition border border-white/20 flex items-center justify-center gap-2"
              >
                <span>TESTER LE CHECKOUT EN DIRECT</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </Link>
            </div>

            <div className="text-[10px] font-mono text-white/40 flex items-center gap-4">
              <span>✓ Paiement DZD via Edahabia & CIB</span>
              <span>✓ Aucune carte internationale requise</span>
              <span>✓ Essai 14 jours</span>
            </div>

          </div>

          {/* Right Column: MONUMENTAL KINETIC POSTER VISUAL */}
          <div className="lg:col-span-5 flex justify-center">
            <KineticPosterVisual />
          </div>

        </div>

      </section>


      {/* =======================================================
          METRIC STRIP (Clinical Precision)
      ======================================================= */}
      <section className="border-b border-white/10 bg-black font-mono text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="border-l-2 border-[#0055FF] pl-3">
            <div className="text-white font-bold text-base sm:text-xl tabular-nums">480,000+ DZD</div>
            <div className="text-[10px] text-white/50 uppercase tracking-wider">ÉCONOMIE MOYENNE PAR MOIS</div>
          </div>
          <div className="border-l-2 border-white/30 pl-3">
            <div className="text-white font-bold text-base sm:text-xl tabular-nums">&lt; 120 MS</div>
            <div className="text-[10px] text-white/50 uppercase tracking-wider">SCORING NUMÉRO DE TÉLÉPHONE</div>
          </div>
          <div className="border-l-2 border-[#0055FF] pl-3">
            <div className="text-white font-bold text-base sm:text-xl tabular-nums">98.2% CONFORMITÉ</div>
            <div className="text-[10px] text-white/50 uppercase tracking-wider">VALIDATION COMMUNE ALGERIA</div>
          </div>
          <div className="border-l-2 border-emerald-400 pl-3">
            <div className="text-white font-bold text-base sm:text-xl tabular-nums">CHARGILY PAY</div>
            <div className="text-[10px] text-white/50 uppercase tracking-wider">EDAHABIA & CIB CERTIFIÉ</div>
          </div>
        </div>
      </section>


      {/* =======================================================
          THE 5 MANDATORY CORE MODULES (Sections 26 to 30)
      ======================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/15">
        
        <div className="space-y-3 mb-16">
          <div className="text-[11px] font-mono tracking-[0.25em] text-[#0055FF] uppercase font-bold">
            // SUITE LOGICIELLE COMMERCIALE COMPLÈTE
          </div>
          <h2 className="text-4xl sm:text-6xl font-black tracking-[-0.05em] uppercase text-white">
            5 MODULES CRITIQUES INTÉGRÉS<span className="text-[#0055FF]">.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1A6] max-w-3xl font-sans">
            AKIRA V4.0 n'est pas une simple coquille : ces 5 fonctionnalités forment l'ossature opérationnelle des plus grands marchands d'Algérie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* FEATURE 1: Abandoned Order Recovery */}
          <div className="bg-[#09090D] border border-white/15 p-8 flex flex-col justify-between group hover:border-[#0055FF] transition">
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] font-mono text-[#0055FF]">
                <span>FEATURE NO. 01</span>
                <span className="text-white/40">/MARKETING/RECOVERY</span>
              </div>
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-[#0055FF] group-hover:border-[#0055FF] transition">
                <RotateCcw className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight text-white">
                RÉCUPÉRATION PANIERS ABANDONNÉS
              </h3>
              <p className="text-xs text-[#A1A1A6] leading-relaxed">
                Relance automatique sur WhatsApp des acheteurs ayant saisi leur numéro de téléphone sans finaliser la commande. Séquence 30min, 6h, 24h avec respect strict du consentement client.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center text-xs font-mono">
              <span className="text-emerald-400 font-bold">+28.4% REVENU RÉCUPÉRÉ</span>
              <Link to="/dashboard/marketing/recovery" className="text-white hover:text-[#0055FF] flex items-center gap-1">
                <span>Détails</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* FEATURE 2: Wilaya Intelligence */}
          <div className="bg-[#09090D] border border-white/15 p-8 flex flex-col justify-between group hover:border-[#0055FF] transition">
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] font-mono text-[#0055FF]">
                <span>FEATURE NO. 02</span>
                <span className="text-white/40">/ANALYTICS/LOCATIONS</span>
              </div>
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-[#0055FF] group-hover:border-[#0055FF] transition">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight text-white">
                WILAYA INTELLIGENCE 58
              </h3>
              <p className="text-xs text-[#A1A1A6] leading-relaxed">
                Cartographie géographique réelle des 58 wilayas. Comparatif des performances Yalidine vs ZR Express par zone, taux de livraison, coût moyen d'expédition et recommandations Stop-Desk.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center text-xs font-mono">
              <span className="text-white font-bold">58 WILAYAS CARTOGRAPHIÉES</span>
              <Link to="/dashboard/analytics/locations" className="text-white hover:text-[#0055FF] flex items-center gap-1">
                <span>Carte</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* FEATURE 3: Smart Inventory Intelligence */}
          <div className="bg-[#09090D] border border-white/15 p-8 flex flex-col justify-between group hover:border-[#0055FF] transition">
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] font-mono text-[#0055FF]">
                <span>FEATURE NO. 03</span>
                <span className="text-white/40">/INVENTORY</span>
              </div>
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-[#0055FF] group-hover:border-[#0055FF] transition">
                <Boxes className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight text-white">
                INVENTAIRE INTELLIGENT & QUARANTAINE
              </h3>
              <p className="text-xs text-[#A1A1A6] leading-relaxed">
                Réservation de stock en temps réel lors de la commande. Circuit d'inspection et de quarantaine pour les colis retournés : aucun retour n'est remis en vente sans validation physique du marchand.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center text-xs font-mono">
              <span className="text-amber-400 font-bold">ANTI-SURVENTE & QUARANTAINE</span>
              <Link to="/dashboard/inventory" className="text-white hover:text-[#0055FF] flex items-center gap-1">
                <span>Gestion</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* FEATURE 4: AKIRA SaaS Subscription & Revenue */}
          <div className="bg-[#09090D] border border-white/15 p-8 flex flex-col justify-between group hover:border-[#0055FF] transition">
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] font-mono text-[#0055FF]">
                <span>FEATURE NO. 04</span>
                <span className="text-white/40">/BILLING & CHARGILY</span>
              </div>
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-[#0055FF] group-hover:border-[#0055FF] transition">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight text-white">
                MOTEUR DE REVENUS CHARGILY DZD
              </h3>
              <p className="text-xs text-[#A1A1A6] leading-relaxed">
                Monétisation complète en Dinars Algériens (DZD). Gestion des forfaits Starter, Pro, Business et Enterprise avec compteurs de consommation en temps réel et vérification de paiement côté serveur.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center text-xs font-mono">
              <span className="text-[#0055FF] font-bold">CIB & EDAHABIA NATIF</span>
              <Link to="/pricing" className="text-white hover:text-[#0055FF] flex items-center gap-1">
                <span>Tarifs</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* FEATURE 5: AI Merchant Assistant */}
          <div className="bg-[#09090D] border border-white/15 p-8 flex flex-col justify-between group hover:border-[#0055FF] transition md:col-span-2 lg:col-span-2">
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] font-mono text-[#0055FF]">
                <span>FEATURE NO. 05</span>
                <span className="text-white/40">/AI-ASSISTANT // MULTI-TENANT</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-[#0055FF] group-hover:border-[#0055FF] transition shrink-0">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold uppercase tracking-tight text-white">
                    ASSISTANT IA MARCHAND ALGERIA
                  </h3>
                  <p className="text-xs text-[#A1A1A6] leading-relaxed mt-1">
                    Intelligence conversationnelle bilingue (Français & Darija d'affaires). Analyse de vos commandes en temps réel, alertes de rentabilité par wilaya, détection des anomalies de livraison et cloisonnement strict de vos données marchandes.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center text-xs font-mono">
              <span className="text-white/60">LABELLISATION FAITS RÉELS VS RECOMMANDATIONS</span>
              <Link to="/dashboard/ai" className="text-white hover:text-[#0055FF] flex items-center gap-1 font-bold">
                <span>Interroger l'Assistant IA</span>
                <span>→</span>
              </Link>
            </div>
          </div>

        </div>

      </section>


      {/* =======================================================
          INTERACTIVE ANTI-RETOUR SIMULATOR (Brutalist Terminal)
      ======================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/15">
        
        <div className="border border-white/20 bg-black p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <div className="text-[10px] font-mono text-[#0055FF] uppercase tracking-widest font-bold">
                // DÉMO INTERACTIVE
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
                SIMULATEUR DE RISQUE ANTI-RETOUR
              </h2>
              <p className="text-xs sm:text-sm text-[#A1A1A6] leading-relaxed">
                Testez en direct notre algorithme de validation de numéro algérien (Ooredoo, Djezzy, Mobilis), pondéré selon la wilaya et le type de livraison choisi.
              </p>

              <form onSubmit={handleSimulate} className="space-y-4 pt-2 font-mono text-xs">
                <div>
                  <label className="block text-[10px] uppercase text-white/60 mb-1">
                    NUMÉRO MOBILE CLIENT (ALGÉRIE)
                  </label>
                  <input
                    type="text"
                    value={testPhone}
                    onChange={(e) => setTestPhone(e.target.value)}
                    className="w-full bg-[#0D0D12] border border-white/20 px-3 py-2.5 text-white font-mono focus:border-[#0055FF] outline-none"
                    placeholder="ex: 0550123489"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase text-white/60 mb-1">
                      WILAYA DE DESTINATION
                    </label>
                    <select
                      value={testWilaya}
                      onChange={(e) => setTestWilaya(e.target.value)}
                      className="w-full bg-[#0D0D12] border border-white/20 px-3 py-2.5 text-white font-mono focus:border-[#0055FF] outline-none"
                    >
                      {ALGERIA_WILAYAS.slice(0, 16).map((w) => (
                        <option key={w.code} value={w.code}>
                          {w.code} - {w.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-white/60 mb-1">
                      MODE DE DISTRIBUTION
                    </label>
                    <select
                      value={testDeliveryType}
                      onChange={(e) => setTestDeliveryType(e.target.value)}
                      className="w-full bg-[#0D0D12] border border-white/20 px-3 py-2.5 text-white font-mono focus:border-[#0055FF] outline-none"
                    >
                      <option value="Home">À Domicile</option>
                      <option value="Stop-Desk">Point Relais (Stop-Desk)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#0055FF] hover:bg-[#0044DD] text-white font-mono text-xs font-bold uppercase tracking-widest transition"
                >
                  CALCULER LE SCORE DE RISQUE
                </button>
              </form>
            </div>

            {/* Diagnostic Terminal Output */}
            <div className="lg:col-span-7 bg-[#050508] border border-white/15 p-6 font-mono text-xs space-y-4">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-[10px] text-white/50 uppercase tracking-widest">
                  DIAGNOSTIC AKIRA V4.0 // ALGORITHM ENGINE
                </span>
                <span className={`px-2 py-0.5 text-[9px] uppercase font-bold ${simResult.badgeClass}`}>
                  {simResult.status}
                </span>
              </div>

              <div className="flex items-baseline gap-4 py-2">
                <div className="text-6xl font-black tabular-nums text-white">
                  {simResult.score}
                  <span className="text-lg text-white/40">/100</span>
                </div>
                <div className="text-xs text-white/70">
                  Indice de solvabilité & probabilité de réception effective du colis
                </div>
              </div>

              <div className="p-3 bg-white/5 border-l-2 border-[#0055FF] text-white/90 text-xs leading-relaxed">
                {simResult.desc}
              </div>

              <div className="grid grid-cols-3 gap-2 text-[10px] pt-2 border-t border-white/10 text-white/60">
                <div>
                  <span className="block text-white/40">OPÉRATEUR TEL</span>
                  <span className="text-white font-bold">Ooredoo DZ</span>
                </div>
                <div>
                  <span className="block text-white/40">ZONE RISQUE</span>
                  <span className="text-emerald-400 font-bold">Zone Sécurisée</span>
                </div>
                <div>
                  <span className="block text-white/40">ACTION CONSEILLÉE</span>
                  <span className="text-white font-bold">Expédition Directe</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </section>


      {/* =======================================================
          PRICING SUMMARY (DZD Billing with Chargily Pay)
      ======================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/15">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <div className="text-[11px] font-mono tracking-[0.25em] text-[#0055FF] uppercase font-bold">
              // TARIFICATION LOCALE 100% DINARS ALGÉRIENS
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase text-white tracking-tight">
              ABONNEMENTS TRANSPARENTS<span className="text-[#0055FF]">.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 bg-black border border-white/20 p-1 font-mono text-xs">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-1.5 transition ${!isAnnual ? 'bg-[#0055FF] text-white font-bold' : 'text-white/60 hover:text-white'}`}
            >
              MENSUEL
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-1.5 transition ${isAnnual ? 'bg-[#0055FF] text-white font-bold' : 'text-white/60 hover:text-white'}`}
            >
              ANNUEL (-20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const price = isAnnual 
              ? Math.round(plan.priceAnnual / 12) 
              : plan.priceMonthly;

            return (
              <div 
                key={plan.id}
                className={`bg-[#08080C] border p-6 flex flex-col justify-between transition ${
                  plan.popular 
                    ? 'border-[#0055FF] shadow-[0_0_30px_rgba(0,85,255,0.25)] relative' 
                    : 'border-white/15 hover:border-white/40'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-6 px-2 py-0.5 bg-[#0055FF] text-white font-mono text-[9px] uppercase font-bold tracking-widest">
                    RECOMMANDÉ
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-black uppercase text-white tracking-wider">
                      {plan.name}
                    </h3>
                    <p className="text-[11px] text-[#A1A1A6] mt-1">
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="border-t border-b border-white/10 py-4 font-mono">
                    <div className="text-3xl font-black text-white tabular-nums">
                      {plan.id === 'enterprise' ? 'Sur Devis' : price.toLocaleString()} {plan.id !== 'enterprise' && <span className="text-sm font-normal text-white/60">DZD</span>}
                    </div>
                    <div className="text-[10px] text-white/40 uppercase">
                      / mois {isAnnual && '• facturé annuellement'}
                    </div>
                  </div>

                  <div className="space-y-2 text-xs font-mono">
                    <div className="text-[10px] uppercase text-[#0055FF] font-bold">LIMITES INCLUSES:</div>
                    <div className="text-white/80">
                      • {plan.orderLimit === Infinity ? 'Commandes illimitées' : `${plan.orderLimit?.toLocaleString() || 'Illimité'} commandes/mois`}
                    </div>
                    <div className="text-white/80">
                      • {plan.whatsappLimit === Infinity ? 'WhatsApp illimité' : `${plan.whatsappLimit?.toLocaleString() || 'Illimité'} msgs WhatsApp/mois`}
                    </div>
                    <div className="text-white/80">
                      • {plan.teamMembersLimit || 'Sur mesure'} collaborateurs
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-[#A1A1A6]">
                    <div className="text-[10px] uppercase text-white/40 font-mono pt-2">FONCTIONNALITÉS:</div>
                    {plan.features.slice(0, 5).map((f, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0055FF] shrink-0" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    to="/register"
                    className={`block w-full py-2.5 text-center font-mono text-xs uppercase font-bold tracking-wider transition ${
                      plan.popular 
                        ? 'bg-[#0055FF] hover:bg-[#0044DD] text-white' 
                        : 'bg-white/10 hover:bg-white hover:text-black text-white'
                    }`}
                  >
                    CHOISIR {plan.name}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 p-4 bg-black border border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-white">PAIEMENT SÉCURISÉ CHARGILY PAY // ALGERIA</span>
          </div>
          <div className="text-white/60 text-[11px]">
            Accepte les cartes Edahabia d'Algérie Poste et toutes les cartes bancaires CIB
          </div>
        </div>

      </section>


      {/* =======================================================
          FAQ SECTION
      ======================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        
        <div className="text-center space-y-3 mb-12">
          <div className="text-[11px] font-mono tracking-[0.25em] text-[#0055FF] uppercase font-bold">
            // RÉPONSES OFFICIELLES
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
            QUESTIONS FRÉQUENTES
          </h2>
        </div>

        <div className="space-y-3 font-mono text-xs">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className="border border-white/15 bg-[#08080C] overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full p-4 text-left flex justify-between items-center hover:bg-white/5 transition"
              >
                <span className="font-bold text-white uppercase pr-4">{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="w-4 h-4 text-[#0055FF] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-white/40 shrink-0" />
                )}
              </button>
              {openFaq === idx && (
                <div className="p-4 pt-0 text-[#A1A1A6] font-sans text-xs leading-relaxed border-t border-white/5">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </section>


      {/* =======================================================
          FINAL MONUMENTAL CTA
      ======================================================= */}
      <section className="border-t-2 border-white/20 bg-[#0055FF] text-white py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="text-[10px] font-mono tracking-[0.3em] uppercase text-white/70 mb-2 font-bold">
              // COMMENCEZ AUJOURD'HUI
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-tight">
              PRÊT À ÉLIMINER VOS RETOURS COD ?
            </h2>
            <p className="text-xs sm:text-sm text-white/90 font-mono mt-2 max-w-xl">
              Rejoignez les marchands algériens qui sécurisent leur marge avec AKIRA V4.0.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/register"
              className="px-8 py-4 bg-white text-black hover:bg-black hover:text-white font-mono text-xs font-black uppercase tracking-widest transition"
            >
              CRÉER MON COMPTE EN 2 MIN →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
