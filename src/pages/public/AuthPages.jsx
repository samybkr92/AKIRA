import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ShieldCheck, ArrowRight, UserCheck, Lock, Mail, Phone, Building, Store, KeyRound } from 'lucide-react';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';

export function LoginPage() {
  const [email, setEmail] = useState('amine@dzairtech.dz');
  const [password, setPassword] = useState('akira2026');
  const { setUser, setIsAdmin } = useAkira();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({
      id: "usr-8819",
      name: "Mohamed Amine",
      email: email,
      role: "merchant_owner",
      businessName: "DzAir Tech Store",
      phone: "0550123489",
      planId: "pro",
      billingCycle: "monthly",
      trialDaysRemaining: 11,
      isTrialActive: true,
      storeSlug: "dzair-tech",
      referralCode: "AMINE-DZ40",
      referralEarningsDZD: 19800,
      referralCount: 2,
    });
    navigate('/dashboard');
  };

  const handleDemoMerchant = () => {
    setIsAdmin(false);
    setUser({
      id: "usr-8819",
      name: "Mohamed Amine",
      email: "amine@dzairtech.dz",
      role: "merchant_owner",
      businessName: "DzAir Tech Store",
      phone: "0550123489",
      planId: "pro",
      billingCycle: "monthly",
      trialDaysRemaining: 11,
      isTrialActive: true,
      storeSlug: "dzair-tech",
      referralCode: "AMINE-DZ40",
      referralEarningsDZD: 19800,
      referralCount: 2,
    });
    navigate('/dashboard');
  };

  const handleDemoAdmin = () => {
    setIsAdmin(true);
    navigate('/admin');
  };

  return (
    <div className="bg-[#07080b] min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-akira-card border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block font-display font-black text-3xl text-white">
            akira<span className="text-akira-blue">.</span>
          </Link>
          <h2 className="text-xl font-bold font-display text-white">Connexion Espace Marchand</h2>
          <p className="text-xs text-akira-text-muted">
            Accédez à vos commandes, scores anti-retour et expéditions.
          </p>
        </div>

        {/* 1-Click Fast Evaluation Buttons */}
        <div className="p-3.5 rounded-2xl bg-[#090c14] border border-akira-blue/30 space-y-2">
          <span className="text-[11px] font-mono uppercase text-akira-cyan font-semibold block text-center">
            Accès Démonstration Immédiat (1 Clic)
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDemoMerchant}
              className="py-2.5 px-3 rounded-xl bg-akira-blue/20 hover:bg-akira-blue/30 border border-akira-blue/40 text-white text-xs font-mono font-medium transition"
            >
              Marchand Pro (Mohamed)
            </button>
            <button
              type="button"
              onClick={handleDemoAdmin}
              className="py-2.5 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-mono font-medium transition"
            >
              Plateforme /admin
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-1.5">
              Adresse Email Professionnelle
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-akira-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-mono uppercase text-akira-text-secondary">
                Mot de Passe
              </label>
              <Link to="/forgot-password" className="text-xs font-mono text-akira-cyan hover:underline">
                Oublié ?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-akira-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-akira-blue hover:bg-akira-blue-light text-white font-display font-bold text-sm tracking-wide shadow-lg shadow-akira-blue/30 transition active:scale-98"
          >
            Se Connecter
          </button>
        </form>

        <div className="text-center text-xs text-akira-text-secondary">
          Vous n'avez pas encore de compte ?{' '}
          <Link to="/register" className="text-akira-cyan font-semibold hover:underline">
            Créer un compte (14 jours gratuits)
          </Link>
        </div>

      </div>
    </div>
  );
}

export function RegisterPage() {
  const [formData, setFormData] = useState({
    name: 'Karim Hadjadj',
    businessName: 'El Mordjane Couture',
    email: 'karim@elmordjane.dz',
    phone: '0770984512',
    wilayaCode: '31',
    password: 'password123',
  });

  const { setUser } = useAkira();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const newUser = {
      id: `usr-${Math.floor(1000 + Math.random() * 9000)}`,
      name: formData.name,
      email: formData.email,
      role: "merchant_owner",
      businessName: formData.businessName,
      phone: formData.phone,
      planId: "pro", // Default to Pro Trial
      billingCycle: "monthly",
      trialDaysRemaining: 14,
      isTrialActive: true,
      storeSlug: formData.businessName.toLowerCase().replace(/\s+/g, '-'),
      referralCode: `REF-${Math.floor(1000 + Math.random() * 9000)}`,
      referralEarningsDZD: 0,
      referralCount: 0,
    };
    setUser(newUser);
    navigate('/dashboard');
  };

  return (
    <div className="bg-[#07080b] min-h-screen flex items-center justify-center p-4 py-12">
      <div className="max-w-lg w-full bg-akira-card border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block font-display font-black text-3xl text-white">
            akira<span className="text-akira-blue">.</span>
          </Link>
          <h2 className="text-2xl font-black font-display text-white uppercase tracking-tight">
            Créer Votre Compte Marchand
          </h2>
          <p className="text-xs text-akira-text-muted">
            Essai gratuit de 14 jours. Aucune carte bancaire requise pour démarrer.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-1.5">
                Nom du Responsable *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-1.5">
                Nom de Votre Marque / Boutique *
              </label>
              <input
                type="text"
                required
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-1.5">
                Email Professionnel *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-1.5">
                Téléphone Mobile (Algérie) *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="0550 / 0770 / 0661..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-1.5">
                Wilaya du Siège / Entrepôt *
              </label>
              <select
                value={formData.wilayaCode}
                onChange={(e) => setFormData({ ...formData, wilayaCode: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue"
              >
                {ALGERIA_WILAYAS.map((w) => (
                  <option key={w.code} value={w.code} className="bg-[#0c0f18]">
                    {w.code} - {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-1.5">
                Mot de Passe *
              </label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-akira-blue to-akira-cyan text-white font-display font-bold text-sm tracking-wide shadow-xl shadow-akira-blue/30 transition active:scale-98"
            >
              Créer Mon Espace Marchand (Essai 14 Jours)
            </button>
          </div>
        </form>

        <p className="text-[11px] text-akira-text-muted text-center leading-relaxed">
          En vous inscrivant, vous acceptez les <Link to="/terms" className="text-akira-cyan hover:underline">Conditions d'Utilisation</Link> et la <Link to="/privacy" className="text-akira-cyan hover:underline">Politique de Confidentialité</Link> d'AKIRA.
        </p>

        <div className="text-center text-xs text-akira-text-secondary border-t border-white/5 pt-4">
          Déjà un compte ?{' '}
          <Link to="/login" className="text-akira-cyan font-semibold hover:underline">
            Se connecter
          </Link>
        </div>

      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <div className="bg-[#07080b] min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-akira-card border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6 text-center">
        <KeyRound className="w-12 h-12 text-akira-blue mx-auto" />
        <h2 className="text-2xl font-bold font-display text-white">Réinitialisation du Mot de Passe</h2>
        <p className="text-xs text-akira-text-secondary leading-relaxed">
          Entrez votre adresse email enregistrée pour recevoir un lien sécurisé de réinitialisation.
        </p>

        {submitted ? (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            Un email contenant les instructions de réinitialisation a été transmis à {email}.
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
            <input
              type="email"
              required
              placeholder="votre-email@boutique.dz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-akira-blue text-white font-bold text-xs uppercase tracking-wider"
            >
              Envoyer le Lien
            </button>
          </form>
        )}

        <Link to="/login" className="text-xs font-mono text-akira-cyan hover:underline block pt-2">
          Retour à la page de connexion
        </Link>
      </div>
    </div>
  );
}

