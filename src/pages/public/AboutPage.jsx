import React from 'react';
import { Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ABOUT as A, pick } from '../../data/siteContent';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import { PageHero, SectionHead, Spot, Reveal, CtaBand, Manifesto, CountUp, Marquee } from '../../site/page';
import { Magnetic } from '../../site/experience';
import { Arrow } from '../../components/common/Header';

export default function AboutPage() {
  const { language: lang } = useAkira();
  const t = (o) => pick(o, lang);
  const names = ALGERIA_WILAYAS.map((w) => (lang === 'ar' ? w.ar : w.name));
  return (
    <div className="pg-site">
      <PageHero kicker={t(A.kicker)} title={t(A.title)} sub={t(A.sub)} lang={lang} />
      <section className="sw"><Manifesto text={t(A.manifesto)} /></section>
      <Marquee items={names} speed={140} />
      <section className="sw ab-values">
        <SectionHead label={t(A.valuesLabel)} title={t(A.valuesTitle)} lang={lang} />
        <div className="grid3">
          {A.values.map(([h, p], i) => (
            <Reveal key={i} delay={i * 90}>
              <Spot><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{t(h)}</h3><p>{t(p)}</p></div></Spot>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="sw">
        <SectionHead label={t(A.factsLabel)} title={t(A.factsTitle)} lang={lang} />
        <div className="ab-facts">
          {A.facts.map(([n, l]) => <div key={t(l)}><CountUp to={Number(n)} /><span>{t(l)}</span></div>)}
        </div>
      </section>
      <CtaBand title={t(A.ctaTitle)} lang={lang}>
        <Magnetic><Link to="/register" className="sbtn" data-cursor="link"><span>{lang === 'ar' ? 'جرّب مجاناً' : lang === 'en' ? 'Start free' : 'Essayer gratuitement'}</span><i><Arrow /></i></Link></Magnetic>
        <Link to="/contact" className="sbtn sbtn--ghost">{lang === 'ar' ? 'اتصل بنا' : lang === 'en' ? 'Contact us' : 'Nous contacter'}</Link>
      </CtaBand>
    </div>
  );
}
