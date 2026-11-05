import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/mockData';
import { BookOpen, Calendar, Clock, ArrowRight, Tag, Search } from 'lucide-react';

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
    <div className="bg-[#07080b] min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-akira-cyan font-bold">
          Centre de Ressources & Éducation
        </span>
        <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight">
          Guides & Analyses E-Commerce Algérie
        </h1>
        <p className="text-akira-text-secondary text-base sm:text-lg">
          Études de terrain, stratégies anti-retour, comparatifs de transporteurs et bonnes pratiques pour rentabiliser vos ventes en Cash On Delivery.
        </p>

        {/* Search */}
        <div className="relative max-w-md mx-auto pt-2">
          <Search className="w-4 h-4 text-akira-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un guide ou mot-clé..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-akira-card border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-akira-blue"
          />
        </div>
      </div>

      {/* Filter tags */}
      <div className="flex items-center justify-center gap-2">
        {tags.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedTag(t)}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition ${
              selectedTag === t
                ? 'bg-akira-blue text-white font-semibold shadow'
                : 'bg-akira-card border border-white/10 text-akira-text-secondary hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Post Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="rounded-3xl bg-akira-card border border-white/10 hover:border-akira-blue/50 transition-all overflow-hidden flex flex-col justify-between group"
          >
            <div className="p-7 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="px-3 py-1 rounded-full bg-akira-blue/15 text-akira-cyan border border-akira-blue/30">
                  {post.category}
                </span>
                <span className="text-akira-text-muted flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <h2 className="text-xl font-bold font-display text-white group-hover:text-akira-blue transition leading-snug">
                <Link to={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>

              <p className="text-xs text-akira-text-secondary leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            <div className="p-7 pt-0 border-t border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-akira-text-muted">{post.date}</span>
              <Link
                to={`/blog/${post.slug}`}
                className="text-akira-cyan hover:underline flex items-center gap-1 font-semibold"
              >
                <span>Lire le guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
              </Link>
            </div>
          </article>
        ))}
      </div>

    </div>
  );
}

