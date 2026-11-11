import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from '../../components/common/AkiraLogo';
import { LangSwitch, Arrow } from '../../components/common/Header';
import { SplitText, Cursor } from '../../site/experience';
import { shot as shotOf } from '../../site/shots';

const DEMO_USER = {
  id: 'usr-8819', name: 'Mohamed Amine', role: 'merchant_owner', businessName: 'DzAir Tech Store', phone: '0550123489',
  planId: 'pro', billingCycle: 'monthly', trialDaysRemaining: 11, isTrialActive: true, storeSlug: 'dzair-tech',
  referralCode: 'AMINE-DZ40', referralEarningsDZD: 19800, referralCount: 2,
};

const useL = () => {
  const { language } = useAkira();
  return [(fr, en, ar) => (language === 'ar' ? ar : language === 'en' ? en : fr), language];
};

/** Split screen: the form, and the product on a tilted screen. */
function AuthShell({ title, sub, children, foot, visualTitle, shot = 'overview' }) {
  const [L, lang] = useL();
  const [on, setOn] = useState(false);
  useEffect(() => { const t = setTimeout(() => setOn(true), 80); return () => clearTimeout(t); }, []);
  const tilt = (e) => {
    const el = e.currentTarget.querySelector('.au-shot');
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * -8 - 6}deg`);
    el.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * 6 + 4}deg`);
  };
  return (
    <div className={`au${on ? ' is-in' : ''}`}>
      <Cursor />
      <div className="au-form">
        <div className="au-top">
          <Link to="/" aria-label="Akira" data-cursor="link"><AkiraLogo size={26} /></Link>
          <LangSwitch />
        </div>
        <div className="au-body">
          <SplitText as="h1" lines={title} active={on} lang={lang} step={14} />
          {sub && <p className="au-sub rise" style={{ '--d': '300ms' }}>{sub}</p>}
          <div className="rise" style={{ '--d': '420ms' }}>{children}</div>
        </div>
        <div className="au-foot rise" style={{ '--d': '520ms' }}>{foot}</div>
      </div>
      <div className="au-visual" onPointerMove={tilt} aria-hidden="true">
        <i className="au-glow" />
        <i className="au-grid" />
        <p className="au-quote">{visualTitle || L('Moins de colis qui reviennent.', 'Fewer parcels coming back.', 'طرود أقل تعود إليك.')}</p>
        <div className="au-shot"><img src={shotOf(shot, lang)} alt="" /></div>
        <div className="au-chips">
          <div className="au-chip au-chip--a"><b>88</b><span>{L('Score anti-retour', 'Anti-return score', 'تقييم المرتجعات')}</span></div>
          <div className="au-chip au-chip--b"><i />{L('Commande confirmée sur WhatsApp', 'Order confirmed on WhatsApp', 'تأكيد الطلبية على واتساب')}</div>
        </div>
      </div>
    </div>
  );
}

function Field({ id, label, ...props }) {
  return <div className="sfield"><label htmlFor={id}>{label}</label><input id={id} {...props} /></div>;
}

export function LoginPage() {
  const [email, setEmail] = useState('amine@dzairtech.dz');
  const [password, setPassword] = useState('akira2026');
  const { setUser, setIsAdmin } = useAkira();
  const [L] = useL();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ ...DEMO_USER, email });
    navigate('/dashboard');
  };
  const handleDemoMerchant = () => { setIsAdmin(false); setUser({ ...DEMO_USER, email: 'amine@dzairtech.dz' }); navigate('/dashboard'); };
  const handleDemoAdmin = () => { setIsAdmin(true); navigate('/admin'); };

  return (
    <AuthShell
      title={L(['Bon retour', 'parmi nous.'], ['Welcome', 'back.'], ['مرحباً', 'بعودتك.'])}
      sub={L('Connectez-vous à votre espace marchand.', 'Sign in to your merchant workspace.', 'سجّل الدخول إلى مساحتك.')}
      foot={<>{L('Pas encore de compte ?', 'No account yet?', 'ليس لديك حساب؟')} <Link to="/register" className="slink">{L('Créer un compte', 'Create an account', 'أنشئ حساباً')}</Link></>}
    >
      <form className="au-fields" onSubmit={handleLogin}>
        <Field id="li-mail" label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" dir="ltr" />
        <Field id="li-pass" label={L('Mot de passe', 'Password', 'كلمة المرور')} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" dir="ltr" />
        <Link to="/forgot-password" className="au-forgot">{L('Mot de passe oublié ?', 'Forgot password?', 'نسيت كلمة المرور؟')}</Link>
        <button type="submit" className="sbtn" data-cursor="link"><span>{L('Se connecter', 'Sign in', 'تسجيل الدخول')}</span><i><Arrow /></i></button>
      </form>
      <div className="au-sep"><span>{L('ou essayez la démo', 'or try the demo', 'أو جرّب العرض')}</span></div>
      <div className="au-demos">
        <button type="button" className="sbtn sbtn--ghost" onClick={handleDemoMerchant}>{L('Démo marchand', 'Merchant demo', 'عرض التاجر')}</button>
        <button type="button" className="sbtn sbtn--ghost" onClick={handleDemoAdmin}>{L('Console admin', 'Admin console', 'لوحة الإدارة')}</button>
      </div>
    </AuthShell>
  );
}

export function RegisterPage() {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const { setUser, setIsAdmin } = useAkira();
  const [L] = useL();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setIsAdmin(false);
    setUser({
      id: `usr-${Math.floor(Math.random() * 9000 + 1000)}`,
      name: name || 'Nouveau Marchand', email, role: 'merchant_owner',
      businessName: businessName || 'Ma Boutique Algérie', phone: phone || '0550123456',
      planId: 'starter', billingCycle: 'monthly', trialDaysRemaining: 14, isTrialActive: true,
      storeSlug: (businessName || 'boutique').toLowerCase().replace(/[^a-z0-9]/g, '-'),
      referralCode: `REF-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      referralEarningsDZD: 0, referralCount: 0,
    });
    navigate('/dashboard');
  };

  return (
    <AuthShell
      title={L(['14 jours', 'pour essayer.'], ['14 days', 'to try it.'], ['14 يوماً', 'للتجربة.'])}
      sub={L('Sans carte bancaire. Votre boutique est prête en quelques minutes.', 'No credit card. Your store is ready in minutes.', 'بدون بطاقة بنكية. متجرك جاهز في دقائق.')}
      shot="antiretour"
      visualTitle={L('Chaque commande notée avant le départ.', 'Every order scored before it leaves.', 'كل طلبية مقيّمة قبل انطلاقها.')}
      foot={<>{L('Déjà un compte ?', 'Already have an account?', 'لديك حساب؟')} <Link to="/login" className="slink">{L('Se connecter', 'Sign in', 'تسجيل الدخول')}</Link></>}
    >
      <form className="au-fields" onSubmit={handleRegister}>
        <div className="au-row">
          <Field id="re-name" label={L('Votre nom', 'Your name', 'اسمك')} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
          <Field id="re-shop" label={L('Nom de la boutique', 'Store name', 'اسم المتجر')} value={businessName} onChange={(e) => setBusinessName(e.target.value)} required autoComplete="organization" />
        </div>
        <div className="au-row">
          <Field id="re-mail" label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" dir="ltr" />
          <Field id="re-phone" label={L('Téléphone', 'Phone', 'الهاتف')} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" dir="ltr" placeholder="05 / 06 / 07" />
        </div>
        <Field id="re-pass" label={L('Mot de passe', 'Password', 'كلمة المرور')} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete="new-password" dir="ltr" />
        <button type="submit" className="sbtn" data-cursor="link"><span>{L('Créer mon compte', 'Create my account', 'أنشئ حسابي')}</span><i><Arrow /></i></button>
        <p className="au-legal">{L('En créant un compte, vous acceptez les', 'By creating an account you accept the', 'بإنشاء حساب، توافق على')} <Link to="/terms" className="slink">{L('conditions', 'terms', 'الشروط')}</Link>.</p>
      </form>
    </AuthShell>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [L] = useL();
  return (
    <AuthShell
      title={L(['Mot de passe', 'oublié ?'], ['Forgot your', 'password?'], ['نسيت', 'كلمة المرور؟'])}
      sub={sent ? null : L('Entrez votre e-mail, nous vous envoyons un lien.', 'Enter your email and we send you a link.', 'أدخل بريدك ونرسل لك رابطاً.')}
      shot="calls"
      foot={<Link to="/login" className="slink">{L('Retour à la connexion', 'Back to sign in', 'العودة لتسجيل الدخول')}</Link>}
    >
      {sent ? (
        <p className="smodal-ok" role="status">{L(`Si un compte existe pour ${email}, le lien arrive dans quelques minutes.`, `If an account exists for ${email}, the link arrives in a few minutes.`, `إذا كان هناك حساب لـ ${email}، يصل الرابط خلال دقائق.`)}</p>
      ) : (
        <form className="au-fields" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <Field id="fp-mail" label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" dir="ltr" />
          <button type="submit" className="sbtn" data-cursor="link"><span>{L('Envoyer le lien', 'Send the link', 'أرسل الرابط')}</span><i><Arrow /></i></button>
        </form>
      )}
    </AuthShell>
  );
}
