import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/mockData';
import { Search, ArrowUpRight, Clock, Calendar } from 'lucide-react';

function SignalMark({ size = 18 }) {
  return (
    <span className="signal-mark" style={{ width: size, height: size }} aria-hidden="true">
      <span /><span /><span />
    </span>
  );
}

export default function BlogPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [query, setQuery] = useState('');

  const tags = ['All', 'Anti-Retour', 'Logistique Algérie', 'Fintech Algérie'];

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchTag = selectedTag === 'All' || post.category === selectedTag;
    const matchQuery = post.title.toLowerCase().includes(query.toLowerCase()) || 
                       post.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchTag && matchQuery;
  });

  return (
    <div className="page-shell">
      {/* Intro */}
      <section className="page-intro">
        <div className="page-kicker">
          <i /> Resources & Field Guides
        </div>
        <h1>
          Insights for ambitious<br />
          <em>Algerian merchants.</em>
        </h1>
        <p>
          Practical guides, anti-retour frameworks, courier benchmarks, and tactical playbooks for running profitable cash-on-delivery operations.
        </p>

        {/* Search Input */}
        <div style={{ maxWidth: 460, margin: '28px auto 0', position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#77786c' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides by topic..."
            style={{
              width: '100%',
              padding: '13px 16px 13px 44px',
              borderRadius: 999,
              border: '1px solid var(--line)',
              background: 'white',
              fontSize: 14,
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>
      </section>

      {/* Tag Filters */}
      <nav className="feature-nav-grid" aria-label="Article categories">
        {tags.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedTag(t)}
            className={`feature-nav-btn ${selectedTag === t ? 'active' : ''}`}
          >
            {t}
          </button>
        ))}
      </nav>

      {/* Blog Cards Grid */}
      <section className="blog-grid">
        {filteredPosts.map((post) => (
          <Link key={post.id} to={`/blog/${post.slug}`} className="blog-card">
            <div>
              <div className="blog-card-meta">
                <span className="blog-card-tag">{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </div>
            <div className="blog-card-foot">
              <span>{post.date}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 700 }}>
                Read article <ArrowUpRight size={14} />
              </span>
            </div>
          </Link>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="cta-section" style={{ borderRadius: 28, marginTop: 60 }}>
        <div>
          <SignalMark size={28} />
          <span className="section-kicker">Stay informed</span>
          <h2>
            Scale your store with<br />
            <em>better operating data.</em>
          </h2>
        </div>
        <Link to="/register" className="lime-button">
          Get started for free <ArrowUpRight size={17} />
        </Link>
      </section>
    </div>
  );
}
