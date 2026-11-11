import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/mockData';
import { useAkira } from '../../context/AkiraContext';
import { SplitText } from '../../site/experience';
import { Spot, Reveal, CtaBand } from '../../site/page';
import { Magnetic } from '../../site/experience';
import { Arrow } from '../../components/common/Header';
import { ScrollTrigger } from '../../lib/motion';

/** The posts are written in a light markdown: ### titles, - and 1. lists, **bold**. */
function inline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => (part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part));
}
function Body({ md }) {
  const lines = md.split('\n').map((l) => l.trim()).filter(Boolean);
  const out = [];
  let list = null;
  const flush = () => { if (list) { out.push(list.ordered ? <ol key={out.length}>{list.items}</ol> : <ul key={out.length}>{list.items}</ul>); list = null; } };
  lines.forEach((l, i) => {
    if (l.startsWith('### ')) { flush(); out.push(<h2 key={i}>{l.slice(4)}</h2>); return; }
    const ul = l.match(/^[-*]\s+(.*)/);
    const ol = l.match(/^\d+\.\s+(.*)/);
    if (ul || ol) {
      const ordered = !!ol;
      if (!list || list.ordered !== ordered) { flush(); list = { ordered, items: [] }; }
      list.items.push(<li key={i}>{inline((ul || ol)[1])}</li>);
      return;
    }
    flush();
    out.push(<p key={i}>{inline(l)}</p>);
  });
  flush();
  return <div className="art-body">{out}</div>;
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const { language } = useAkira();
  const L = (fr, en, ar) => (language === 'ar' ? ar : language === 'en' ? en : fr);
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  const bar = useRef(null);
  const art = useRef(null);
  useEffect(() => {
    const st = ScrollTrigger.create({ trigger: art.current, start: 'top 20%', end: 'bottom 80%', onUpdate: (s) => { if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`; } });
    return () => st.kill();
  }, [slug]);
  return (
    <div className="pg-site art">
      <div className="art-progress"><i ref={bar} /></div>
      <header className="art-head" lang="fr">
        <Link to="/blog" className="slink art-back"><Arrow /> {L('Tous les articles', 'All articles', 'كل المقالات')}</Link>
        <span className="bl-meta">{post.category} · {post.date} · {post.readTime}</span>
        {language !== 'fr' && <p className="art-langnote">{L('', 'This article is only available in French for now.', 'هذا المقال متوفر بالفرنسية فقط حالياً.')}</p>}
        <div dir="ltr"><SplitText as="h1" lines={[post.title]} lang="fr" step={8} /></div>
        <p className="art-lead" dir="ltr">{post.excerpt}</p>
        <span className="art-by">{post.author}</span>
      </header>
      <article className="art-main" ref={art} lang="fr" dir="ltr"><Body md={post.content} /></article>
      <section className="sw">
        <span className="sh-label">{L('À lire aussi', 'Read next', 'اقرأ أيضاً')}</span>
        <div className="grid2">
          {others.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <Spot as={Link} to={`/blog/${p.slug}`} className="bl-card" data-cursor="view" data-cursor-label={L('Lire', 'Read', 'اقرأ')}>
                <span className="bl-meta">{p.category} · {p.date}</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </Spot>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title={L(['Passez de la lecture', 'à la pratique.'], ['From reading', 'to doing.'], ['من القراءة', 'إلى التطبيق.'])} lang={language}>
        <Magnetic><Link to="/register" className="sbtn" data-cursor="link"><span>{L('Essayer gratuitement', 'Start free', 'جرّب مجاناً')}</span><i><Arrow /></i></Link></Magnetic>
      </CtaBand>
    </div>
  );
}
