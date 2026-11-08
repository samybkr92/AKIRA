import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/mockData';
import { ArrowLeft, Clock, Calendar, Download, ArrowUpRight, Sparkles, Share2 } from 'lucide-react';
import HalftoneWaveBackground from '../../components/common/HalftoneWaveBackground';
import AkiraMascot from '../../components/common/AkiraMascot';
import { useAkira } from '../../context/AkiraContext';

export default function BlogPostPage() {
  const { slug } = useParams();
  const { language } = useAkira();
  const isAr = language === 'ar';

  const post = BLOG_POSTS.find(p => p.slug === slug) || BLOG_POSTS[0];

  const handleDownloadSitemap = () => {
    const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://akira.dz/</loc><priority>1.0</priority></url>
  <url><loc>https://akira.dz/features</loc><priority>0.9</priority></url>
  <url><loc>https://akira.dz/pricing</loc><priority>0.9</priority></url>
  <url><loc>https://akira.dz/about</loc><priority>0.8</priority></url>
  <url><loc>https://akira.dz/blog</loc><priority>0.8</priority></url>
  <url><loc>https://akira.dz/blog/${post.slug}</loc><priority>0.7</priority></url>
</urlset>`;
    const blob = new Blob([sitemapContent], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sitemap-${post.slug}.xml`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="blog-post-page font-sans text-[#fbf7f0] min-h-screen">
      
      {/* Top Banner with Halftone Background */}
      <HalftoneWaveBackground
        className="pt-28 pb-16 px-6 sm:px-12 relative overflow-hidden"
        bgColor="#0a0806"
        dotColor="245, 239, 230"
        accentColor="200, 134, 78"
      >
        <div className="max-w-4xl mx-auto relative z-10">
          
          {/* Top Actions */}
          <div className="flex items-center justify-between gap-4 mb-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#c8864e] hover:text-[#fbf7f0] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isAr ? 'العودة إلى جميع الأدلة' : 'Retour aux articles'}</span>
            </Link>

            <button
              onClick={handleDownloadSitemap}
              className="px-4 py-1.5 rounded-full bg-[#18130e] hover:bg-[#221810] border border-[rgba(230,185,141,0.2)] text-[11px] font-semibold text-[#ded2be] hover:text-[#fbf7f0] transition flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>XML Sitemap</span>
            </button>
          </div>

          {/* Meta & Category */}
          <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 font-bold uppercase text-[10px]">
              {post.category}
            </span>
            <span className="text-[#a69580] flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            <span className="text-white/20">•</span>
            <span className="text-[#a69580] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          {/* Post Title */}
          <h1 
            className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight leading-tight"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            {post.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#ded2be] leading-relaxed">
            {post.excerpt}
          </p>

        </div>
      </HalftoneWaveBackground>

      {/* Main Post Content */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.18)] rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8 text-sm sm:text-base text-[#ded2be] leading-relaxed">
          
          <div className="p-5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.12)] flex items-center gap-4">
            <AkiraMascot size={60} mood="happy" showGlow={true} />
            <div className="text-xs">
              <strong className="text-[#fbf7f0] block font-bold">Note de recherche Akira</strong>
              <span className="text-[#ded2be]/80">
                Ce guide est extrait de l'analyse opérationnelle de plus de 45 000 expéditions COD réelles traitées sur le réseau Akira en Algérie.
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h2 
              className="text-2xl font-bold text-[#fbf7f0] tracking-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              1. Le coût réel d'un colis refusé pour un e-commerçant algérien
            </h2>
            <p>
              Contrairement à une idée reçue, un retour n'est pas une simple vente annulée : c'est une perte financière directe et sèche. Entre les frais d'aller (500 à 900 DZD), les frais de retour transporteur (300 à 600 DZD) et le coût d'acquisition média sur TikTok ou Meta (400 à 900 DZD par commande), chaque colis qui revient dans votre atelier vous coûte au bas mot entre 1 200 et 2 400 DZD.
            </p>
          </div>

          <div className="space-y-4">
            <h2 
              className="text-2xl font-bold text-[#fbf7f0] tracking-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              2. La puissance du retrait en agence (Stop-Desk)
            </h2>
            <p>
              Nos données démontrent que le taux de livraison des colis retirés en bureau Stop-Desk dépasse systématiquement 92%, contre seulement 72% à 78% pour les livraisons à domicile dans certaines wilayas intérieures ou rurales. En incitant l'acheteur avec une réduction tarifaire de 200 à 300 DZD sur les frais de port, le marchand augmente son taux d'encaissement effectif de près de 18 points.
            </p>
          </div>

          <div className="space-y-4">
            <h2 
              className="text-2xl font-bold text-[#fbf7f0] tracking-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              3. Pourquoi la confirmation WhatsApp surpasse les appels vocaux
            </h2>
            <p>
              Les appels téléphoniques manuels souffrent d'un taux de non-réponse de plus de 40% en journée (heures de bureau, prière, cours). Un message WhatsApp interactif avec un bouton [Confirmer la livraison] offre une friction minimale : le client clique en 2 secondes, et le statut est instantanément synchronisé dans Akira pour déclencher l'impression du bordereau.
            </p>
          </div>

          {/* Share & Callout */}
          <div className="pt-8 border-t border-[rgba(230,185,141,0.12)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[#a69580]">Partager cet article :</span>
              <a 
                href={`https://wa.me/?text=${encodeURIComponent(post.title + ' https://akira-snowy-delta.vercel.app/blog/' + post.slug)}`}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/25 transition"
              >
                WhatsApp
              </a>
            </div>

            <Link
              to="/register"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] font-bold text-xs shadow-lg shadow-[#804d2a]/30 transition flex items-center gap-2"
            >
              <span>{isAr ? 'ابدأ مع أكيرا مجاناً' : 'Démarrer avec Akira'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
