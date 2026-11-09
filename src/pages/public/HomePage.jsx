import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronDown, 
  Star, 
  Truck,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import HomeAppPreview from '../../components/common/HomeAppPreview';
import ScrollVideoShowcase from '../../components/home/ScrollVideoShowcase';
import { useAkira } from '../../context/AkiraContext';
import { getWilayaData, getTestimonials, getFaqs } from '../../data/homeData';

export default function HomePage() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';

  // 58 Wilayas quick lookup
  const [selectedWilaya, setSelectedWilaya] = useState('16');
  const [openFaq, setOpenFaq] = useState(0);

  const wilayaData = getWilayaData(isAr);
  const testimonials = getTestimonials(isAr, isEn);
  const faqs = getFaqs(isAr, isEn);

  return (
    <main id="main-content" className="relative min-h-screen bg-[#070605] text-[#fcfaf6] selection:bg-[#804d2a] selection:text-[#fcfaf6] overflow-x-hidden font-sans">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#804d2a]/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-[#c8864e]/5 rounded-full blur-[130px]" />
      </div>

      {/* =========================================================================
          1. HERO SECTION (taste-skill collage layout with live app-frame visual)
      ========================================================================= */}
      <section className="hero hero--collage relative z-10 pt-8 sm:pt-14 pb-16" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="grid hero__grid items-center gap-10">
            
            <div className="hero__text span-5 space-y-6">
              <p className="hero-notice text-xs font-mono text-[#c8864e] tracking-wider uppercase inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{isAr ? 'الذكاء التجاري لـ 58 ولاية • كشف الراجع آلياً' : isEn ? 'ALGERIAN COMMERCE INTELLIGENCE • 58 WILAYAS' : "L'INTELLIGENCE COMMERCE ALGÉRIENNE • 58 WILAYAS"}</span>
              </p>

              <h1 id="hero-h" className="text-4xl sm:text-6xl font-black text-[#fcfaf6] tracking-tight leading-[1.05] font-display">
                {isAr ? (
                  <>كل طلبية استلام.<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d89758] to-[#c8864e]">قرار تجاري رابح.</span></>
                ) : isEn ? (
                  <>Every COD order.<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d89758] to-[#c8864e]">A profitable decision.</span></>
                ) : (
                  <>Chaque commande COD.<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d89758] to-[#c8864e]">Une décision rentable.</span></>
                )}
              </h1>

              <p className="t-lead text-sm sm:text-base text-[#ded2be] leading-relaxed">
                {isAr 
                  ? 'تخلص نهائياً من الطرود الراجعة وأرقام الهاتف الوهمية. يحلل أكيرا طلبياتك آنياً، يرسل رسائل تأكيد ذكية بالدارجة عبر واتساب، ويطبع بوالص الشحن ليليدين وزر إكسبريس بنقرة واحدة.'
                  : isEn
                  ? 'Stop losing margins to phantom numbers and failed deliveries. Akira scores order risk in real time, automates WhatsApp confirmations in Darija, and prints 1-click Yalidine labels.'
                  : 'Fini les retours coûteux et les numéros fantômes. Akira analyse vos commandes en temps réel, automatise les confirmations WhatsApp en Darija et génère vos bordereaux d\'expédition Yalidine et ZR Express en 1 clic.'}
              </p>

              <div className="btn-row flex flex-wrap gap-4 pt-1">
                <Link to="/register" className="btn btn--primary inline-flex items-center gap-2 text-xs font-bold px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#804d2a] to-[#c8864e] text-white hover:brightness-110 shadow-xl transition">
                  <span>{isAr ? 'بدء التجربة المجانية لـ 14 يوماً' : isEn ? 'Start 14-Day Free Trial' : 'Démarrer mon Essai Gratuit'}</span>
                  <svg className="m-arrow w-3.5 h-3.5 rtl:rotate-180" viewBox="0 0 12 12" aria-hidden="true">
                    <path className="m-arrow__stem" d="M1 6h8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </Link>

                <a href="#akira-engine-scroll" className="btn btn--secondary inline-flex items-center gap-2 text-xs font-semibold px-5 py-3.5 rounded-xl bg-[#140e0a] hover:bg-[#201610] text-[#ded2be] hover:text-[#fcfaf6] border border-[rgba(230,185,141,0.18)] transition">
                  <span>{isAr ? 'مشاهدة تجربة المحرك' : isEn ? 'Watch Pipeline Engine' : 'Voir le Moteur Défiler'}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </a>
              </div>

              <dl className="hero-facts grid grid-cols-3 gap-4 pt-4 border-t border-[rgba(230,185,141,0.12)] text-xs">
                <div>
                  <dt className="text-[#a69580]">{isAr ? 'نسبة التسليم' : 'Succès Moyen'}</dt>
                  <dd className="text-xl font-bold font-mono text-emerald-400">94.2%</dd>
                </div>
                <div>
                  <dt className="text-[#a69580]">{isAr ? 'وفر لكل تاجر' : 'Épargne / Mois'}</dt>
                  <dd className="text-xl font-bold font-mono text-[#c8864e]">+162 800 DA</dd>
                </div>
                <div>
                  <dt className="text-[#a69580]">{isAr ? 'طباعة البوالص' : 'Bordereaux A6'}</dt>
                  <dd className="text-xl font-bold font-mono text-[#fcfaf6]">1 Clic</dd>
                </div>
              </dl>
            </div>

            <div className="hero__art span-6 start-7" id="demo-window" role="img" aria-label="Aperçu du système Akira Commerce">
              <HomeAppPreview language={language} />
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          2. IMPACT PROOF BAND
      ========================================================================= */}
      <section className="section py-12 border-y border-[rgba(230,185,141,0.14)] relative z-10" aria-label="Statistiques d'impact">
        <div className="wrap">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-black text-[#c8864e] font-mono">31%</div>
              <div className="text-xs text-[#ded2be] mt-1">{isAr ? 'انخفاض في الطرود الراجعة' : 'Baisse des colis retournés'}</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-[#fcfaf6] font-mono">58</div>
              <div className="text-xs text-[#ded2be] mt-1">{isAr ? 'ولاية مغطاة (Stop-Desk ومنزل)' : 'Wilayas couvertes en direct'}</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono">+162 800</div>
              <div className="text-xs text-[#ded2be] mt-1">{isAr ? 'دينار موفر لكل تاجر شهرياً' : 'DZD épargnés / marchand / mois'}</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-[#fcfaf6] font-mono">1 Clic</div>
              <div className="text-xs text-[#ded2be] mt-1">{isAr ? 'طباعة جماعية لبوالص يليدين' : 'Bordereaux Yalidine & ZR en 1 clic'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. MASSIVE STICKY SCROLL ENGINE (Video transition with Akira robot following)
      ========================================================================= */}
      <ScrollVideoShowcase />

      {/* =========================================================================
          4. 58-WILAYA COURIER COMPARISON MATRIX
      ========================================================================= */}
      <section className="section py-16 relative z-10" id="wilayas" aria-labelledby="wilayas-h">
        <div className="wrap space-y-8">
          <div className="section-head text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#c8864e]">
              {isAr ? 'شبكة التوصيل الوطنية' : 'Réseau Transporteurs 58 Wilayas'}
            </span>
            <h2 id="wilayas-h" className="text-3xl font-black text-[#fcfaf6] font-display">
              {isAr ? 'مقارنة أسعار ونسب التوصيل' : 'Comparatif Stop-Desk vs Domicile'}
            </h2>
            <p className="text-xs text-[#ded2be]">
              {isAr 
                ? 'قارن تكلفة ونسبة نجاح التوصيل حسب كل ولاية لتحقيق أعلى هامش ربح ممكن.'
                : 'Sélectionnez une wilaya clé pour comparer les performances de livraison et les économies Stop-Desk.'}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
            {Object.entries(wilayaData).map(([code, item]) => (
              <button
                key={code}
                onClick={() => setSelectedWilaya(code)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedWilaya === code 
                    ? 'bg-[#804d2a] text-[#fcfaf6] border border-[#c8864e] shadow-md shadow-[#804d2a]/30' 
                    : 'bg-[#140f0b] text-[#ded2be] border border-[rgba(230,185,141,0.15)] hover:border-[#c8864e]/50'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.16)] space-y-5 shadow-2xl">
            <div className="flex justify-between items-center pb-4 border-b border-[rgba(230,185,141,0.1)]">
              <div>
                <strong className="text-xl text-[#fcfaf6] block">{wilayaData[selectedWilaya].name}</strong>
                <span className="text-xs text-[#8c8278]">{isAr ? 'مغطاة بشبكة يليدين وزر إكسبريس' : 'Couverture Yalidine & ZR Express'}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold font-mono">
                {isAr ? `نسبة النجاح: ${wilayaData[selectedWilaya].rate}` : `Succès: ${wilayaData[selectedWilaya].rate}`}
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-[#1c140d] border border-[rgba(230,185,141,0.12)] space-y-1">
                <span className="text-[#a69580]">{isAr ? 'استلام من المكتب (Stop-Desk) :' : 'Retrait Agence (Stop-Desk) :'}</span>
                <div className="text-2xl font-mono font-bold text-[#fcfaf6]">{wilayaData[selectedWilaya].stopDesk}</div>
                <span className="text-[10px] text-emerald-400 block pt-1">✓ Recommandé par Akira (-200 DA)</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#1c140d] border border-[rgba(230,185,141,0.12)] space-y-1">
                <span className="text-[#a69580]">{isAr ? 'توصيل للمنزل (Domicile) :' : 'Livraison à Domicile :'}</span>
                <div className="text-2xl font-mono font-bold text-[#c8864e]">{wilayaData[selectedWilaya].home}</div>
                <span className="text-[10px] text-[#ded2be] block pt-1">Délai estimé : 24h - 48h</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. MERCHANT TESTIMONIALS
      ========================================================================= */}
      <section className="section py-16 relative z-10" id="testimonials" aria-labelledby="testimonials-h">
        <div className="wrap space-y-8">
          <div className="section-head text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#c8864e]">
              {isAr ? 'آراء التجار الجزائريين' : 'Témoignages Marchands'}
            </span>
            <h2 id="testimonials-h" className="text-3xl font-black text-[#fcfaf6] font-display">
              {isAr ? 'يثق بنا أكثر من 1 200 متجر إلكتروني' : 'Recommandé par les e-commerçants'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-4 flex flex-col justify-between hover:border-[#804d2a]/50 transition">
                <div className="space-y-3">
                  <div className="flex gap-1 text-[#c8864e]">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-xs text-[#ded2be] leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>
                <div className="pt-3 border-t border-[rgba(230,185,141,0.1)] flex justify-between items-center text-xs">
                  <div>
                    <strong className="text-[#fcfaf6] block">{t.name}</strong>
                    <span className="text-[11px] text-[#a69580]">{t.store}</span>
                  </div>
                  <span className="text-[11px] text-[#c8864e] font-mono">{t.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. FAQ ACCORDION
      ========================================================================= */}
      <section className="section py-16 relative z-10" id="faq" aria-labelledby="faq-h">
        <div className="wrap max-w-4xl space-y-6">
          <div className="section-head text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#c8864e]">FAQ</span>
            <h2 id="faq-h" className="text-2xl sm:text-3xl font-black text-[#fcfaf6] font-display">
              {isAr ? 'أسئلة شائعة من التجار' : 'Questions Fréquentes'}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="rounded-2xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full p-5 text-left rtl:text-right flex justify-between items-center text-xs sm:text-sm font-bold text-[#fcfaf6] hover:text-[#c8864e] transition cursor-pointer"
                >
                  <span>{f.q}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openFaq === i ? 'rotate-180 text-[#c8864e]' : 'text-[#a69580]'}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-xs text-[#ded2be] leading-relaxed border-t border-[rgba(230,185,141,0.08)] pt-3">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. CLOSING CTA SECTION
      ========================================================================= */}
      <section className="section py-16 relative z-10" id="cta" aria-labelledby="cta-h">
        <div className="wrap max-w-5xl">
          <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-[#24160e] via-[#1a100a] to-[#0a0705] border border-[#804d2a]/50 shadow-2xl text-center space-y-6">
            <h2 id="cta-h" className="text-3xl sm:text-5xl font-black text-[#fcfaf6] tracking-tight max-w-2xl mx-auto font-display">
              {isAr ? 'جاهز لحماية تجارتك وزيادة مبيعاتك في الجزائر؟' : 'Prêt à sécuriser vos expéditions sur les 58 wilayas ?'}
            </h2>
            <p className="text-xs sm:text-sm text-[#ded2be] max-w-xl mx-auto">
              {isAr 
                ? 'انضم لأكثر من 1 200 تاجر جزائري يسترجعون أموالهم ويتفادون الطرود الراجعة مع أكيرا.' 
                : 'Rejoignez plus de 1 200 marchands algériens qui ont réduit leurs retours de plus de 30% dès le premier mois.'}
            </p>
            <div className="pt-2 flex justify-center">
              <Link
                to="/register"
                className="btn btn--primary inline-flex items-center gap-2 text-sm font-bold px-8 py-4 rounded-2xl bg-gradient-to-r from-[#804d2a] via-[#9e5d32] to-[#c8864e] hover:brightness-110 text-white shadow-xl shadow-[#804d2a]/30 border border-[#e6b98d]/40 transition"
              >
                <span>{isAr ? 'ابدأ تجربتك المجانية لـ 14 يوماً' : 'Démarrer mon Essai Gratuit de 14 Jours'}</span>
                <svg className="m-arrow w-4 h-4 rtl:rotate-180" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
