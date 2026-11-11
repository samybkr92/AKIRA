import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, Check, Minus } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { PageHeader, Panel, Drawer, pick } from '../../components/ui/kit';

export const ROLES = [
  { id: 'owner', name: ['Propriétaire', 'Owner', 'المالك'], match: /propri|owner/i },
  { id: 'logistics', name: ['Logistique', 'Logistics', 'اللوجستيك'], match: /logist/i },
  { id: 'confirm', name: ['Confirmation et WhatsApp', 'Confirmation and WhatsApp', 'التأكيد وواتساب'], match: /confirm|whatsapp/i },
  { id: 'viewer', name: ['Lecture seule', 'Read only', 'قراءة فقط'], match: /lecture|read/i },
];
const AREAS = [
  { id: 'orders', name: ['Commandes et appels', 'Orders and calls', 'الطلبيات والمكالمات'], roles: ['owner', 'confirm', 'viewer'] },
  { id: 'ship', name: ['Expéditions et bordereaux', 'Shipments and labels', 'الشحن والبوالص'], roles: ['owner', 'logistics'] },
  { id: 'stock', name: ['Stock et produits', 'Stock and products', 'المخزون والمنتجات'], roles: ['owner', 'logistics', 'viewer'] },
  { id: 'wa', name: ['WhatsApp et relances', 'WhatsApp and follow-ups', 'واتساب والمتابعات'], roles: ['owner', 'confirm'] },
  { id: 'money', name: ['Finances et abonnement', 'Finance and billing', 'المالية والاشتراك'], roles: ['owner'] },
];
export const roleOf = (r) => ROLES.find((x) => x.id === r || x.match.test(r || '')) || ROLES[3];

export default function TeamPage() {
  const { currentPlan, teamMembers, inviteTeamMember, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const li = language === 'ar' ? 2 : language === 'en' ? 1 : 0;
  const [inviting, setInviting] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'confirm' });

  const limit = currentPlan.teamMembersLimit || 1;
  const full = teamMembers.length >= limit;
  const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  const invite = (e) => {
    e.preventDefault();
    if (!form.email.trim() || full) return;
    inviteTeamMember({ name: form.name || form.email.split('@')[0], email: form.email, role: form.role });
    setForm({ name: '', email: '', role: 'confirm' });
    setInviting(false);
  };

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Équipe', 'Team', 'الفريق')}
        sub={L('Qui a accès à la boutique, et à quoi.', 'Who can access the store, and to what.', 'من يمكنه الدخول إلى المتجر، وإلى ماذا.')}
        actions={<button type="button" className="ui-btn ui-btn--primary" onClick={() => setInviting(true)}><UserPlus size={15} />{L('Inviter', 'Invite', 'دعوة')}</button>}
      />

      <div className="ui-grid-2b">
        <Panel flush title={L('Membres', 'Members', 'الأعضاء')} sub={L(`${teamMembers.length} sur ${limit} places de votre forfait ${currentPlan.name}`, `${teamMembers.length} of ${limit} seats on your ${currentPlan.name} plan`, `${teamMembers.length} من ${limit} مقاعد في باقة ${currentPlan.name}`)}>
          <div className="tm-seats"><i style={{ width: `${Math.min(1, teamMembers.length / limit) * 100}%` }} /></div>
          <div className="tm-list">
            {teamMembers.map((m) => {
              const r = roleOf(m.role);
              return (
                <div key={m.id} className="tm-row">
                  <span className="tm-av">{initials(m.name)}</span>
                  <span className="ui-cell"><b>{m.name}</b><small dir="ltr" style={{ textAlign: 'start' }}>{m.email}</small></span>
                  <span className={`tm-role is-${r.id}`}>{r.name[li]}</span>
                  <span className="ui-status is-ok"><i />{L('Actif', 'Active', 'نشط')}</span>
                </div>
              );
            })}
          </div>
        </Panel>

        <Panel title={L('Ce que chaque rôle peut faire', 'What each role can do', 'ما يمكن لكل دور فعله')}>
          <div className="ui-table-wrap">
            <table className="ui-table tm-matrix">
              <thead><tr><th />{ROLES.map((r) => <th key={r.id} className="is-num">{r.name[li]}</th>)}</tr></thead>
              <tbody>
                {AREAS.map((a) => (
                  <tr key={a.id} style={{ cursor: 'default' }}>
                    <td>{a.name[li]}</td>
                    {ROLES.map((r) => <td key={r.id} className="is-num">{a.roles.includes(r.id) ? <Check size={16} className="tm-yes" /> : <Minus size={16} className="tm-no" />}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <Drawer
        open={inviting}
        onClose={() => setInviting(false)}
        title={L('Inviter un membre', 'Invite a member', 'دعوة عضو')}
        sub={L('Il reçoit un lien par e-mail pour créer son accès.', 'They get an email link to set up their access.', 'يتلقى رابطاً بالبريد لإنشاء دخوله.')}
        footer={!full && <button type="submit" form="tm-form" className="ui-btn ui-btn--primary"><UserPlus size={15} />{L('Envoyer l\'invitation', 'Send invitation', 'إرسال الدعوة')}</button>}
      >
        {full ? (
          <div className="iv-note" style={{ gridTemplateColumns: '1fr' }}>
            <span>{L(`Votre forfait ${currentPlan.name} inclut ${limit} place(s). Passez au forfait supérieur pour ajouter des membres.`, `Your ${currentPlan.name} plan includes ${limit} seat(s). Move to a bigger plan to add members.`, `باقة ${currentPlan.name} تتضمن ${limit} مقعد. انتقل إلى باقة أكبر لإضافة أعضاء.`)}</span>
            <Link to="/dashboard/billing" className="ui-link">{L('Voir les forfaits', 'See plans', 'عرض الباقات')} →</Link>
          </div>
        ) : (
          <form id="tm-form" className="pd-form" onSubmit={invite}>
            <label className="ui-field">{L('Nom', 'Name', 'الاسم')}<span className="ui-input"><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></span></label>
            <label className="ui-field">E-mail<span className="ui-input"><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} dir="ltr" /></span></label>
            <label className="ui-field">{L('Rôle', 'Role', 'الدور')}<select className="ui-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>{ROLES.filter((r) => r.id !== 'owner').map((r) => <option key={r.id} value={r.id}>{r.name[li]}</option>)}</select></label>
          </form>
        )}
      </Drawer>
    </div>
  );
}
