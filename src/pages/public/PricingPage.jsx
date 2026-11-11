import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';
import { PRICING as P, pick } from '../../data/siteContent';
import { PageHero, SectionHead, Spot, Reveal, CtaBand } from '../../site/page';
import { Magnetic } from '../../site/experience';
import { Arrow } from '../../components/common/Header';

const fmt = (n) => Number(n).toLocaleString('fr-FR').replace(/ | /g, ' ');

function Modal({ open, onClose, title, children, closeLabel }) {
  if (!open) return null;
  return (
    <div className="smodal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="smodal-box">
        <div className="smodal-head"><h3>{title}</h3><button type="button" onClick={onClose} aria-label={closeLabel}>×</button></div>
        {children}
      </div>
    </div>
  );
}

export default function PricingPage() {
  const { user, upgradePlan, language: lang } = useAkira();
  const t = (o) => pick(o, lang);
  const navigate = useNavigate();
  const [annual, setAnnual] = useState(false);
  const [payPlan, setPayPlan] = useState(null);
  const [method, setMethod] = useState('edahabia');
  const [paid, setPaid] = useState(false);
  const [entOpen, setEntOpen] = useState(false);
  const [entSent, setEntSent] = useState(false);
  const [openQ, setOpenQ] = useState(0);

  const plans = SUBSCRIPTION_PLANS.filter((p) => ['starter', 'pro', 'business'].includes(p.id));
  const choose = (plan) => {
    if (!user) { navigate('/register'); return; }
    setPayPlan(plan); setPaid(false);
  };
  const pay = () => {
    upgradePlan(payPlan.id, annual ? 'annual' : 'monthly');
    setPaid(true);
    setTimeout(() => { setPayPlan(null); navigate('/dashboard/billing'); }, 1400);
  };

  return (
    <div className="pg-site">
      <PageHero
        kicker={t(P.kicker)} title={t(P.title)} sub={t(P.sub)} lang={lang} compact
        aside={(
          <div className="bill-wrap">
            <div className={`bill-switch${annual ? ' is-annual' : ''}`} role="group" aria-label={`${t(P.monthly)} / ${t(P.yearly)}`}>
              <button type="button" className={!annual ? 'is-on' : ''} aria-pressed={!annual} onClick={() => setAnnual(false)}>{t(P.monthly)}</button>
              <button type="button" className={annual ? 'is-on' : ''} aria-pressed={annual} onClick={() => setAnnual(true)}>{t(P.yearly)}</button>
              <i />
            </div>
            <em className="bill-save">{t(P.save)}</em>
          </div>
        )}
      />

      <section className="sw pr-plans">
        <div className="grid3">
          {plans.map((plan, i) => {
            const hot = plan.id === 'pro';
            const price = annual ? Math.round(plan.priceAnnual / 12) : plan.priceMonthly;
            const copy = P.plans[plan.id];
            return (
              <Reveal key={plan.id} delay={i * 90}>
                <Spot className={`pr-card${hot ? ' is-hot' : ''}`}>
                  <div className="pr-top"><h2>{plan.name}</h2>{hot && <em>{t(P.popular)}</em>}</div>
                  <p className="muted2">{t(copy.who)}</p>
                  <div className="pr-price"><b dir="ltr" key={price}>{fmt(price)}</b><span>{t(P.perMonth)}</span></div>
                  <p className="pr-note muted3">{annual ? `${t(P.billedYear)} ${fmt(plan.priceAnnual)} ${t(P.perYear)}` : `${fmt(plan.orderLimit)} ${t(P.orders)}`}</p>
                  <button type="button" className={`sbtn${hot ? '' : ' sbtn--ghost'}`} onClick={() => choose(plan)} data-cursor="link">
                    <span>{user ? `${t(P.choose)} ${plan.name}` : t(P.start)}</span>{hot && <i><Arrow /></i>}
                  </button>
                  <ul className="dot-list">{t(copy.f).map((x) => <li key={x}>{x}</li>)}</ul>
                </Spot>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="pr-ent">
          <div><h3>{t(P.entTitle)}</h3><p className="muted2">{t(P.entText)}</p></div>
          <button type="button" className="sbtn sbtn--ghost" onClick={() => { setEntOpen(true); setEntSent(false); }} data-cursor="link">{t(P.entCta)}</button>
        </Reveal>
      </section>

      <section className="sw">
        <SectionHead label={t(P.compareLabel)} title={t(P.compareTitle)} lang={lang} />
        <Reveal className="pr-table-wrap">
          <table className="pr-table">
            <thead><tr><th />{plans.map((p) => <th key={p.id} className={p.id === 'pro' ? 'is-hot' : ''}>{p.name}</th>)}</tr></thead>
            <tbody>
              {P.rows.map(([label, ...vals]) => (
                <tr key={t(label)}>
                  <td>{t(label)}</td>
                  {vals.map((v, k) => (
                    <td key={k} className={k === 1 ? 'is-hot' : ''}>
                      {v === true ? <span className="pr-yes" aria-label="✓" /> : v === false ? <span className="pr-no" aria-label="-" /> : <b dir="ltr">{v}</b>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      <section className="sw pr-faq">
        <SectionHead label={t(P.faqLabel)} title={t(P.faqTitle)} lang={lang} />
        <div className="fl-faq-list">
          {P.faq.map(([q, a], i) => (
            <div key={i} className={`fl-q${openQ === i ? ' is-open' : ''}`}>
              <button type="button" onClick={() => setOpenQ(openQ === i ? -1 : i)} aria-expanded={openQ === i} data-cursor="link"><span>{t(q)}</span><b aria-hidden="true">+</b></button>
              <div><p>{t(a)}</p></div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand title={lang === 'ar' ? ['ابدأ اليوم،', 'ادفع لاحقاً.'] : lang === 'en' ? ['Start today,', 'pay later.'] : ["Commencez aujourd'hui,", 'payez plus tard.']} sub={t(P.sub)} lang={lang}>
        <Magnetic><Link to="/register" className="sbtn" data-cursor="link"><span>{t(P.start)}</span><i><Arrow /></i></Link></Magnetic>
      </CtaBand>

      <Modal open={!!payPlan} onClose={() => setPayPlan(null)} title={t(P.pay.title)} closeLabel={t(P.pay.close)}>
        {payPlan && (paid ? <p className="smodal-ok">{t(P.pay.done)}</p> : (
          <>
            <div className="smodal-row"><span className="muted3">{t(P.pay.amount)}</span><b dir="ltr">{fmt(annual ? payPlan.priceAnnual : payPlan.priceMonthly)} DZD</b></div>
            <span className="muted3 smodal-label">{t(P.pay.method)}</span>
            <div className="smodal-methods">
              {['edahabia', 'cib'].map((m) => (
                <button key={m} type="button" className={method === m ? 'is-on' : ''} onClick={() => setMethod(m)}>{t(P.pay[m])}</button>
              ))}
            </div>
            <button type="button" className="sbtn" onClick={pay} style={{ width: '100%', justifyContent: 'space-between' }}><span>{t(P.pay.confirm)}</span><i><Arrow /></i></button>
            <p className="muted3 smodal-note">{t(P.pay.demo)}</p>
          </>
        ))}
      </Modal>

      <Modal open={entOpen} onClose={() => setEntOpen(false)} title={t(P.ent.title)} closeLabel={t(P.pay.close)}>
        {entSent ? <p className="smodal-ok">{t(P.ent.sent)}</p> : (
          <form className="smodal-form" onSubmit={(e) => { e.preventDefault(); setEntSent(true); }}>
            <div className="sfield"><label htmlFor="ent-co">{t(P.ent.company)}</label><input id="ent-co" required autoComplete="organization" /></div>
            <div className="sfield"><label htmlFor="ent-mail">{t(P.ent.email)}</label><input id="ent-mail" type="email" required autoComplete="email" /></div>
            <div className="sfield"><label htmlFor="ent-vol">{t(P.ent.volume)}</label><input id="ent-vol" inputMode="numeric" placeholder="25 000" /></div>
            <button type="submit" className="sbtn" style={{ justifyContent: 'space-between' }}><span>{t(P.ent.send)}</span><i><Arrow /></i></button>
          </form>
        )}
      </Modal>
    </div>
  );
}
