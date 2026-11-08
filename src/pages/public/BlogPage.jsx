import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/mockData';
import { Search, ArrowUpRight, Sparkles, BookOpen, Clock, Calendar } from 'lucide-react';
import HalftoneWaveBackground from '../../components/common/HalftoneWaveBackground';
import AkiraMascot from '../../components/common/AkiraMascot';
import { useAkira } from '../../context/AkiraContext';

export default function BlogPage() {
  const { language } = useAkira();
  const isAr = language === 'ar';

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
    <div className="blog-page font-sans text-[#fbf7f0] min-h-screen">
      
      {/* Hero Header */}
      <HalftoneWaveBackground
        className="pt-28 pb-16 px-6 sm:px-12 relative overflow-hidden"
        bgColor="#0a0806"
        dotColor="245, 239, 230"
        accentColor="200, 134, 78"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#18130e]/90 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold tracking-wider uppercase backdrop-blur-md shadow-lg shadow-black/40 mb-6">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isAr ? 'مدونة التجارة واللوجستيك' : 'Ressources & Guides de Terrain'}</span>
          </div>

          <h1 
            className="text-4xl sm:text-6xl font-black text-[#fbf7f0] tracking-tight leading-[1.08] max-w-3xl"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            {isAr ? (
              <>أدلة عملية للتجار <span className="text-[#c8864e]">الطموحين في الجزائر</span>.</>
            ) : (
              <>Analyses &amp; tactiques pour les <span className="text-[#c8864e]">marchands algériens</span>.</>
            )}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#ded2be] max-w-2xl leading-relaxed">
            {isAr
              ? 'دراسات حالة ميدانية، استراتيجيات خفض الطرود الراجعة، ومقارنات أداء شركات الشحن عبر الـ 58 ولاية.'
              : 'Guides pratiques, benchmarks des transporteurs, optimisation du Stop-Desk et méthodes pour maximiser votre rentabilité COD.'}
          </p>

          {/* Search Bar */}
          <div className="w-full max-w-md mt-8 relative">
            <Search className="w-4 h-4 text-[#a69580] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isAr ? 'ابحث في المقالات...' : 'Rechercher un article ou un thème...'}
              className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#140f0b]/90 border border-[rgba(230,185,141,0.25)] text-[#fbf7f0] text-xs placeholder-[#a69580] outline-none focus:border-[#804d2a] shadow-xl backdrop-blur-md transition"
            />
          </div>

        </div>
      </HalftoneWaveBackground>

      {/* Category Filter Pills */}
      <div className="max-w-5xl mx-auto px-6 -mt-4 relative z-20">
        <div className="flex flex-wrap gap-2 justify-center">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTag(t)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                selectedTag === t
                  ? 'bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] shadow-md shadow-[#804d2a]/30 border border-[#c8864e]/30'
                  : 'bg-[#18130e] hover:bg-[#221810] text-[#ded2be] border border-[rgba(230,185,141,0.15)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <section className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <Link 
              key={post.id} 
              to={`/blog/${post.slug}`} 
              className="bg-[#140f0b] border border-[rgba(230,185,141,0.16)] hover:border-[#804d2a]/50 rounded-3xl p-6 sm:p-7 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 font-bold text-[10px] uppercase">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-[#a69580] text-[11px]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 
                  className="text-xl font-bold text-[#fbf7f0] group-hover:text-[#c8864e] transition-colors leading-snug"
                  style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                >
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#ded2be]/80 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-6 border-t border-[rgba(230,185,141,0.1)] flex items-center justify-between text-xs text-[#a69580] mt-4">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.date}</span>
                </div>
                <span className="text-[#c8864e] font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>{isAr ? 'اقرأ المقال' : 'Lire le guide'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-r from-[#24160f] to-[#140f0b] border border-[#804d2a]/40 rounded-3xl p-8 sm:p-10 text-center space-y-4 shadow-2xl">
          <AkiraMascot size={70} mood="happy" showGlow={true} />
          <h3 
            className="text-2xl sm:text-3xl font-black text-[#fbf7f0]"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            {isAr ? 'تريد تطبيق هذه الاستراتيجيات في متجرك؟' : 'Prêt à appliquer ces tactiques ?'}
          </h3>
          <p className="text-xs sm:text-sm text-[#ded2be] max-w-lg mx-auto">
            {isAr
              ? 'ابدأ مجاناً اليوم واستمتع بكل المزايا المتقدمة لتأمين وحماية طلباتك.'
              : 'Activez votre espace marchand Akira et sécurisez vos marges dès aujourd\'hui.'}
          </p>
          <div className="pt-2">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#fbf7f0] hover:bg-[#ded2be] text-[#0a0806] font-bold text-xs shadow-xl transition"
            >
              <span>{isAr ? 'إنشاء حساب مجاني' : 'Démarrer l\'essai gratuit'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
