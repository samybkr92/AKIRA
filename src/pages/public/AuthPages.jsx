import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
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

/** Better Auth error codes, in the merchant's language. */
function authMessage(err, L) {
  const code = String(err?.code || '').toUpperCase();
  if (code.includes('ALREADY_EXISTS')) return L('Un compte existe déjà avec cet e-mail. Connectez-vous.', 'An account already exists with this email. Sign in instead.', 'يوجد حساب بهذا البريد. سجّل الدخول.');
  if (code.includes('INVALID_EMAIL_OR_PASSWORD') || code.includes('INVALID_PASSWORD') || err?.status === 401) return L('E-mail ou mot de passe incorrect.', 'Wrong email or password.', 'البريد أو كلمة المرور غير صحيحة.');
  if (code.includes('PASSWORD_TOO_SHORT')) return L('Le mot de passe doit faire au moins 8 caractères.', 'The password needs at least 8 characters.', 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.');
  if (code.includes('INVALID_EMAIL')) return L('Cette adresse e-mail n\'est pas valide.', 'This email address is not valid.', 'عنوان البريد غير صالح.');
  if (code.includes('TOO_MANY') || err?.status === 429) return L('Trop d\'essais. Réessayez dans une minute.', 'Too many attempts. Try again in a minute.', 'محاولات كثيرة. أعد المحاولة بعد دقيقة.');
  if (err?.message === 'Failed to fetch' || err?.name === 'TypeError') return L('Pas de connexion. Vérifiez internet et réessayez.', 'No connection. Check the internet and try again.', 'لا يوجد اتصال. تحقق من الإنترنت وأعد المحاولة.');
  return L('Ça n\'a pas marché. Réessayez.', 'That did not work. Try again.', 'لم ينجح ذلك. أعد المحاولة.');
}

function GoogleButton({ label }) {
  const { signInWithGoogle } = useAkira();
  const [busy, setBusy] = useState(false);
  return (
    <button type="button" className="sbtn sbtn--ghost au-google" disabled={busy} onClick={async () => { setBusy(true); try { await signInWithGoogle(); } catch { setBusy(false); } }}>
      <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
      <span>{label}</span>
    </button>
  );
}

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const { user, setUser, setIsAdmin, signInLive, signOutLive, session } = useAkira();
  const [L] = useL();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await signInLive({ email: email.trim(), password });
      navigate('/dashboard');
    } catch (err) {
      setError(authMessage(err, L));
      setBusy(false);
    }
  };
  const handleDemoMerchant = () => { setIsAdmin(false); setUser({ ...DEMO_USER, email: 'amine@dzairtech.dz' }); navigate('/dashboard'); };
  const handleDemoAdmin = () => { setIsAdmin(true); navigate('/admin'); };

  return (
    <AuthShell
      title={L(['Bon retour', 'parmi nous.'], ['Welcome', 'back.'], ['مرحباً', 'بعودتك.'])}
      sub={L('Connectez-vous à votre espace marchand.', 'Sign in to your merchant workspace.', 'سجّل الدخول إلى مساحتك.')}
      foot={<>{L('Pas encore de compte ?', 'No account yet?', 'ليس لديك حساب؟')} <Link to="/register" className="slink">{L('Créer un compte', 'Create an account', 'أنشئ حساباً')}</Link></>}
    >
      {session.status === 'expired' && <p className="au-note" role="status">{L('Votre session a expiré. Reconnectez-vous pour continuer.', 'Your session ended. Sign in again to continue.', 'انتهت جلستك. سجّل الدخول من جديد.')}</p>}
      <form className="au-fields" onSubmit={handleLogin}>
        <Field id="li-mail" label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" dir="ltr" />
        <Field id="li-pass" label={L('Mot de passe', 'Password', 'كلمة المرور')} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" dir="ltr" />
        <Link to="/forgot-password" className="au-forgot">{L('Mot de passe oublié ?', 'Forgot password?', 'نسيت كلمة المرور؟')}</Link>
        {error && <p className="au-error" role="alert">{error}</p>}
        <button type="submit" className="sbtn" data-cursor="link" disabled={busy} aria-busy={busy}><span>{busy ? L('Connexion…', 'Signing in…', 'جارٍ الدخول…') : L('Se connecter', 'Sign in', 'تسجيل الدخول')}</span><i><Arrow /></i></button>
        <GoogleButton label={L('Continuer avec Google', 'Continue with Google', 'المتابعة عبر Google')} />
      </form>
      {session.status === 'live' ? (
        <div className="au-session">
          <span>{L(`Connecté : ${user.email}`, `Signed in as ${user.email}`, `متصل باسم ${user.email}`)}</span>
          <div className="au-demos">
            <button type="button" className="sbtn" onClick={() => navigate('/dashboard')}><span>{L('Ouvrir mon espace', 'Open my workspace', 'افتح مساحتي')}</span><i><Arrow /></i></button>
            <button type="button" className="sbtn sbtn--ghost" onClick={signOutLive}>{L('Se déconnecter', 'Sign out', 'تسجيل الخروج')}</button>
          </div>
        </div>
      ) : (<>
      <div className="au-sep"><span>{L('ou essayez la démo', 'or try the demo', 'أو جرّب العرض')}</span></div>
      <div className="au-demos">
        <button type="button" className="sbtn sbtn--ghost" onClick={handleDemoMerchant}>{L('Démo marchand', 'Merchant demo', 'عرض التاجر')}</button>
        <button type="button" className="sbtn sbtn--ghost" onClick={handleDemoAdmin}>{L('Console admin', 'Admin console', 'لوحة الإدارة')}</button>
      </div>
      </>)}
    </AuthShell>
  );
}

export function RegisterPage() {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const { signUpLive } = useAkira();
  const [L] = useL();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\s+/g, '');
    if (cleanPhone && !/^0[5-7]\d{8}$/.test(cleanPhone)) {
      setError(L('Le téléphone doit faire 10 chiffres et commencer par 05, 06 ou 07.', 'The phone needs 10 digits starting with 05, 06 or 07.', 'يجب أن يتكون الهاتف من 10 أرقام ويبدأ بـ 05 أو 06 أو 07.'));
      return;
    }
    setBusy(true);
    setError('');
    try {
      await signUpLive({ name: name.trim(), businessName: businessName.trim(), email: email.trim(), phone: cleanPhone, password });
      navigate('/dashboard');
    } catch (err) {
      setError(authMessage(err, L));
      setBusy(false);
    }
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
        <Field id="re-pass" label={L('Mot de passe (8 caractères min.)', 'Password (8 characters min.)', 'كلمة المرور (8 أحرف على الأقل)')} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="new-password" dir="ltr" />
        {error && <p className="au-error" role="alert">{error}</p>}
        <button type="submit" className="sbtn" data-cursor="link" disabled={busy} aria-busy={busy}><span>{busy ? L('Création…', 'Creating…', 'جارٍ الإنشاء…') : L('Créer mon compte', 'Create my account', 'أنشئ حسابي')}</span><i><Arrow /></i></button>
        <GoogleButton label={L('S\'inscrire avec Google', 'Sign up with Google', 'التسجيل عبر Google')} />
        <p className="au-legal">{L('En créant un compte, vous acceptez les', 'By creating an account you accept the', 'بإنشاء حساب، توافق على')} <Link to="/terms" className="slink">{L('conditions', 'terms', 'الشروط')}</Link>.</p>
      </form>
    </AuthShell>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [L] = useL();
  const send = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const auth = await import('../../lib/auth');
      await auth.requestPasswordReset(email.trim(), `${window.location.origin}/reset-password`);
    } catch { /* same answer either way: never reveal whether an account exists */ }
    setSent(true);
    setBusy(false);
  };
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
        <form className="au-fields" onSubmit={send}>
          <Field id="fp-mail" label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" dir="ltr" />
          <button type="submit" className="sbtn" data-cursor="link" disabled={busy}><span>{L('Envoyer le lien', 'Send the link', 'أرسل الرابط')}</span><i><Arrow /></i></button>
        </form>
      )}
    </AuthShell>
  );
}

export function ResetPasswordPage() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const [password, setPassword] = useState('');
  const [state, setState] = useState(token ? 'form' : 'invalid');
  const [L] = useL();
  const save = async (e) => {
    e.preventDefault();
    setState('busy');
    try {
      const { authClient } = await import('../../lib/auth');
      const res = await authClient.resetPassword({ newPassword: password, token });
      setState(res?.error ? 'invalid' : 'done');
    } catch { setState('invalid'); }
  };
  return (
    <AuthShell
      title={L(['Nouveau', 'mot de passe.'], ['New', 'password.'], ['كلمة مرور', 'جديدة.'])}
      shot="calls"
      foot={<Link to="/login" className="slink">{L('Retour à la connexion', 'Back to sign in', 'العودة لتسجيل الدخول')}</Link>}
    >
      {state === 'done' && <p className="smodal-ok" role="status">{L('C\'est fait. Connectez-vous avec le nouveau mot de passe.', 'Done. Sign in with the new password.', 'تم. سجّل الدخول بكلمة المرور الجديدة.')}</p>}
      {state === 'invalid' && <p className="au-error" role="alert">{L('Ce lien n\'est plus valable. Demandez-en un nouveau.', 'This link no longer works. Ask for a new one.', 'هذا الرابط لم يعد صالحاً. اطلب رابطاً جديداً.')} <Link to="/forgot-password" className="slink">{L('Nouveau lien', 'New link', 'رابط جديد')}</Link></p>}
      {(state === 'form' || state === 'busy') && (
        <form className="au-fields" onSubmit={save}>
          <Field id="rp-pass" label={L('Nouveau mot de passe (8 caractères min.)', 'New password (8 characters min.)', 'كلمة المرور الجديدة (8 أحرف على الأقل)')} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="new-password" dir="ltr" />
          <button type="submit" className="sbtn" data-cursor="link" disabled={state === 'busy'}><span>{L('Enregistrer', 'Save', 'حفظ')}</span><i><Arrow /></i></button>
        </form>
      )}
    </AuthShell>
  );
}
