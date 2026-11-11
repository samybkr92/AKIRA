import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { FEATURES as F, pick } from '../../data/siteContent';
import { PageHero, SectionHead, Spot, Reveal, CtaBand } from '../../site/page';
import { Magnetic } from '../../site/experience';
import { Arrow } from '../../components/common/Header';
import { shot } from '../../site/shots';

export default function FeaturesPage() {
  const { language: lang } = useAkira();
  const t = (o) => pick(o, lang);
  const [active, setActive] = useState(0);
  const items = useRef([]);
  const frame = useRef(null);

  // the screen on the right follows the feature you are reading
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.i)); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const tilt = (e) => {
    const el = frame.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${(lang === 'ar' ? 9 : -9) + x * 8}deg`);
    el.style.setProperty('--rx', `${5 - y * 6}deg`);
  };

  return (
    <div className="pg-site">
      <PageHero kicker={t(F.kicker)} title={t(F.title)} sub={t(F.sub)} lang={lang}>
        <Magnetic><Link to="/register" className="sbtn" data-cursor="link"><span>{t(F.cta)}</span><i><Arrow /></i></Link></Magnetic>
        <Link to="/dashboard" className="sbtn sbtn--ghost" data-cursor="view" data-cursor-label="Demo">{t(F.demo)}</Link>
      </PageHero>

      <section className="sw fx" onPointerMove={tilt}>
        <div className="fx-grid">
          <div className="fx-list">
            {F.items.map((it, i) => (
              <article key={it.id} className={`fx-item${active === i ? ' is-on' : ''}`} data-i={i} ref={(el) => { items.current[i] = el; }}>
                <span className="fx-n">{String(i + 1).padStart(2, '0')} / {String(F.items.length).padStart(2, '0')}</span>
                <h2>{t(it.title)}</h2>
                <p>{t(it.line)}</p>
                <ul className="dot-list">{t(it.points).map((p) => <li key={p}>{p}</li>)}</ul>
                <img className="fx-mob" src={shot(it.img, lang)} alt={t(it.title)} loading="lazy" />
              </article>
            ))}
          </div>
          <div className="fx-media" aria-hidden="true">
            <div className="fx-frame" ref={frame}>
              {F.items.map((it, i) => <img key={it.id} src={shot(it.img, lang)} alt="" className={active === i ? 'is-on' : ''} loading={i < 2 ? 'eager' : 'lazy'} />)}
            </div>
            <span className="fx-count"><b>{String(active + 1).padStart(2, '0')}</b> / {String(F.items.length).padStart(2, '0')}</span>
          </div>
        </div>
      </section>

      <section className="sw fx-also">
        <SectionHead label={t(F.alsoLabel)} title={t(F.alsoTitle)} lang={lang} />
        <div className="grid3">
          {F.also.map(([title, text], i) => (
            <Reveal key={i} delay={i * 70}>
              <Spot className="is-lift"><span>{String(i + 1).padStart(2, '0')}</span><h3>{t(title)}</h3><p>{t(text)}</p></Spot>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title={t(F.ctaTitle)} sub={t(F.ctaSub)} lang={lang}>
        <Magnetic><Link to="/register" className="sbtn" data-cursor="link"><span>{t(F.cta)}</span><i><Arrow /></i></Link></Magnetic>
      </CtaBand>
    </div>
  );
}
