import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Target, 
  Shield, 
  HeartHandshake, 
  ArrowUpRight, 
  Check, 
  Sparkles, 
  MapPin, 
  TrendingUp, 
  Building2, 
  ShieldCheck 
} from 'lucide-react';
import HalftoneWaveBackground from '../../components/common/HalftoneWaveBackground';
import AkiraMascot from '../../components/common/AkiraMascot';
import { useAkira } from '../../context/AkiraContext';

export default function AboutPage() {
  const { language } = useAkira();
  const isAr = language === 'ar';

  const values = [
    {
      icon: Target,
      title: isAr ? 'دقة حسابية وخوارزمية' : 'Précision Algorithmique',
      description: isAr
        ? 'لا مكان للتخمين أو النسب العشوائية. يستند تنقيط المخاطر وتوجيه الشحن على بيانات واقعية مجمعة من الـ 58 ولاية.'
        : 'Pas d\'approximations ni de pourcentages vagues. Le scoring de risque et le routage des transporteurs s\'appuient sur des données de livraison réelles à travers 58 wilayas.'
    },
    {
      icon: Shield,
      title: isAr ? 'سيادة وسرية البيانات' : 'Souveraineté des Données',
      description: isAr
        ? 'كل متجر معزول تماماً ومحمي. قوائم زبائنك، هواتفهم، وهوامش ربحك ملك لك وحدك ولن يتم بيعها أو مشاركتها أبداً.'
        : 'Chaque espace marchand est strictement cloisonné. Vos fichiers clients, numéros et marges vous appartiennent exclusivement — jamais revendus, jamais partagés.'
    },
    {
      icon: HeartHandshake,
      title: isAr ? 'مصمم للواقع الميداني الجزائري' : 'Conçu pour la Réalité Algérienne',
      description: isAr
        ? 'مبني منذ اليوم الأول ليلائم عادات الاستلام من المكاتب، التأكيد بالدارجة عبر واتساب، الدفع بالبطاقة الذهبية، والربط المباشر مع يليدين وزر إكسبريس.'
        : 'Pensé dès le premier jour pour les habitudes de retrait Stop-Desk, les confirmations en Darija, les paiements Edahabia / CIB et les APIs directes de transport.'
    },
    {
      icon: TrendingUp,
      title: isAr ? 'تركيز مطلق على الربح الصافي' : 'Obsession du Profit Net',
      description: isAr
        ? 'لا نقيس النجاح بعدد الطلبات الوهمية، بل بحجم الدينارات المحصلة فعلياً في حسابك بعد خصم كافة مصاريف الشحن والراجع.'
        : 'Nous ne mesurons pas le succès au volume de commandes brutes, mais au volume de Dinars effectivement encaissés après déduction des frais transporteurs.'
    }
  ];

  return (
    <div className="about-page font-sans text-[#fbf7f0] min-h-screen">
      
      {/* Hero Section with Halftone Background */}
      <HalftoneWaveBackground
        className="pt-28 pb-20 px-6 sm:px-12 relative overflow-hidden"
        bgColor="#0a0806"
        dotColor="245, 239, 230"
        accentColor="200, 134, 78"
      >
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
          
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#18130e]/90 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold tracking-wider uppercase backdrop-blur-md shadow-lg shadow-black/40 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isAr ? 'مهمتنا ورؤيتنا' : 'Mission & Raison d\'Être'}</span>
          </div>

          <h1 
            className="text-4xl sm:text-6xl md:text-7xl font-black text-[#fbf7f0] tracking-tight leading-[1.08] max-w-4xl"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            {isAr ? (
              <>نبني البنية التحتية لتجارة <span className="text-[#c8864e]">جزائرية جادة ومربحة</span>.</>
            ) : (
              <>Bâtir l'infrastructure du <span className="text-[#c8864e]">commerce sérieux</span> en Algérie.</>
            )}
          </h1>

          <p className="mt-6 text-base sm:text-xl text-[#ded2be] max-w-2xl leading-relaxed">
            {isAr
              ? 'الدفع عند الاستلام هو شريان التجارة في الجزائر، لكن نسبة الطرود الراجعة (25% إلى 35%) استنزفت أرباح التجار لسنوات. تأسست أكيرا لتمنحك الوضوح، الأتمتة، والتحكم المطلق.'
              : 'Le Cash-on-Delivery représente 95% des transactions en Algérie, mais les 25% à 35% de retours détruisent silencieusement la rentabilité des marchands. Akira existe pour transformer ce chaos en certitude.'}
          </p>

          <div className="mt-8">
            <AkiraMascot size={80} mood="happy" showGlow={true} />
          </div>

        </div>
      </HalftoneWaveBackground>

      {/* Narrative & Standard Split */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left: Our Story */}
          <div className="lg:col-span-7 bg-[#140f0b] border border-[rgba(230,185,141,0.18)] rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#c8864e]">
                {isAr ? 'قصتنا الميدانية' : 'Notre Histoire'}
              </span>
              <h2 
                className="text-2xl sm:text-4xl font-black text-[#fbf7f0] tracking-tight"
                style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
              >
                {isAr ? 'وُلدنا من واقع المعاناة الحقيقية للتاجر الجزائري.' : 'Née des réalités et des luttes du terrain algérien.'}
              </h2>
              <p className="text-sm sm:text-base text-[#ded2be] leading-relaxed">
                {isAr
                  ? 'شاهدنا تجاراً موهوبين في الجزائر العاصمة، وهران، قسنطينة، سطيف وغيرها ينفقون مئات آلاف الدنانير على إعلانات تيك توك وميتا، ليتفاجأوا بتبخر أرباحهم بسبب أرقام وهمية، زبائن لا يردون، وتأخير في تحصيل مستحقات الشحن.'
                  : 'Nous avons vu des marchands exceptionnels à Alger, Oran, Constantine et Sétif investir des millions de centimes dans des campagnes publicitaires, pour voir leurs marges anéanties par des faux numéros, des adresses imprécises et des litiges de transport.'}
              </p>
              <p className="text-sm sm:text-base text-[#ded2be] leading-relaxed">
                {isAr
                  ? 'يستبدل أكيرا جداول الإكسيل الفوضوية ومكالمات الهاتف المجهدة بنظام تشغيل متكامل: مكان واحد لتأكيد الزبائن، طباعة البوردرو، استرجاع السلات المتروكة، وتتبع أرباحك الصافية.'
                  : 'Akira remplace les fichiers Excel éparpillés et les appels manuels par un système d\'exploitation unifié : un seul cockpit pour valider les acheteurs, générer les bordereaux, relancer sur WhatsApp et mesurer votre rentabilité réelle.'}
              </p>
            </div>

            <div className="pt-4">
              <Link
                to="/features"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold text-xs shadow-lg shadow-[#804d2a]/30 transition"
              >
                <span>{isAr ? 'استكشف مزايا أكيرا' : 'Découvrir nos fonctionnalités'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: The Akira Standard */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#1a120c] to-[#120e0a] border border-[#804d2a]/40 rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.15)] pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#c8864e]">
                    {isAr ? 'ميثاق الجودة' : 'Engagement Qualité'}
                  </span>
                  <h3 
                    className="text-xl font-bold text-[#fbf7f0] mt-1"
                    style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                  >
                    {isAr ? 'معايير أكيرا الصارمة' : 'Le Standard Akira'}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/40 text-[10px] font-bold font-mono">
                  DZ // 2026
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  isAr ? 'ربط رسمي ومباشر مع خوادم يليدين وزر إكسبريس' : 'Connexion API directe avec Yalidine Express & ZR Express',
                  isAr ? 'فوترة شفافة بالدينار الجزائري عبر بوابة شارجيلي باي' : 'Paiements 100% en DZD via Chargily Pay (Edahabia & CIB)',
                  isAr ? 'تغطية شاملة لكل الـ 58 ولاية من اليوم الأول' : 'Prise en charge intégrale des 58 Wilayas sans exception',
                  isAr ? 'فريق دعم تقني محلي متواجد في الجزائر العاصمة' : 'Support client dédié et réactif basé à Alger (Cyberpark)'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="text-xs sm:text-sm text-[#ded2be]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[rgba(230,185,141,0.12)] flex items-center justify-between text-xs text-[#a69580]">
              <span className="font-mono text-[10px] uppercase tracking-wider">Algérie Commerce OS</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                100% Opérationnel
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* 4 Pillars Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#c8864e]">
            {isAr ? 'المبادئ التوجيهية' : 'Principes Directeurs'}
          </span>
          <h2 
            className="text-3xl sm:text-4xl font-black text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            {isAr ? 'ما يوجه كل سطر برمجي نكتبه.' : 'Ce qui guide chaque ligne de code.'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div 
                key={idx}
                className="bg-[#140f0b] border border-[rgba(230,185,141,0.15)] hover:border-[#804d2a]/50 rounded-3xl p-6 sm:p-7 space-y-4 shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#804d2a]/20 border border-[#804d2a]/30 text-[#c8864e] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 
                    className="text-lg font-bold text-[#fbf7f0] tracking-tight"
                    style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                  >
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#ded2be]/80 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
