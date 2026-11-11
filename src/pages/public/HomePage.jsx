import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Plus } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { getLanding } from '../../data/landingContent';
import { getFaqs } from '../../data/homeData';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import { gsap, ScrollTrigger, prefersReducedMotion, useCountUp } from '../../lib/motion';
import HeroMap from '../../components/landing/HeroMap';
import ModuleVisual from '../../components/landing/ModuleVisual';
import Simulator from '../../components/landing/Simulator';

function Fact({ f }) {
  const [ref, shown] = useCountUp(f.v, { duration: 1400 });
  return (
    <div className="lp-fact" ref={ref} data-rise>
      <b dir="ltr">{shown}</b>
      <span>{f.l}</span>
    </div>
  );
}

export default function HomePage() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const c = getLanding(language);
  const faqs = getFaqs(isAr, language === 'en');
  const [openFaq, setOpenFaq] = useState(0);
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    // module fragments animate only while their card is on screen
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('is-live', e.isIntersecting)), { threshold: 0.35 });
    el.querySelectorAll('.lp-mod').forEach((m) => io.observe(m));

    if (prefersReducedMotion()) return () => io.disconnect();
    const ctx = gsap.context(() => {
      // the statement is read at the pace of the scroll
      gsap.fromTo('.lp-statement span', { opacity: 0.22 }, {
        opacity: 1, stagger: 0.08, ease: 'none',
        scrollTrigger: { trigger: '.lp-statement', start: 'top 80%', end: 'bottom 55%', scrub: true },
      });

      // module gallery: vertical scroll pans the track sideways (desktop)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const track = el.querySelector('.lp-mod-track');
        const dist = () => track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: {
            trigger: '.lp-modules', start: 'top top', end: () => `+=${dist()}`,
            pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: (s) => gsap.set('.lp-mod-bar i', { scaleX: s.progress }),
          },
        });
      });

      // product tour: each sheet settles back as the next one slides over it
      const cards = gsap.utils.toArray('.lp-card');
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.95, filter: 'brightness(0.72)', ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true },
        });
      });

      ScrollTrigger.batch('[data-rise]', {
        start: 'top 92%',
        once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 28 }, { y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07, overwrite: true }),
      });
      ScrollTrigger.refresh();
    }, el);
    return () => { io.disconnect(); ctx.revert(); };
  }, [language]);

  const shotAlt = (t) => (isAr ? `لقطة من تطبيق أكيرا: ${t}` : language === 'en' ? `Akira app screenshot: ${t}` : `Capture de l'application Akira : ${t}`);

  return (
    <div className="lp" ref={root}>
      <HeroMap c={c} isAr={isAr} />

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

      <section className="lp-modules" dir="ltr">
        <div className="lp-mod-track">
          <div className="lp-mod-intro" dir={isAr ? 'rtl' : 'ltr'}>
            <h2 className="lp-h2">{c.modulesTitle[0]}<br /><span className="is-hl">{c.modulesTitle[1]}</span></h2>
          </div>
          {c.modules.map((m, i) => (
            <article className="lp-mod" key={m.t} dir={isAr ? 'rtl' : 'ltr'}>
              <ModuleVisual index={i} />
              <div className="lp-mod-body">
                <h3>{m.t}</h3>
                <p>{m.d}</p>
                <ul>{m.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </article>
          ))}
          <div className="lp-mod-end" dir={isAr ? 'rtl' : 'ltr'}>
            <Link to="/features" className="lp-mod-link">
              <span>{c.cta.all}</span>
              <ArrowUpRight size={30} strokeWidth={1.75} />
            </Link>
          </div>
        </div>
        <div className="lp-mod-bar"><i /></div>
      </section>

      <section className="lp-facts">
        {c.facts.map((f) => <Fact f={f} key={f.l} />)}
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
                <img src={`/shots/${t.img}.webp`} alt={shotAlt(t.t)} width="1600" height="1000" loading="lazy" />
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
                <Plus size={20} strokeWidth={1.75} />
              </button>
              <div className="lp-faq-a"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-close">
        <img src="/hero-still.webp" alt="" loading="lazy" />
        <div className="lp-close-inner">
          <h2>{c.closeTitle[0]}<br /><span className="is-hl">{c.closeTitle[1]}</span></h2>
          <p>{c.closeSub}</p>
          <Link to="/register" className="ak-btn lp-cta-close">{c.cta.start}<ArrowUpRight size={18} /></Link>
        </div>
      </section>
    </div>
  );
}
