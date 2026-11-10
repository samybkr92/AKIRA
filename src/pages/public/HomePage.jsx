import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus, Check } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { getLanding } from '../../data/landingContent';
import { getTestimonials, getFaqs } from '../../data/homeData';
import { gsap, ScrollTrigger, prefersReducedMotion, useCountUp } from '../../lib/motion';
import ScrollFilm from '../../components/landing/ScrollFilm';
import Simulator from '../../components/landing/Simulator';
import ModuleVisual from '../../components/landing/ModuleVisual';

function Lines({ lines, as: Tag = 'h2', className = '', accentLast = true }) {
  return (
    <Tag className={`lp-lines ${className}`}>
      {lines.map((l, i) => (
        <span className="lp-line" key={l}>
          <span className={accentLast && i === lines.length - 1 ? 'is-accent' : ''}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

function Stat({ s }) {
  const [ref, shown] = useCountUp(s.v, { decimals: s.dec || 0 });
  return (
    <div className="lp-stat" ref={ref} data-rise>
      <div className="lp-stat-v" dir="ltr">
        {s.prefix}{shown}<i>{s.suffix}</i>
      </div>
      <p>{s.l}</p>
    </div>
  );
}

export default function HomePage() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';
  const c = getLanding(language);
  const testimonials = getTestimonials(isAr, isEn);
  const faqs = getFaqs(isAr, isEn);
  const [openFaq, setOpenFaq] = useState(0);
  const root = useRef(null);
  const [booting, setBooting] = useState(() => {
    try { return !sessionStorage.getItem('ak_seen') && !prefersReducedMotion(); } catch { return false; }
  });

  /* Preloader → hero entrance (runs once) */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      if (booting) {
        const counter = { v: 0 };
        tl.to(counter, {
          v: 100, duration: 1.25, ease: 'power2.inOut',
          onUpdate: () => {
            const el = root.current?.querySelector('.lp-boot-n');
            if (el) el.textContent = String(Math.round(counter.v)).padStart(3, '0');
          },
        })
          .to('.lp-boot-bar i', { scaleX: 1, duration: 1.25, ease: 'power2.inOut' }, 0)
          .to('.lp-boot', {
            yPercent: -100, duration: 0.9, ease: 'expo.inOut',
            onComplete: () => { try { sessionStorage.setItem('ak_seen', '1'); } catch { /* ignore */ } setBooting(false); },
          });
      }
      tl.from('.lp-hero-title .lp-line > span', { yPercent: 115, duration: 1.2, stagger: 0.09 }, booting ? '-=0.45' : 0.1)
        .from('.lp-film-hero [data-in]', { y: 26, opacity: 0, duration: 1, stagger: 0.07 }, '-=0.85');
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Scroll choreography */
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      // manifesto: words light up with the scroll
      gsap.fromTo('.lp-manifesto-text span', { opacity: 0.13 }, {
        opacity: 1, stagger: 0.08, ease: 'none',
        scrollTrigger: { trigger: '.lp-manifesto-text', start: 'top 78%', end: 'bottom 48%', scrub: true },
      });

      // masked line reveals for every section title
      gsap.utils.toArray('.lp-lines:not(.lp-hero-title)').forEach((el) => {
        gsap.from(el.querySelectorAll('.lp-line > span'), {
          yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      ScrollTrigger.batch('[data-rise]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      });
      gsap.set('[data-rise]', { opacity: 0 });

      // horizontal gallery of modules (desktop)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const track = root.current.querySelector('.lp-mod-track');
        const dist = () => track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: {
            trigger: '.lp-modules', start: 'top top', end: () => `+=${dist()}`,
            pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: (s) => gsap.set('.lp-mod-bar i', { scaleX: s.progress }),
          },
        });
      });

      // product frame rises out of perspective
      gsap.fromTo('.lp-preview-frame', { rotateX: 40, scale: 0.8, y: 90, opacity: 0.4 }, {
        rotateX: 0, scale: 1, y: 0, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: '.lp-preview-stage', start: 'top 92%', end: 'top 18%', scrub: true },
      });

      // closing marquee tied to scroll direction
      gsap.to('.lp-cta-marquee div:nth-child(1)', { xPercent: -22, ease: 'none', scrollTrigger: { trigger: '.lp-cta', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('.lp-cta-marquee div:nth-child(2)', { xPercent: -22 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.lp-cta', start: 'top bottom', end: 'bottom top', scrub: true } });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, root);
    return () => ctx.revert();
  }, [language]);

  return (
    <div className="lp" ref={root}>
      {booting && (
        <div className="lp-boot" aria-hidden="true">
          <span className="lp-boot-word">Akira<i>.</i></span>
          <div className="lp-boot-foot">
            <span className="lp-boot-n">000</span>
            <div className="lp-boot-bar"><i /></div>
            <span>58 wilayas</span>
          </div>
        </div>
      )}

      {/* ───────────── HERO — scroll-scrubbed film ───────────── */}
      <ScrollFilm c={c} isAr={isAr} />

      {/* ───────────── MARQUEE ───────────── */}
      <div className="lp-marquee" dir="ltr" aria-hidden="true">
        <div>
          {[0, 1].map((k) => (
            <span key={k}>
              {['Yalidine', 'ZR Express', 'Maystro', 'Procolis', 'Chargily Pay', 'WhatsApp Business', 'Alger', 'Oran', 'Constantine', 'Sétif', 'Ouargla', 'Béchar'].map((n) => <b key={n}>{n}<i>✦</i></b>)}
            </span>
          ))}
        </div>
      </div>

      {/* ───────────── MANIFESTO ───────────── */}
      <section className="lp-manifesto">
        <span className="ak-kicker">{c.manifestoKicker}</span>
        <p className="lp-manifesto-text">
          {c.manifesto.split(' ').map((w, i) => <span key={i}>{w} </span>)}
        </p>
      </section>

      {/* ───────────── MODULES — horizontal ───────────── */}
      <section className="lp-modules" dir="ltr">
        <div className="lp-mod-track">
          <div className="lp-mod-intro" dir={isAr ? 'rtl' : 'ltr'}>
            <span className="ak-kicker">{c.modulesKicker}</span>
            <Lines lines={c.modulesTitle} />
          </div>
          {c.modules.map((m, i) => (
            <article className="lp-mod" key={m.n} dir={isAr ? 'rtl' : 'ltr'}>
              <header>
                <span className="lp-mod-n">{m.n}</span>
                <span className="lp-mod-of">/ 06</span>
              </header>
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
              <span>{isAr ? 'كل المزايا' : isEn ? 'All features' : 'Toutes les fonctionnalités'}</span>
              <ArrowUpRight size={44} strokeWidth={1} />
            </Link>
          </div>
        </div>
        <div className="lp-mod-bar"><i /></div>
      </section>

      {/* ───────────── STATS ───────────── */}
      <section className="lp-stats">
        <span className="ak-kicker">{c.statsKicker}</span>
        <div className="lp-stats-grid">
          {c.stats.map((s) => <Stat s={s} key={s.l} />)}
        </div>
      </section>

      {/* ───────────── PRODUCT PREVIEW ───────────── */}
      <section className="lp-preview" id="produit">
        <div className="lp-head">
          <span className="ak-kicker">{c.previewKicker}</span>
          <Lines lines={c.previewTitle} />
        </div>
        <div className="lp-preview-stage">
          <div className="lp-preview-frame">
            <div className="lp-chrome" dir="ltr">
              <i /><i /><i />
              <span>app.akira.dz/dashboard</span>
            </div>
            <img src="/app-preview.jpg" alt="Akira dashboard" loading="lazy" />
            <Link to="/dashboard" className="ak-btn lp-preview-cta">{c.previewCta} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ───────────── SIMULATOR ───────────── */}
      <section className="lp-section">
        <div className="lp-head">
          <span className="ak-kicker">{c.simKicker}</span>
          <Lines lines={c.simTitle} />
        </div>
        <div data-rise>
          <Simulator c={c} isAr={isAr} />
        </div>
      </section>

      {/* ───────────── VOICES — stacking cards ───────────── */}
      <section className="lp-voices">
        <div className="lp-voices-side">
          <span className="ak-kicker">{c.voicesKicker}</span>
        </div>
        <div className="lp-voices-stack">
          {testimonials.map((t, i) => (
            <figure className="lp-voice" key={t.name} style={{ '--i': i }}>
              <span className="lp-voice-n">0{i + 1}</span>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <b>{t.name}</b>
                <span>{t.store} · {t.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ───────────── PRICING ───────────── */}
      <section className="lp-section">
        <div className="lp-head">
          <span className="ak-kicker">{c.pricingKicker}</span>
          <Lines lines={c.pricingTitle} />
        </div>
        <div className="lp-plans">
          {c.plans.map((p, i) => (
            <div className={`lp-plan${i === 1 ? ' is-featured' : ''}`} key={p.name} data-rise>
              <div className="lp-plan-top">
                <h3>{p.name}</h3>
                {i === 1 && <span>{c.popular}</span>}
              </div>
              <div className="lp-plan-price" dir="ltr">{p.price}<i> DZD {c.perMonth}</i></div>
              <p className="lp-plan-orders"><b dir="ltr">{p.orders}</b> {c.ordersMo}</p>
              <ul>{p.f.map((f) => <li key={f}><Check size={14} />{f}</li>)}</ul>
              <Link to="/register" className={`ak-btn ${i === 1 ? '' : 'ak-btn--ghost'}`}>{c.planCta} <ArrowUpRight size={16} /></Link>
            </div>
          ))}
        </div>
        <Link to="/pricing" className="lp-textlink" data-rise>{c.allPlans} <ArrowUpRight size={15} /></Link>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="lp-section lp-faq">
        <div className="lp-head">
          <span className="ak-kicker">{c.faqKicker}</span>
          <Lines lines={[c.faqTitle]} accentLast={false} />
        </div>
        <div className="lp-faq-list">
          {faqs.map((f, i) => (
            <div className={`lp-faq-item${openFaq === i ? ' is-open' : ''}`} key={f.q} data-rise>
              <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                <span className="lp-faq-n">0{i + 1}</span>
                <span className="lp-faq-q">{f.q}</span>
                <Plus size={20} strokeWidth={1.25} />
              </button>
              <div className="lp-faq-a"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── CLOSING ───────────── */}
      <section className="lp-cta">
        <div className="lp-cta-marquee" dir="ltr" aria-hidden="true">
          <div>{Array.from({ length: 6 }).map((_, i) => <span key={i}>{c.ctaWords} <i>✦</i> </span>)}</div>
          <div>{Array.from({ length: 6 }).map((_, i) => <span key={i}>{c.ctaWords} <i>✦</i> </span>)}</div>
        </div>
        <div className="lp-cta-inner">
          <Lines lines={c.ctaTitle} />
          <p data-rise>{c.ctaSub}</p>
          <div className="lp-hero-actions" data-rise>
            <Link to="/register" className="ak-btn ak-btn--choc">{c.ctaPrimary} <ArrowUpRight size={16} /></Link>
            <Link to="/contact" className="ak-btn ak-btn--ghost">{isAr ? 'تحدث معنا' : isEn ? 'Talk to us' : 'Parler à un humain'}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
