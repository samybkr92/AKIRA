import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Check, 
  Truck, 
  ShieldCheck, 
  DollarSign, 
  ChevronDown, 
  Star, 
  Sparkles, 
  TrendingUp,
  MapPin,
  Bot
} from 'lucide-react';
import HomeAppPreview from '../../components/common/HomeAppPreview';
import AkiraMascot from '../../components/common/AkiraMascot';
import HomeScrollCompanion from '../../components/home/HomeScrollCompanion';
import HomeModuleCards from '../../components/home/HomeModuleCards';
import HomeLiveTicker from '../../components/home/HomeLiveTicker';
import { useAkira } from '../../context/AkiraContext';
import { getWilayaData, getTestimonials, getFaqs } from '../../data/homeData';

export default function HomePage() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';

  // Interactive COD Profit Calculator
  const [monthlyOrders, setMonthlyOrders] = useState(450);
  const returnsAvoided = Math.round(monthlyOrders * 0.18);
  const moneySavedDZD = returnsAvoided * 1100;
  const hoursSaved = Math.round(monthlyOrders * 0.08);

  // 58 Wilayas quick lookup
  const [selectedWilaya, setSelectedWilaya] = useState('16');
  const [openFaq, setOpenFaq] = useState(0);

  const wilayaData = getWilayaData(isAr);
  const testimonials = getTestimonials(isAr, isEn);
  const faqs = getFaqs(isAr, isEn);

  return (
    <div className="relative min-h-screen bg-[#070605] bg-grid-akira text-[#fbf7f0] selection:bg-[#804d2a] selection:text-[#fbf7f0] overflow-hidden font-sans">
      
      {/* Background Ambience with warm radial glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#804d2a]/15 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-[#c8864e]/8 rounded-full blur-[130px]" />
      </div>

      {/* =========================================================================
          1. HERO SECTION (1440x900 aware with Akira the Mascot Copilot)
      ========================================================================= */}
      <section className="relative z-10 pt-8 sm:pt-14 pb-12 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Hero Left: Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left rtl:lg:text-right">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18120c] border border-[rgba(230,185,141,0.2)] text-xs font-semibold text-[#c8864e] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {isAr ? 'الذكاء التجاري لـ 58 ولاية • كشف الراجع آلياً' : isEn ? 'ALGERIAN COMMERCE INTELLIGENCE • 58 WILAYAS' : "LE COPILOTE COD N°1 EN ALGÉRIE • 58 WILAYAS"}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#fbf7f0] tracking-tight leading-[1.08]">
              {isAr ? (
                <>
                  كل طلبية دفع عند الاستلام.<br />
                  <span className="text-shimmer">
                    قرار تجاري رابح.
                  </span>
                </>
              ) : isEn ? (
                <>
                  Every COD order.<br />
                  <span className="text-shimmer">
                    A profitable decision.
                  </span>
                </>
              ) : (
                <>
                  Imaginez un commerce<br />
                  <span className="text-shimmer">
                    sans colis retournés.
                  </span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-[#ded2be] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {isAr 
                ? 'تخلص نهائياً من الطرود الراجعة وأرقام الهاتف الوهمية مع أكيرا روبوت الفنك الذكي. يحلل طلبياتك آنياً، يرسل رسائل تأكيد ذكية بالدارجة عبر واتساب، ويطبع بوالص يليدين وزر إكسبريس في ثانية واحدة.'
                : isEn
                ? 'Stop losing margins to phantom numbers and failed deliveries. Meet Akira, your robotic fennec fox copilot: scoring order risk in real time, automating WhatsApp confirmations in Darija, and printing 1-click Yalidine labels.'
                : 'Rencontrez Akira, le robot fennec intelligent qui veille sur votre boutique. Fini les faux numéros et les retours : scoring instantané, validation WhatsApp en Darija et bordereaux d\'envoi prêts en 1 clic.'}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1">
              <Link
                to="/register"
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#804d2a] via-[#9e5d32] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] font-bold text-sm shadow-xl shadow-[#804d2a]/30 border border-[#e6b98d]/30 transition-all cursor-pointer flex items-center gap-2 hover:scale-102 active:scale-98"
              >
                <span>{isAr ? 'ابدأ مجاناً مع أكيرا' : isEn ? 'Start free with Akira' : 'Démarrer gratuitement avec Akira'}</span>
                <ArrowUpRight className="w-4 h-4 rtl:rotate-90" />
              </Link>

              <a
                href="#demo-window"
                className="px-6 py-3.5 rounded-2xl bg-[#140e0a] hover:bg-[#201610] text-[#ded2be] hover:text-[#fbf7f0] font-semibold text-sm border border-[rgba(230,185,141,0.18)] transition-all flex items-center gap-2 hover:border-[#c8864e]/50"
              >
                <span>{isAr ? 'معاينة النظام التفاعلي' : isEn ? 'Explore Interactive Demo' : 'Explorer la Démo Interactive'}</span>
                <ChevronDown className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-2 text-xs text-[#a69580]">
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? '14 يوماً وصول كامل' : '14 jours gratuits'}</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'بدون بطاقة بنكية' : 'Sans carte bancaire'}</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? '58 ولاية متصلة' : '58 Wilayas'}</span>
            </div>

          </div>

          {/* Hero Right: Discord-style Akira Mascot Showcase Stage */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md rounded-3xl bg-[#16100b]/90 border border-[#804d2a]/40 p-6 pt-7 shadow-2xl shadow-[#804d2a]/30 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#c8864e]/15 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center justify-between pb-3 border-b border-[rgba(230,185,141,0.12)] relative z-30">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs sm:text-sm font-bold text-[#fbf7f0]">
                    {isAr ? 'أكيرا روبوت الحماية' : 'Akira Robot Guard'}
                  </span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-500/30 shrink-0">
                  {isAr ? 'متصل' : 'EN LIGNE'}
                </span>
              </div>

              {/* Center Mascot with animated blink & satellite tags */}
              <div className="pt-14 pb-3 flex justify-center relative">
                
                {/* Floating Satellite Badge 1 (Top Right) */}
                <div className="absolute top-1 -right-1 sm:-right-3 px-2.5 py-1 rounded-full bg-[#20140c]/90 border border-[#c8864e]/50 text-[10px] font-bold text-[#fbf7f0] shadow-lg backdrop-blur-md animate-float-badge-1 hidden sm:flex items-center gap-1.5 z-20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>{isAr ? '95.4% نجاح التوصيل' : '95.4% Succès Alger & Oran'}</span>
                </div>

                {/* Floating Satellite Badge 2 (Bottom Left) */}
                <div className="absolute bottom-5 -left-1 sm:-left-4 px-2.5 py-1 rounded-full bg-[#18110b]/90 border border-emerald-500/40 text-[10px] font-bold text-emerald-400 shadow-lg backdrop-blur-md animate-float-badge-2 hidden sm:flex items-center gap-1.5 z-20">
                  <ShieldCheck className="w-3 h-3" />
                  <span>{isAr ? '0 طرد ملغى' : '0 Colis Fantôme'}</span>
                </div>

                {/* Floating Satellite Badge 3 (Bottom Right) */}
                <div className="absolute bottom-3 -right-1 sm:-right-4 px-2.5 py-1 rounded-full bg-[#1c120a]/90 border border-[#804d2a]/50 text-[10px] font-bold text-[#ded2be] shadow-lg backdrop-blur-md animate-float-badge-3 hidden sm:flex items-center gap-1.5 z-20">
                  <Truck className="w-3 h-3 text-[#c8864e]" />
                  <span>{isAr ? 'يليدين وزر إكسبريس' : 'Yalidine & ZR Prêts'}</span>
                </div>

                <AkiraMascot 
                  size={185} 
                  pose="hero" 
                  showSpeechBubble={true} 
                  interactive={true} 
                />
              </div>

              <div className="pt-3 border-t border-[rgba(230,185,141,0.12)] text-center text-xs text-[#ded2be]">
                <p className="leading-snug">
                  {isAr 
                    ? 'يراقب طلبياتك في الـ 58 ولاية، يكتشف الأرقام الوهمية ويقلل الراجع بنسبة تفوق 30%.' 
                    : 'Surveille vos commandes, élimine les numéros fantômes et prévient les retours coûteux.'}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Real Product UI in App-Frame */}
        <div id="demo-window" className="mt-14 sm:mt-20 flex justify-center">
          <HomeAppPreview language={language} />
        </div>
      </section>

      {/* =========================================================================
          2. CINEMATIC LIVE 58-WILAYAS DISPATCH TICKER (Continuous flowing data-stream)
      ========================================================================= */}
      <HomeLiveTicker language={language} />

      {/* =========================================================================
          3. IMPACT PROOF BAND
      ========================================================================= */}
      <section className="relative z-10 py-12 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto border-b border-[rgba(230,185,141,0.14)]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-black text-[#c8864e] font-mono">31%</div>
            <div className="text-xs text-[#ded2be] mt-1">{isAr ? 'انخفاض في الطرود الراجعة' : 'Baisse des colis retournés'}</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-[#fbf7f0] font-mono">58</div>
            <div className="text-xs text-[#ded2be] mt-1">{isAr ? 'ولاية مغطاة (Stop-Desk ومنزل)' : 'Wilayas couvertes en direct'}</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono">+162 800</div>
            <div className="text-xs text-[#ded2be] mt-1">{isAr ? 'دينار موفر لكل تاجر شهرياً' : 'DZD épargnés / marchand / mois'}</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-[#fbf7f0] font-mono">1 Clic</div>
            <div className="text-xs text-[#ded2be] mt-1">{isAr ? 'طباعة جماعية لبوالص يليدين' : 'Bordereaux Yalidine & ZR en 1 clic'}</div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. CORE MODULES (Interactive UI Fragments)
      ========================================================================= */}
      <HomeModuleCards language={language} />

      {/* =========================================================================
          5. INTERACTIVE COD PROFIT CALCULATOR
      ========================================================================= */}
      <section className="relative z-10 py-16 px-6 sm:px-10 lg:px-16 max-w-5xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.18)] shadow-2xl space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#c8864e]">
              {isAr ? 'حاسبة الأرباح والتوفير' : 'Calculateur de Rentabilité COD'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#fbf7f0]">
              {isAr ? 'كم ستوفر مع أكيرا شهرياً؟' : 'Combien pouvez-vous économiser chaque mois ?'}
            </h2>
            <p className="text-xs sm:text-sm text-[#ded2be]">
              {isAr 
                ? 'حرك المؤشر حسب عدد طلبياتك الشهرية لتكتشف حجم التوفير المالي والزمني.'
                : 'Ajustez votre volume mensuel pour estimer vos gains nets et les retours évités.'}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#ded2be]">{isAr ? 'حجم الطلبيات الشهري :' : 'Volume de commandes par mois :'}</span>
              <strong className="text-xl font-mono text-[#c8864e] font-bold">{monthlyOrders} {isAr ? 'طلبية' : 'colis'}</strong>
            </div>
            <input 
              type="range" 
              min="100" 
              max="2000" 
              step="50"
              value={monthlyOrders}
              onChange={(e) => setMonthlyOrders(Number(e.target.value))}
              className="w-full accent-[#c8864e] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-[#1c140d] border border-[rgba(230,185,141,0.12)] text-center space-y-1">
              <span className="text-xs text-[#a69580]">{isAr ? 'طرود راجعة تم تفاديها' : 'Retours évités'}</span>
              <div className="text-2xl sm:text-3xl font-black text-[#fbf7f0] font-mono">{returnsAvoided}</div>
              <span className="text-[10px] text-emerald-400 font-semibold">{isAr ? 'طرد ناجح إضافي' : 'colis sauvés'}</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#1c140d] border border-emerald-500/30 text-center space-y-1">
              <span className="text-xs text-emerald-400 font-bold">{isAr ? 'أموال مسترجعة في جيبك' : 'Économies nettes'}</span>
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">+{moneySavedDZD.toLocaleString()} <span className="text-xs">DZD</span></div>
              <span className="text-[10px] text-[#ded2be]">{isAr ? 'تكاليف شحن راجع ملغاة' : 'frais de retour épargnés'}</span>
            </div>
            <div className="p-5 rounded-2xl bg-[#1c140d] border border-[rgba(230,185,141,0.12)] text-center space-y-1">
              <span className="text-xs text-[#a69580]">{isAr ? 'وقت موفر في العمل' : 'Temps gagné'}</span>
              <div className="text-2xl sm:text-3xl font-black text-[#c8864e] font-mono">{hoursSaved}h</div>
              <span className="text-[10px] text-[#ded2be]">{isAr ? 'ساعات مخصصة للمبيعات' : 'heures de gestion en moins'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. 58-WILAYA COURIER COMPARISON MATRIX
      ========================================================================= */}
      <section className="relative z-10 py-16 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#c8864e]">
            {isAr ? 'شبكة التوصيل الوطنية' : 'Réseau Transporteurs 58 Wilayas'}
          </span>
          <h2 className="text-3xl font-black text-[#fbf7f0]">
            {isAr ? 'مقارنة أسعار ونسب التوصيل' : 'Comparatif Stop-Desk vs Domicile'}
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {Object.entries(wilayaData).map(([code, item]) => (
            <button
              key={code}
              onClick={() => setSelectedWilaya(code)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedWilaya === code 
                  ? 'bg-[#804d2a] text-[#fbf7f0] border border-[#c8864e]' 
                  : 'bg-[#140f0b] text-[#ded2be] border border-[rgba(230,185,141,0.15)] hover:border-[#c8864e]/50'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="max-w-2xl mx-auto p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.16)] space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-[rgba(230,185,141,0.1)]">
            <strong className="text-lg text-[#fbf7f0]">{wilayaData[selectedWilaya].name}</strong>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold font-mono">
              {isAr ? `نسبة النجاح: ${wilayaData[selectedWilaya].rate}` : `Succès: ${wilayaData[selectedWilaya].rate}`}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#1c140d] space-y-1">
              <span className="text-[#a69580]">{isAr ? 'استلام من المكتب (Stop-Desk) :' : 'Retrait Agence (Stop-Desk) :'}</span>
              <div className="text-xl font-mono font-bold text-[#fbf7f0]">{wilayaData[selectedWilaya].stopDesk}</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1c140d] space-y-1">
              <span className="text-[#a69580]">{isAr ? 'توصيل للمنزل (Domicile) :' : 'Livraison à Domicile :'}</span>
              <div className="text-xl font-mono font-bold text-[#c8864e]">{wilayaData[selectedWilaya].home}</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. MERCHANT TESTIMONIALS
      ========================================================================= */}
      <section className="relative z-10 py-16 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#c8864e]">
            {isAr ? 'آراء التجار الجزائريين' : 'Témoignages Marchands'}
          </span>
          <h2 className="text-3xl font-black text-[#fbf7f0]">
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
                  <strong className="text-[#fbf7f0] block">{t.name}</strong>
                  <span className="text-[11px] text-[#a69580]">{t.store}</span>
                </div>
                <span className="text-[11px] text-[#c8864e] font-mono">{t.city}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          8. PRICING PLANS IN DZD
      ========================================================================= */}
      <section className="relative z-10 py-16 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#c8864e]">
            {isAr ? 'الأسعار بالدينار الجزائري DZD' : 'Tarifs Clairs en DZD'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#fbf7f0]">
            {isAr ? 'خطط بسيطة تدفع ثمنها من أول أسبوع' : 'Rentabilisé dès la première semaine'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-6 flex flex-col justify-between hover:border-[#804d2a]/50 transition">
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#fbf7f0]">{isAr ? 'البداية (Starter)' : 'Formule Starter'}</h3>
              <div className="text-3xl font-black text-[#fbf7f0] font-mono">4,900 <span className="text-xs text-[#a69580]">DZD / {isAr ? 'شهر' : 'mois'}</span></div>
              <p className="text-xs text-[#ded2be]">{isAr ? 'للتجار في بداية نشاطهم حتى 250 طرد شهرياً.' : 'Idéal pour démarrer jusqu\'à 250 commandes/mois.'}</p>
            </div>
            <Link to="/register" className="w-full py-3 rounded-xl bg-[#1c140d] hover:bg-[#251910] text-[#fbf7f0] text-xs font-bold text-center border border-[rgba(230,185,141,0.15)] transition">
              {isAr ? 'ابدأ تجربة مجانية' : 'Démarrer l\'essai'}
            </Link>
          </div>

          <div className="p-7 rounded-3xl bg-gradient-to-b from-[#1c120a] to-[#120c08] border-2 border-[#c8864e] space-y-6 shadow-2xl relative flex flex-col justify-between">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#804d2a] text-[#fbf7f0] text-[10px] font-bold uppercase tracking-wider">
              {isAr ? 'الأكثر طلباً' : 'Recommandé'}
            </span>
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#c8864e]">{isAr ? 'المحترف (Pro)' : 'Formule Pro'}</h3>
              <div className="text-3xl font-black text-[#fbf7f0] font-mono">7,900 <span className="text-xs text-[#a69580]">DZD / {isAr ? 'شهر' : 'mois'}</span></div>
              <p className="text-xs text-[#ded2be]">{isAr ? 'للمتاجر النشطة حتى 1 000 طرد مع بوالص غير محدودة.' : 'Pour les marques en croissance jusqu\'à 1 000 commandes/mois.'}</p>
            </div>
            <Link to="/register" className="w-full py-3 rounded-xl bg-gradient-to-r from-[#804d2a] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] text-xs font-bold text-center shadow-lg transition">
              {isAr ? 'تجربة المحترف مجاناً' : 'Démarrer l\'essai Pro'}
            </Link>
          </div>

          <div className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-6 flex flex-col justify-between hover:border-[#804d2a]/50 transition">
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#fbf7f0]">{isAr ? 'المتوسع (Scaler)' : 'Formule Scaler'}</h3>
              <div className="text-3xl font-black text-[#fbf7f0] font-mono">12,900 <span className="text-xs text-[#a69580]">DZD / {isAr ? 'شهر' : 'mois'}</span></div>
              <p className="text-xs text-[#ded2be]">{isAr ? 'لحجم مبيعات ضخم مع فريق عمل ودعم فني مخصص.' : 'Pour les gros volumes sans limite et équipe dédiée.'}</p>
            </div>
            <Link to="/contact" className="w-full py-3 rounded-xl bg-[#1c140d] hover:bg-[#251910] text-[#fbf7f0] text-xs font-bold text-center border border-[rgba(230,185,141,0.15)] transition">
              {isAr ? 'تواصل معنا' : 'Contacter pour Démo'}
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. FAQ ACCORDION
      ========================================================================= */}
      <section className="relative z-10 py-16 px-6 sm:px-10 lg:px-16 max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#c8864e]">FAQ</span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#fbf7f0]">
            {isAr ? 'أسئلة شائعة من التجار' : 'Questions Fréquentes'}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-2xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="w-full p-5 text-left rtl:text-right flex justify-between items-center text-xs sm:text-sm font-bold text-[#fbf7f0] hover:text-[#c8864e] transition cursor-pointer"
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
      </section>

      {/* =========================================================================
          10. CLOSING CTA SECTION
      ========================================================================= */}
      <section className="relative z-10 py-16 px-6 sm:px-10 lg:px-16 max-w-5xl mx-auto">
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-[#24160e] via-[#1a100a] to-[#0a0705] border border-[#804d2a]/50 shadow-2xl text-center space-y-6">
          <h3 className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight max-w-2xl mx-auto">
            {isAr ? 'جاهز لحماية تجارتك وزيادة مبيعاتك في الجزائر؟' : 'Prêt à sécuriser vos expéditions sur les 58 wilayas ?'}
          </h3>
          <p className="text-xs sm:text-sm text-[#ded2be] max-w-xl mx-auto">
            {isAr 
              ? 'انضم لأكثر من 1 200 تاجر جزائري يسترجعون أموالهم ويتفادون الطرود الراجعة مع أكيرا.' 
              : 'Rejoignez plus de 1 200 marchands algériens qui ont réduit leurs retours de plus de 30% dès le premier mois.'}
          </p>
          <div className="pt-2 flex justify-center">
            <Link
              to="/register"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#804d2a] via-[#9e5d32] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] font-bold text-sm transition shadow-xl shadow-[#804d2a]/30 border border-[#e6b98d]/40 flex items-center gap-2"
            >
              <span>{isAr ? 'ابدأ تجربتك المجانية لـ 14 يوماً' : 'Démarrer mon Essai Gratuit de 14 Jours'}</span>
              <ArrowUpRight className="w-4 h-4 rtl:rotate-90" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          11. FLYING AKIRA ROBOT SCROLL FOLLOWER (SINGLE INSTANCE)
      ========================================================================= */}
      <HomeScrollCompanion language={language} />

    </div>
  );
}
