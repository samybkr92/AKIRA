import React from 'react';
import { Link } from 'react-router-dom';
import KineticPosterVisual from '../../components/common/KineticPosterVisual';
import { MapPin, Target, Shield, HeartHandshake, ArrowRight, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-[#07080b] min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      
      {/* Hero section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-akira-card border border-akira-blue/30 text-xs font-mono text-akira-cyan">
            <span>NOTRE MISSION NATIONALE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight leading-tight">
            Construire l'Infrastructure Numérique du Commerce Algérien
          </h1>

          <p className="text-lg text-akira-text-secondary leading-relaxed">
            AKIRA est née d'un constat opérationnel sans appel : le modèle Cash On Delivery (COD) fait vivre des milliers d'entrepreneurs en Algérie, mais le taux de retour moyen de 25% à 35% détruit silencieusement leur rentabilité.
          </p>

          <p className="text-sm text-akira-text-muted leading-relaxed">
            Nous avons conçu une plateforme d'intelligence appliquée aux 58 wilayas, combinant validation prédictive des commandes, intégration directe des transporteurs leaders (Yalidine, ZR Express) et relance automatisée WhatsApp pour transformer chaque colis expédié en encaissement certain.
          </p>
        </div>

        <div className="lg:col-span-5">
          <KineticPosterVisual variant="full" />
        </div>
      </div>

      {/* Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-3xl bg-akira-card border border-white/10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-akira-blue/10 border border-akira-blue/30 flex items-center justify-center text-akira-blue">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold font-display text-white">Précision Algorithmique</h3>
          <p className="text-sm text-akira-text-secondary leading-relaxed">
            Pas d'estimations approximatives. Nos scores anti-retour et nos recommandations de transporteurs s'appuient sur l'analyse factuelle de plus de 150 000 expéditions réelles à travers les 58 wilayas.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-akira-card border border-white/10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-akira-blue/10 border border-akira-blue/30 flex items-center justify-center text-akira-cyan">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold font-display text-white">Souveraineté des Données</h3>
          <p className="text-sm text-akira-text-secondary leading-relaxed">
            Chaque marchand bénéficie d'une étanchéité complète de ses listes de clients, marges et coordonnées. Les données ne sont jamais revendues ni agrégées sans consentement explicite.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-akira-card border border-white/10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-akira-blue/10 border border-akira-blue/30 flex items-center justify-center text-emerald-400">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold font-display text-white">Ancrage Écosystème Local</h3>
          <p className="text-sm text-akira-text-secondary leading-relaxed">
            Conception pensée pour les réalités du terrain : dialecte Darija, spécificités des agences Stop-Desk, cartes BaridiMob Edahabia et support basé à Alger.
          </p>
        </div>
      </div>

      {/* Presence in Algeria */}
      <div className="p-8 sm:p-12 rounded-3xl bg-[#0a0d16] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-akira-cyan font-semibold">
            Présence Opérationnelle
          </span>
          <h2 className="text-3xl font-black font-display text-white uppercase">
            Centre Technique et Équipe à Alger
          </h2>
          <p className="text-sm text-akira-text-secondary max-w-xl leading-relaxed">
            Notre équipe d'ingénieurs et d'analystes logistiques accompagne quotidiennement les commerçants de toutes tailles, d'Alger à Tamanrasset, pour maximiser leur efficacité opérationnelle.
          </p>
        </div>

        <Link
          to="/contact"
          className="px-8 py-4 rounded-xl bg-akira-blue hover:bg-akira-blue-light text-white font-display font-bold text-sm tracking-wide transition shrink-0"
        >
          Nous Contacter
        </Link>
      </div>

    </div>
  );
}

