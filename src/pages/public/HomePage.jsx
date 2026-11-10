import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Plus } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { getLanding } from '../../data/landingContent';
import { getFaqs } from '../../data/homeData';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/motion';
import ScrollFilm, { FILM_FRAMES } from '../../components/landing/ScrollFilm';
import Simulator from '../../components/landing/Simulator';

export default function HomePage() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const c = getLanding(language);
  const faqs = getFaqs(isAr, language === 'en');
  const [openFaq, setOpenFaq] = useState(0);
  const root = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      // the statement is read at the pace of the scroll (narrative)
      gsap.fromTo('.lp-statement span', { opacity: 0.26 }, {
        opacity: 1, stagger: 0.08, ease: 'none',
        scrollTrigger: { trigger: '.lp-statement', start: 'top 80%', end: 'bottom 55%', scrub: true },
      });

      // product tour: each sheet settles back as the next one slides over it (sticky stack)
      const cards = gsap.utils.toArray('.lp-card');
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.95, filter: 'brightness(0.78)', ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true },
        });
      });

      // blocks rise into place once; they are never hidden while waiting
      ScrollTrigger.batch('[data-rise]', {
        start: 'top 92%',
        once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 28 }, { y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07, overwrite: true }),
      });

      ScrollTrigger.refresh();
    }, root);
    return () => ctx.revert();
  }, [language]);

  const shotAlt = (t) => (isAr ? `لقطة من تطبيق أكيرا: ${t}` : language === 'en' ? `Akira app screenshot: ${t}` : `Capture de l'application Akira : ${t}`);

  return (
    <div className="lp" ref={root}>
      <ScrollFilm c={c} />

      <div className="lp-marquee" dir="ltr" aria-hidden="true">
        <div>
          {[0, 1].map((k) => (
            <span key={k}>
              {ALGERIA_WILAYAS.map((w) => <b key={w.code}><i>{w.code}</i>{w.name}</b>)}
            </span>
          ))}
        </div>
      </div>

      <section className="lp-statement-wrap">
        <p className="lp-statement">
          {c.statement.split(' ').map((w, i) => <span key={i}>{w} </span>)}
        </p>
      </section>

      <section className="lp-tour" id="produit">
        <h2 className="lp-h2">{c.tourTitle}</h2>
        <div className="lp-stack">
          {c.tour.map((t, i) => (
            <article className="lp-card" key={t.img} style={{ '--i': i }}>
              <div className="lp-card-txt">
                <h3>{t.t}</h3>
                <p>{t.d}</p>
              </div>
              <Link to={t.to} className="lp-card-shot" aria-label={t.t}>
                <img src={`/shots/${t.img}.jpg`} alt={shotAlt(t.t)} width="1600" height="1000" loading="lazy" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="lp-section lp-simsec">
        <h2 className="lp-h2">{c.simTitle}</h2>
        <p className="lp-lede">{c.simSub}</p>
        <div data-rise>
          <Simulator c={c} isAr={isAr} />
        </div>
      </section>

      <section className="lp-section lp-pricing">
        <h2 className="lp-h2">{c.pricingTitle}</h2>
        <p className="lp-lede">{c.pricingSub}</p>
        <div className="lp-rows">
          {c.plans.map((p, i) => (
            <div className={`lp-row${i === 1 ? ' is-featured' : ''}`} key={p.name} data-rise>
              <div className="lp-row-name">
                <h3>{p.name}</h3>
                {i === 1 && <span>{c.popular}</span>}
              </div>
              <div className="lp-row-price" dir="ltr">{p.price}<i>{c.perMonth}</i></div>
              <p className="lp-row-what"><b dir="ltr">{p.orders}</b> {c.ordersMo}. {p.f}</p>
              {i === 1
                ? <Link to="/register" className="ak-btn ak-btn--sm">{c.cta.start}</Link>
                : <Link to="/register" className="lp-link">{c.cta.start}<ArrowRight size={16} /></Link>}
            </div>
          ))}
        </div>
        <Link to="/pricing" className="lp-link lp-link--quiet">{c.cta.plans}<ArrowRight size={16} /></Link>
      </section>

      <section className="lp-section lp-faq">
        <h2 className="lp-h2">{c.faqTitle}</h2>
        <div className="lp-faq-list">
          {faqs.map((f, i) => (
            <div className={`lp-faq-item${openFaq === i ? ' is-open' : ''}`} key={f.q}>
              <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                <span>{f.q}</span>
                <Plus size={20} strokeWidth={1.5} />
              </button>
              <div className="lp-faq-a"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-close">
        <img src={`/film/f${String(FILM_FRAMES).padStart(3, '0')}.webp`} alt="" loading="lazy" />
        <div className="lp-close-inner">
          <h2>{c.closeTitle[0]}<br />{c.closeTitle[1]}</h2>
          <p>{c.closeSub}</p>
          <Link to="/register" className="ak-btn lp-cta-close">{c.cta.start}<ArrowUpRight size={18} /></Link>
        </div>
      </section>
    </div>
  );
}
