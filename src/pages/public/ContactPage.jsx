import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { CONTACT as C, pick } from '../../data/siteContent';
import { PageHero, Spot, Reveal } from '../../site/page';
import { Arrow } from '../../components/common/Header';

export default function ContactPage() {
  const { language: lang } = useAkira();
  const t = (o) => pick(o, lang);
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'sales', message: '' });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <div className="pg-site">
      <PageHero kicker={t(C.kicker)} title={t(C.title)} sub={t(C.sub)} lang={lang} compact />
      <section className="sw">
        <div className="ct-grid">
          <Reveal>
            <Spot>
              {sent ? (
                <div className="ct-ok" role="status">
                  <h2>{t(C.sent)}</h2>
                  <button type="button" className="sbtn sbtn--ghost" onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', topic: 'sales', message: '' }); }}>{t(C.again)}</button>
                </div>
              ) : (
                <form className="ct-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                  <div className="row2">
                    <div className="sfield"><label htmlFor="c-name">{t(C.name)}</label><input id="c-name" value={form.name} onChange={set('name')} required autoComplete="name" /></div>
                    <div className="sfield"><label htmlFor="c-mail">{t(C.email)}</label><input id="c-mail" type="email" value={form.email} onChange={set('email')} required autoComplete="email" /></div>
                  </div>
                  <div className="row2">
                    <div className="sfield"><label htmlFor="c-phone">{t(C.phone)}</label><input id="c-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" dir="ltr" /></div>
                    <div className="sfield"><label htmlFor="c-topic">{t(C.topic)}</label>
                      <select id="c-topic" value={form.topic} onChange={set('topic')}>{C.topics.map(([v, l]) => <option key={v} value={v}>{t(l)}</option>)}</select>
                    </div>
                  </div>
                  <div className="sfield"><label htmlFor="c-msg">{t(C.message)}</label><textarea id="c-msg" value={form.message} onChange={set('message')} required /></div>
                  <button type="submit" className="sbtn" data-cursor="link"><span>{t(C.send)}</span><i><Arrow /></i></button>
                </form>
              )}
            </Spot>
          </Reveal>
          <div className="ct-side">
            <Reveal delay={80}><Spot><span>E-mail</span><a href={`mailto:${C.mail}`}><b>{C.mail}</b></a></Spot></Reveal>
            <Reveal delay={160}><Spot><span>{t(C.where)}</span><b>{t(C.address)}</b><p className="muted2" style={{ margin: 0 }}>{t(C.hours)}</p></Spot></Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
