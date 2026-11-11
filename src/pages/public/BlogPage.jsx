import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/mockData';
import { useAkira } from '../../context/AkiraContext';
import { PageHero, Spot, Reveal } from '../../site/page';
import { Arrow } from '../../components/common/Header';

const COVERS = ['/film/antiretour.webp', '/film/wilayas.webp', '/film/overview.webp'];

export default function BlogPage() {
  const { language } = useAkira();
  const L = (fr, en, ar) => (language === 'ar' ? ar : language === 'en' ? en : fr);
  const [tag, setTag] = useState('all');
  const tags = ['all', ...new Set(BLOG_POSTS.map((p) => p.category))];
  const posts = BLOG_POSTS.filter((p) => tag === 'all' || p.category === tag);
  const [first, ...rest] = posts;
  return (
    <div className="pg-site">
      <PageHero kicker="Blog" title={L(['Le journal', 'du COD algérien.'], ['The Algerian', 'COD journal.'], ['مجلة', 'الدفع عند الاستلام.'])}
        sub={L('Retours, transporteurs, paiement : des guides pratiques pour vendre en ligne en Algérie.', 'Returns, couriers, payment: practical guides to selling online in Algeria.', 'المرتجعات والناقلون والدفع: أدلة عملية للبيع عبر الإنترنت في الجزائر.')} lang={language} compact />
      <section className="sw bl">
        <div className="faq-cats bl-tags" role="tablist">
          {tags.map((tg) => <button key={tg} type="button" role="tab" aria-selected={tag === tg} className={tag === tg ? 'is-on' : ''} onClick={() => setTag(tg)}>{tg === 'all' ? L('Tous les articles', 'All articles', 'كل المقالات') : tg}</button>)}
        </div>
        {first && (
          <Reveal>
            <Spot as={Link} to={`/blog/${first.slug}`} className="bl-feat" data-cursor="view" data-cursor-label={L('Lire', 'Read', 'اقرأ')}>
              <div className="bl-img"><img src={COVERS[BLOG_POSTS.indexOf(first) % 3]} alt="" /></div>
              <div className="bl-txt">
                <span className="bl-meta">{first.category} · {first.date} · {first.readTime}</span>
                <h2>{first.title}</h2>
                <p>{first.excerpt}</p>
                <span className="slink">{L("Lire l'article", 'Read the article', 'اقرأ المقال')} <Arrow /></span>
              </div>
            </Spot>
          </Reveal>
        )}
        <div className="grid2 bl-grid">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <Spot as={Link} to={`/blog/${p.slug}`} className="bl-card" data-cursor="view" data-cursor-label={L('Lire', 'Read', 'اقرأ')}>
                <div className="bl-img"><img src={COVERS[BLOG_POSTS.indexOf(p) % 3]} alt="" loading="lazy" /></div>
                <span className="bl-meta">{p.category} · {p.date}</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </Spot>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
