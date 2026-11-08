import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ArrowUpRight, Check, ShieldCheck, Sparkles, Lock, Mail, Phone, User, Store } from 'lucide-react';
import AkiraLogo from '../../components/common/AkiraLogo';

export function LoginPage() {
  const [email, setEmail] = useState('amine@dzairtech.dz');
  const [password, setPassword] = useState('akira2026');
  const { setUser, setIsAdmin, language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';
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
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 sm:p-8 font-sans selection:bg-[#804d2a] selection:text-[#fbf7f0]">
      <div className="w-full max-w-md bg-[#16110c] border border-[rgba(230,185,141,0.18)] rounded-3xl p-7 sm:p-10 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-3">
            <AkiraLogo size={36} tag="V4.0" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#fbf7f0] tracking-tight">
            {isAr ? 'تسجيل الدخول' : 'Connexion Marchand'}
          </h1>
          <p className="text-xs text-[#ded2be]">
            {isAr ? 'أدخل إلى حسابك لإدارة طلبياتك ومخزونك في 58 ولاية.' : 'Accédez à votre espace de gestion et sécurisez vos expéditions.'}
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#ded2be]">
              {isAr ? 'البريد الإلكتروني' : 'Adresse Email'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#a69580] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="amine@dzairtech.dz"
                className="w-full pl-10 pr-4 rtl:pr-10 rtl:pl-4 py-3 rounded-2xl bg-[#0f0b08] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] text-xs outline-none focus:border-[#c8864e] transition"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#ded2be]">
                {isAr ? 'كلمة المرور' : 'Mot de Passe'}
              </label>
              <Link to="/forgot-password" className="text-[10px] text-[#c8864e] hover:underline">
                {isAr ? 'نسيت كلمة المرور؟' : 'Oublié ?'}
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#a69580] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 rtl:pr-10 rtl:pl-4 py-3 rounded-2xl bg-[#0f0b08] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] text-xs outline-none focus:border-[#c8864e] transition"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#804d2a]/30 border border-[#c8864e]/30 flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <span>{isAr ? 'دخول لوحة التحكم' : 'Accéder au Dashboard'}</span>
            <ArrowUpRight className="w-4 h-4 rtl:rotate-90" />
          </button>
        </form>

        {/* Quick Demo Shortcuts */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            onClick={handleDemoMerchant}
            className="p-2.5 rounded-xl bg-[#18120c] hover:bg-[#221810] border border-[rgba(230,185,141,0.14)] text-[11px] font-semibold text-[#ded2be] hover:text-[#fbf7f0] transition text-center"
          >
            {isAr ? 'تجربة تاجر ⚡' : 'Démo Marchand ⚡'}
          </button>
          <button
            onClick={handleDemoAdmin}
            className="p-2.5 rounded-xl bg-[#18120c] hover:bg-[#221810] border border-[rgba(230,185,141,0.14)] text-[11px] font-semibold text-[#ded2be] hover:text-[#fbf7f0] transition text-center"
          >
            {isAr ? 'تجربة مدير 🛡️' : 'Démo Admin 🛡️'}
          </button>
        </div>

        <div className="text-center text-xs text-[#a69580] pt-2 border-t border-[rgba(230,185,141,0.1)]">
          <span>{isAr ? 'ليس لديك حساب بعد؟ ' : 'Pas encore de compte ? '}</span>
          <Link to="/register" className="text-[#c8864e] font-bold hover:underline">
            {isAr ? 'سجل مجاناً' : 'Créer un compte gratuit'}
          </Link>
        </div>

      </div>
    </div>
  );
}

export function RegisterPage() {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const { setUser, setIsAdmin, language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setIsAdmin(false);
    setUser({
      id: "usr-" + Math.floor(Math.random() * 9000 + 1000),
      name: name || "Nouveau Marchand",
      email: email,
      role: "merchant_owner",
      businessName: businessName || "Ma Boutique Algérie",
      phone: phone || "0550123456",
      planId: "starter",
      billingCycle: "monthly",
      trialDaysRemaining: 14,
      isTrialActive: true,
      storeSlug: (businessName || "boutique").toLowerCase().replace(/[^a-z0-9]/g, '-'),
      referralCode: "REF-" + Math.random().toString(36).substring(2, 7).toUpperCase(),
      referralEarningsDZD: 0,
      referralCount: 0,
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 sm:p-8 font-sans selection:bg-[#804d2a] selection:text-[#fbf7f0]">
      <div className="w-full max-w-lg bg-[#16110c] border border-[rgba(230,185,141,0.18)] rounded-3xl p-7 sm:p-10 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-3">
            <AkiraLogo size={36} tag="V4.0" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#fbf7f0] tracking-tight">
            {isAr ? 'إنشاء حساب تاجر جديد' : 'Créer votre Espace Marchand'}
          </h1>
          <p className="text-xs text-[#ded2be]">
            {isAr ? '14 يوماً تجربة مجانية لكافة المميزات • بدون بطاقة بنكية' : '14 jours d\'accès complet gratuit • Sans carte bancaire requise'}
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4 text-xs">
          
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#ded2be]">
              {isAr ? 'الاسم واللقب' : 'Votre Nom et Prénom'}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#a69580] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. Mohamed Amine"
                className="w-full pl-10 pr-4 rtl:pr-10 rtl:pl-4 py-3 rounded-2xl bg-[#0f0b08] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] text-xs outline-none focus:border-[#c8864e] transition"
              />
            </div>
          </div>

          {/* Store / Brand Name */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#ded2be]">
              {isAr ? 'اسم المتجر أو العلامة التجارية' : 'Nom de la Boutique / Marque'}
            </label>
            <div className="relative">
              <Store className="w-4 h-4 text-[#a69580] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Ex. DzAir Tech"
                className="w-full pl-10 pr-4 rtl:pr-10 rtl:pl-4 py-3 rounded-2xl bg-[#0f0b08] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] text-xs outline-none focus:border-[#c8864e] transition"
              />
            </div>
          </div>

          {/* 2 Cols: Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#ded2be]">
                {isAr ? 'البريد الإلكتروني' : 'Email Professionnel'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#a69580] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="amine@brand.dz"
                  className="w-full pl-10 pr-4 rtl:pr-10 rtl:pl-4 py-3 rounded-2xl bg-[#0f0b08] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] text-xs outline-none focus:border-[#c8864e] transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#ded2be]">
                {isAr ? 'رقم الهاتف (الجزائر)' : 'Téléphone (Algérie)'}
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#a69580] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0550 12 34 89"
                  className="w-full pl-10 pr-4 rtl:pr-10 rtl:pl-4 py-3 rounded-2xl bg-[#0f0b08] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] font-mono text-xs outline-none focus:border-[#c8864e] transition"
                />
              </div>
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#ded2be]">
              {isAr ? 'كلمة المرور' : 'Mot de Passe'}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#a69580] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isAr ? '8 أحرف على الأقل' : 'Minimum 8 caractères'}
                className="w-full pl-10 pr-4 rtl:pr-10 rtl:pl-4 py-3 rounded-2xl bg-[#0f0b08] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] text-xs outline-none focus:border-[#c8864e] transition"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#804d2a]/30 border border-[#c8864e]/30 flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <span>{isAr ? 'إنشاء الحساب والبدء مجاناً' : 'Lancer mon Espace Marchand'}</span>
            <ArrowUpRight className="w-4 h-4 rtl:rotate-90" />
          </button>
        </form>

        <div className="flex items-center justify-center gap-6 text-xs text-[#a69580] font-medium pt-1">
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isAr ? '58 ولاية جاهزة' : '58 Wilayas Prêtes'}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isAr ? 'الدفع بالدينار DZD' : 'Paiement en DZD'}</span>
          </span>
        </div>

        <div className="text-center text-xs text-[#a69580] pt-2 border-t border-[rgba(230,185,141,0.1)]">
          <span>{isAr ? 'لديك حساب بالفعل؟ ' : 'Vous avez déjà un compte ? '}</span>
          <Link to="/login" className="text-[#c8864e] font-bold hover:underline">
            {isAr ? 'تسجيل الدخول' : 'Connectez-vous ici'}
          </Link>
        </div>

      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { language } = useAkira();
  const isAr = language === 'ar';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 sm:p-8 font-sans selection:bg-[#804d2a] selection:text-[#fbf7f0]">
      <div className="w-full max-w-md bg-[#16110c] border border-[rgba(230,185,141,0.18)] rounded-3xl p-7 sm:p-10 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-3">
            <AkiraLogo size={36} tag="V4.0" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#fbf7f0] tracking-tight">
            {isAr ? 'استرجاع كلمة المرور' : 'Récupération de Compte'}
          </h1>
          <p className="text-xs text-[#ded2be]">
            {isAr ? 'أدخل بريدك الإلكتروني لإرسال رابط إعادة تعيين كلمة المرور.' : 'Entrez votre adresse email pour recevoir un lien de réinitialisation.'}
          </p>
        </div>

        {sent ? (
          <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs text-center space-y-2">
            <p className="font-bold">{isAr ? 'تم إرسال الرابط بنجاح!' : 'Email envoyé avec succès !'}</p>
            <p className="text-[#ded2be]">{isAr ? 'يرجى مراجعة صندوق الوارد في بريدك.' : 'Vérifiez votre boîte de réception pour définir votre nouveau mot de passe.'}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#ded2be]">
                {isAr ? 'البريد الإلكتروني' : 'Adresse Email'}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="amine@dzairtech.dz"
                className="w-full px-4 py-3 rounded-2xl bg-[#0f0b08] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] text-xs outline-none focus:border-[#c8864e] transition"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#804d2a]/30 transition cursor-pointer"
            >
              {isAr ? 'إرسال رابط الاسترجاع' : 'Envoyer le Lien'}
            </button>
          </form>
        )}

        <div className="text-center text-xs text-[#a69580] pt-2 border-t border-[rgba(230,185,141,0.1)]">
          <Link to="/login" className="text-[#c8864e] font-bold hover:underline">
            {isAr ? '← العودة لتسجيل الدخول' : '← Retour à la connexion'}
          </Link>
        </div>
      </div>
    </div>
  );
}
