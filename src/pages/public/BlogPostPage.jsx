import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/mockData';
import { ArrowLeft, Clock, Calendar, User, Share2, ShieldCheck, Download } from 'lucide-react';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find(p => p.slug === slug) || BLOG_POSTS[0];

  const handleDownloadSitemap = () => {
    const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://akira-dz.com/</loc><priority>1.0</priority></url>
  <url><loc>https://akira-dz.com/features</loc><priority>0.9</priority></url>
  <url><loc>https://akira-dz.com/pricing</loc><priority>0.9</priority></url>
  <url><loc>https://akira-dz.com/about</loc><priority>0.8</priority></url>
  <url><loc>https://akira-dz.com/blog</loc><priority>0.8</priority></url>
  <url><loc>https://akira-dz.com/blog/${post.slug}</loc><priority>0.7</priority></url>
</urlset>`;
    const blob = new Blob([sitemapContent], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    a.click();
  };

  return (
    <div className="bg-[#07080b] min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12">
      
      {/* Back button & SEO Sitemap Trigger */}
      <div className="flex items-center justify-between">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono text-akira-text-muted hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour aux Ressources</span>
        </Link>

        <button
          onClick={handleDownloadSitemap}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-akira-card border border-white/10 text-xs font-mono text-akira-cyan hover:border-akira-blue transition"
          title="Générer et télécharger le sitemap XML officiel pour SEO"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Sitemap XML SEO</span>
        </button>
      </div>

      {/* Article Header */}
      <header className="space-y-6">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-akira-blue/20 text-akira-cyan border border-akira-blue/40 font-semibold">
            {post.category}
          </span>
          <span className="text-akira-text-muted flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{post.date}</span>
          </span>
          <span className="text-akira-text-muted flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.readTime}</span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-display text-white leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center justify-between py-4 border-y border-white/10 text-xs font-mono text-akira-text-secondary">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-akira-blue/20 text-akira-cyan flex items-center justify-center font-bold">
              A
            </div>
            <span>Rédigé par : <strong className="text-white">{post.author}</strong></span>
          </div>
          <div className="flex items-center gap-2 text-akira-cyan">
            <ShieldCheck className="w-4 h-4" />
            <span>Données Vérifiées Algérie V4</span>
          </div>
        </div>
      </header>

      {/* Excerpt callout */}
      <div className="p-6 rounded-2xl bg-akira-card border border-akira-blue/30 text-white font-medium text-base sm:text-lg leading-relaxed shadow-lg">
        {post.excerpt}
      </div>

      {/* Body content */}
      <div className="text-akira-text-primary leading-relaxed text-base space-y-6 whitespace-pre-line font-sans">
        {post.content}
      </div>

      {/* CTA Box at bottom */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-[#0d1222] to-[#0a0c14] border border-akira-blue/40 text-center space-y-4 shadow-xl">
        <h3 className="text-2xl font-black font-display text-white">
          Appliquez ces Recommandations sur Votre Propre Boutique
        </h3>
        <p className="text-sm text-akira-text-secondary max-w-lg mx-auto">
          Activez le scoring anti-retour et la relance WhatsApp automatique sur vos 58 wilayas en créant votre compte AKIRA.
        </p>
        <Link
          to="/register"
          className="inline-block px-6 py-3 rounded-xl bg-akira-blue text-white font-display font-bold text-sm tracking-wide shadow-lg hover:bg-akira-blue-light transition"
        >
          Créer un Compte Gratuit
        </Link>
      </div>

    </div>
  );
}

