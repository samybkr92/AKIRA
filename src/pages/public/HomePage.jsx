import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Check, 
  Truck, 
  ShieldCheck, 
  MessageSquare, 
  DollarSign, 
  ChevronDown, 
  Star, 
  Sparkles, 
  Radar, 
  PackageCheck,
  TrendingUp,
  MapPin
} from 'lucide-react';
import HomeAppPreview from '../../components/common/HomeAppPreview';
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
    <div className="relative min-h-screen bg-[#070605] text-[#fbf7f0] selection:bg-[#804d2a] selection:text-[#fbf7f0] overflow-hidden font-sans">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#804d2a]/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-[#c8864e]/5 rounded-full blur-[130px]" />
      </div>

      {/* =========================================================================
          1. HERO SECTION (1 Screen Height, 1440x900 aware, Equal Edges)
      ========================================================================= */}
      <section className="relative z-10 pt-10 sm:pt-16 pb-16 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18120c] border border-[rgba(230,185,141,0.2)] text-xs font-semibold text-[#c8864e] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              {isAr ? 'الذكاء التجاري لـ 58 ولاية • كشف الراجع آلياً' : isEn ? 'ALGERIAN COMMERCE INTELLIGENCE • 58 WILAYAS' : "L'INTELLIGENCE COMMERCE ALGÉRIENNE • 58 WILAYAS"}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#fbf7f0] tracking-tight leading-[1.08]">
            {isAr ? (
              <>
                كل طلبية دفع عند الاستلام.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d89758] to-[#c8864e]">
                  قرار تجاري رابح.
                </span>
              </>
            ) : isEn ? (
              <>
                Every COD order.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d89758] to-[#c8864e]">
                  A profitable decision.
                </span>
              </>
            ) : (
              <>
                Chaque commande COD.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d89758] to-[#c8864e]">
                  Une décision rentable.
                </span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg text-[#ded2be] max-w-2xl mx-auto leading-relaxed">
            {isAr 
              ? 'تخلص نهائياً من الطرود الراجعة وأرقام الهاتف الوهمية. يحلل أكيرا طلبياتك آنياً، يرسل رسائل تأكيد ذكية بالدارجة عبر واتساب، ويطبع بوالص الشحن ليليدين وزر إكسبريس بنقرة واحدة.'
              : isEn
              ? 'Stop losing margins to phantom numbers and failed deliveries. Akira scores order risk in real time, automates WhatsApp confirmations in Darija, and prints 1-click Yalidine labels.'
              : 'Fini les retours coûteux et les numéros fantômes. Akira analyse vos commandes en temps réel, automatise les confirmations WhatsApp en Darija et génère vos bordereaux d\'expédition Yalidine et ZR Express en 1 clic.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/register"
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#804d2a] via-[#9e5d32] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] font-bold text-sm shadow-xl shadow-[#804d2a]/30 border border-[#e6b98d]/30 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>{isAr ? 'بدء التجربة المجانية لـ 14 يوماً' : isEn ? 'Start 14-Day Free Trial' : 'Démarrer mon Essai Gratuit'}</span>
              <ArrowUpRight className="w-4 h-4 rtl:rotate-90" />
            </Link>

            <a
              href="#demo-window"
              className="px-6 py-3.5 rounded-2xl bg-[#140e0a] hover:bg-[#201610] text-[#ded2be] hover:text-[#fbf7f0] font-semibold text-sm border border-[rgba(230,185,141,0.18)] transition-all flex items-center gap-2"
            >
              <span>{isAr ? 'معاينة النظام التفاعلي' : isEn ? 'Explore Interactive Demo' : 'Explorer la Démo Interactive'}</span>
              <ChevronDown className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-xs text-[#a69580]">
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? '14 يوماً وصول كامل' : '14 jours d\'accès complet'}</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'بدون بطاقة بنكية' : 'Sans carte bancaire'}</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? '58 ولاية جاهزة' : '58 Wilayas connectées'}</span>
          </div>

        </div>

        {/* Real Product UI in App-Frame */}
        <div id="demo-window" className="mt-12 sm:mt-16 flex justify-center">
          <HomeAppPreview language={language} />
        </div>
      </section>

      {/* =========================================================================
          2. IMPACT PROOF BAND
      ========================================================================= */}
      <section className="relative z-10 py-12 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto border-y border-[rgba(230,185,141,0.14)]">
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
          3. CORE MODULES
      ========================================================================= */}
      <section className="relative z-10 py-16 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-[#c8864e]">
            {isAr ? 'الوحدات التشغيلية الثلاث' : 'Trois Piliers Stratégiques'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#fbf7f0] tracking-tight">
            {isAr ? 'نظام مصمم لواقع التجارة الإلكترونية الجزائرية' : 'Conçu pour le terrain algérien'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-4 hover:border-[#804d2a]/50 transition">
            <div className="w-12 h-12 rounded-2xl bg-[#804d2a]/20 border border-[#804d2a]/30 text-[#c8864e] flex items-center justify-center">
              <Radar className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono text-[#a69580]">01 // RADAR ANTI-RETOUR</div>
            <h3 className="text-xl font-bold text-[#fbf7f0]">
              {isAr ? 'كشف الأرقام المشبوهة والطلبيات الوهمية' : 'Détection prédictive des retours'}
            </h3>
            <p className="text-xs text-[#ded2be] leading-relaxed">
              {isAr 
                ? 'فحص فوري لصيغة الرقم ومطابقة الشبكة (موبيليس، جيزي، أوريدو) قبل الشحن، مما يوفر عليك مصاريف الراجع.'
                : 'Scoring instantané de la ligne téléphonique et détection des doublons pour sécuriser chaque commande avant l\'expédition.'}
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-4 hover:border-[#804d2a]/50 transition">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono text-[#a69580]">02 // RELANCES WHATSAPP DARIJA</div>
            <h3 className="text-xl font-bold text-[#fbf7f0]">
              {isAr ? 'تأكيد الطلبات بالدارجة والفرنسية' : 'Confirmation chaleureuse en Darija'}
            </h3>
            <p className="text-xs text-[#ded2be] leading-relaxed">
              {isAr 
                ? 'رسائل آلية لطيفة بالدارجة الجزائرية تؤكد العنوان والبلدية، وتقترح الاستلام من المكتب (Stop-Desk) بنقرة واحدة.'
                : 'Messages automatisés engageants pour valider la commune exacte et proposer le Stop-Desk pour un taux de succès maximal.'}
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-4 hover:border-[#804d2a]/50 transition">
            <div className="w-12 h-12 rounded-2xl bg-[#804d2a]/20 border border-[#804d2a]/30 text-[#c8864e] flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono text-[#a69580]">03 // 58 WILAYAS ROUTING</div>
            <h3 className="text-xl font-bold text-[#fbf7f0]">
              {isAr ? 'ربط مباشر مع يليدين وزر إكسبريس' : 'Connecteurs APIs Yalidine & ZR'}
            </h3>
            <p className="text-xs text-[#ded2be] leading-relaxed">
              {isAr 
                ? 'توليد بوالص الشحن الحرارية الرسمية A6 دفعة واحدة ومزامنة حالة الطرود آلياً بدون إدخال يدوي.'
                : 'Impression en 1 clic de bordereaux A6 thermiques officiels avec code-barres et suivi de livraison en temps réel.'}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. INTERACTIVE COD PROFIT CALCULATOR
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
          5. 58-WILAYA COURIER COMPARISON MATRIX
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
          6. MERCHANT TESTIMONIALS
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
            <div key={idx} className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-4 flex flex-col justify-between">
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
          7. PRICING PLANS IN DZD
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
          <div className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-6 flex flex-col justify-between">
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

          <div className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-6 flex flex-col justify-between">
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
          8. FAQ ACCORDION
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
          9. CLOSING CTA SECTION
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

    </div>
  );
}
