import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Check, Copy, Save, Eye, EyeOff } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { PageHeader, Panel, Tabs, Toggle, pick } from '../../components/ui/kit';

const SECTIONS = ['business', 'notifications', 'api', 'security'];

export default function SettingsPages() {
  const { user, setUser, language, isLive } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const { section } = useParams();
  const navigate = useNavigate();
  const tab = SECTIONS.includes(section) ? section : 'business';
  const go = (id) => navigate(id === 'business' ? '/dashboard/settings' : `/dashboard/settings/${id}`);

  // A real account starts blank; the demo keeps its sample company details.
  const legal = user.legal || (isLive ? {} : { rc: '16/00-1928491B24', nif: '002416091823901', address: 'Cité 8 Mai 1945, Bab Ezzouar, Alger' });
  const [biz, setBiz] = useState({ businessName: user.businessName, name: user.name, email: user.email, phone: user.phone || '', rc: legal.rc || '', nif: legal.nif || '', address: legal.address || '' });
  const [notif, setNotif] = useState({ risky: true, returns: true, digest: true, stock: true, wa: false });
  const [sec, setSec] = useState({ twofa: true, alerts: true });
  const [hook, setHook] = useState('https://mon-serveur.dz/api/akira-webhook');
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  useEffect(() => { setSaved(false); }, [tab]);

  const key = 'akira_live_sec_8921098492019482';
  const set = (k) => (e) => setBiz({ ...biz, [k]: e.target.value });
  const saveBiz = (e) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev, businessName: biz.businessName, name: biz.name, phone: biz.phone.replace(/\s+/g, ''),
      ...(isLive ? {} : { email: biz.email }), // a real account's e-mail is its sign-in, changed elsewhere
      legal: { rc: biz.rc.trim(), nif: biz.nif.trim(), address: biz.address.trim() },
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };
  const copy = () => { navigator.clipboard?.writeText(key).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="ui-page">
      <PageHeader title={L('Paramètres', 'Settings', 'الإعدادات')} sub={L('Votre entreprise, vos alertes, vos accès techniques.', 'Your business, your alerts, your technical access.', 'مؤسستك، تنبيهاتك، ووصولك التقني.')}>
        <Tabs value={tab} onChange={go} items={[
          { id: 'business', label: L('Entreprise', 'Business', 'المؤسسة') },
          { id: 'notifications', label: L('Notifications', 'Notifications', 'الإشعارات') },
          { id: 'api', label: L('API et webhooks', 'API and webhooks', 'API والويب هوك') },
          { id: 'security', label: L('Sécurité', 'Security', 'الأمان') },
        ]} />
      </PageHeader>

      {tab === 'business' && (
        <Panel title={L('Informations de l\'entreprise', 'Business details', 'معلومات المؤسسة')} sub={L('Elles apparaissent sur vos bordereaux et vos factures.', 'They appear on your labels and invoices.', 'تظهر على البوالص والفواتير.')}>
          <form className="st-form" onSubmit={saveBiz}>
            <div className="pd-row">
              <label className="ui-field">{L('Nom de la boutique', 'Store name', 'اسم المتجر')}<span className="ui-input"><input value={biz.businessName} onChange={set('businessName')} required /></span></label>
              <label className="ui-field">{L('Responsable', 'Owner', 'المسؤول')}<span className="ui-input"><input value={biz.name} onChange={set('name')} /></span></label>
            </div>
            <div className="pd-row">
              <label className="ui-field">E-mail<span className="ui-input"><input type="email" value={biz.email} onChange={set('email')} dir="ltr" readOnly={isLive} title={isLive ? L('C\'est votre identifiant de connexion.', 'This is your sign-in.', 'هذا معرّف دخولك.') : undefined} /></span></label>
              <label className="ui-field">{L('Téléphone', 'Phone', 'الهاتف')}<span className="ui-input"><input value={biz.phone} onChange={set('phone')} dir="ltr" /></span></label>
            </div>
            <label className="ui-field">{L('Adresse d\'expédition', 'Shipping address', 'عنوان الشحن')}<span className="ui-input"><input value={biz.address} onChange={set('address')} /></span></label>
            <div className="pd-row">
              <label className="ui-field">{L('Registre du commerce (RC)', 'Trade register (RC)', 'السجل التجاري')}<span className="ui-input"><input value={biz.rc} onChange={set('rc')} dir="ltr" /></span></label>
              <label className="ui-field">NIF<span className="ui-input"><input value={biz.nif} onChange={set('nif')} dir="ltr" /></span></label>
            </div>
            <div><button type="submit" className="ui-btn ui-btn--primary">{saved ? <><Check size={15} />{L('Enregistré', 'Saved', 'تم الحفظ')}</> : <><Save size={15} />{L('Enregistrer', 'Save', 'حفظ')}</>}</button></div>
          </form>
        </Panel>
      )}

      {tab === 'notifications' && (
        <Panel title={L('Ce qui vous est signalé', 'What you are told about', 'ما يتم إبلاغك به')}>
          <Toggle checked={notif.risky} onChange={(v) => setNotif({ ...notif, risky: v })} label={L('Commande à risque', 'Risky order', 'طلبية خطرة')} hint={L('Score anti-retour sous 50 ou numéro déjà retourné.', 'Anti-return score under 50 or a number that returned before.', 'تقييم أقل من 50 أو رقم أرجع سابقاً.')} />
          <Toggle checked={notif.returns} onChange={(v) => setNotif({ ...notif, returns: v })} label={L('Colis retourné', 'Parcel returned', 'طرد مرتجع')} hint={L('Dès que le transporteur déclare un retour.', 'As soon as the courier reports a return.', 'فور إبلاغ شركة التوصيل بمرتجع.')} />
          <Toggle checked={notif.stock} onChange={(v) => setNotif({ ...notif, stock: v })} label={L('Stock bas', 'Low stock', 'مخزون منخفض')} hint={L('Quand un produit passe sous son seuil.', 'When a product goes below its threshold.', 'عندما ينزل منتج تحت حدّه.')} />
          <Toggle checked={notif.digest} onChange={(v) => setNotif({ ...notif, digest: v })} label={L('Résumé du matin', 'Morning summary', 'ملخص الصباح')} hint={L('Chaque jour à 8 h : commandes, appels à passer, encaissements.', 'Every day at 8 am: orders, calls to make, cash collected.', 'كل يوم على 8 صباحاً: الطلبيات، المكالمات، التحصيل.')} />
          <Toggle checked={notif.wa} onChange={(v) => setNotif({ ...notif, wa: v })} label={L('Aussi sur WhatsApp', 'Also on WhatsApp', 'أيضاً على واتساب')} hint={L('Recevez ces alertes sur votre numéro.', 'Get these alerts on your number.', 'استقبل هذه التنبيهات على رقمك.')} />
        </Panel>
      )}

      {tab === 'api' && (
        <div className="ui-grid-2b">
          <Panel title={L('Clé API', 'API key', 'مفتاح API')} sub={L('Pour connecter votre site, votre ERP ou Zapier. Ne la partagez pas.', 'To connect your site, your ERP or Zapier. Do not share it.', 'لربط موقعك أو نظامك أو Zapier. لا تشاركه.')}>
            {isLive ? (
              <p className="fi-note">{L('Les clés API arrivent bientôt. Écrivez-nous si vous avez besoin de connecter un outil dès maintenant.', 'API keys are coming soon. Write to us if you need to connect a tool now.', 'مفاتيح API قادمة قريباً. راسلنا إذا احتجت ربط أداة الآن.')}</p>
            ) : (
            <div className="st-key">
              <span className="ui-mono" dir="ltr">{showKey ? key : `${key.slice(0, 14)}••••••••••••${key.slice(-4)}`}</span>
              <button type="button" className="ui-icon-btn" onClick={() => setShowKey(!showKey)} aria-label={showKey ? L('Masquer', 'Hide', 'إخفاء') : L('Afficher', 'Show', 'إظهار')}>{showKey ? <EyeOff size={15} /> : <Eye size={15} />}</button>
              <button type="button" className="ui-btn" onClick={copy}>{copied ? <><Check size={15} />{L('Copiée', 'Copied', 'نُسخ')}</> : <><Copy size={15} />{L('Copier', 'Copy', 'نسخ')}</>}</button>
            </div>
            )}
          </Panel>
          <Panel title="Webhook" sub={L('Akira appelle cette adresse à chaque changement de statut.', 'Akira calls this address on every status change.', 'يستدعي أكيرا هذا العنوان عند كل تغيير حالة.')}>
            <label className="ui-field">URL<span className="ui-input"><input value={hook} onChange={(e) => setHook(e.target.value)} dir="ltr" /></span></label>
            <div className="st-events">
              {['order.created', 'order.confirmed', 'order.shipped', 'order.delivered', 'order.returned'].map((ev) => <span key={ev} className="ui-mono">{ev}</span>)}
            </div>
          </Panel>
        </div>
      )}

      {tab === 'security' && (
        <div className="ui-grid-2b">
          <Panel title={L('Connexion', 'Sign-in', 'تسجيل الدخول')}>
            <Toggle checked={sec.twofa} onChange={(v) => setSec({ ...sec, twofa: v })} label={L('Double authentification', 'Two-step sign-in', 'التحقق بخطوتين')} hint={L('Un code par SMS à chaque nouvel appareil.', 'A code by SMS on every new device.', 'رمز عبر SMS عند كل جهاز جديد.')} />
            <Toggle checked={sec.alerts} onChange={(v) => setSec({ ...sec, alerts: v })} label={L('Alerte de connexion', 'Sign-in alert', 'تنبيه الدخول')} hint={L('Un e-mail quand quelqu\'un se connecte depuis un nouvel endroit.', 'An email when someone signs in from a new place.', 'بريد عند الدخول من مكان جديد.')} />
            <div style={{ marginTop: 14 }}><button type="button" className="ui-btn">{L('Changer le mot de passe', 'Change password', 'تغيير كلمة المرور')}</button></div>
          </Panel>
          <Panel flush title={L('Appareils connectés', 'Signed-in devices', 'الأجهزة المتصلة')}>
            <div className="tm-list">
              {[['MacBook · Chrome', L('Alger', 'Algiers', 'الجزائر'), L('maintenant', 'now', 'الآن'), true], ['iPhone · Safari', L('Alger', 'Algiers', 'الجزائر'), L('il y a 2 h', '2 h ago', 'قبل ساعتين'), false], ['Windows · Edge', 'Blida', L('hier', 'yesterday', 'أمس'), false]].map(([d, where, when, cur]) => (
                <div key={d} className="tm-row st-dev">
                  <span className="ui-cell"><b>{d}</b><small>{where} · {when}</small></span>
                  {cur ? <span className="ui-status is-ok"><i />{L('Cet appareil', 'This device', 'هذا الجهاز')}</span> : <button type="button" className="ui-btn ui-btn--quiet ui-btn--danger">{L('Déconnecter', 'Sign out', 'خروج')}</button>}
                </div>
              ))}
            </div>
          </Panel>
        </div>
      )}
    </div>
  );
}
