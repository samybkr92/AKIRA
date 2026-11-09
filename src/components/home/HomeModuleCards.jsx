import React from 'react';
import { Radar, MessageSquare, Truck, ShieldCheck, Check, ArrowRight, Barcode } from 'lucide-react';

export default function HomeModuleCards({ language }) {
  const isAr = language === 'ar';
  const isEn = language === 'en';

  return (
    <section className="relative z-10 py-16 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto space-y-10 font-sans">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-[#c8864e]">
          {isAr ? 'الوحدات التشغيلية الثلاث' : 'Trois Piliers Stratégiques'}
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-[#fbf7f0] tracking-tight">
          {isAr ? 'نظام مصمم لواقع التجارة الإلكترونية الجزائرية' : 'Conçu pour le terrain algérien'}
        </h2>
        <p className="text-xs sm:text-sm text-[#ded2be]">
          {isAr 
            ? 'حلول تقنية عملية تم اختبارها لحماية أرباحك وتفادي خسائر التوصيل في الـ 58 ولاية.'
            : 'Des mécanismes concrets conçus pour sécuriser votre trésorerie et éliminer les retours de colis.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Module 1: Radar Anti-Retour */}
        <div className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-6 hover:border-[#804d2a]/50 transition shadow-xl flex flex-col justify-between group">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#804d2a]/20 border border-[#804d2a]/30 text-[#c8864e] flex items-center justify-center group-hover:scale-110 transition duration-300">
              <Radar className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono text-[#a69580]">01 // RADAR ANTI-RETOUR</div>
            <h3 className="text-xl font-bold text-[#fbf7f0]">
              {isAr ? 'كشف الأرقام المشبوهة والطلبيات الوهمية' : 'Détection prédictive des retours'}
            </h3>
            <p className="text-xs text-[#ded2be] leading-relaxed">
              {isAr 
                ? 'فحص فوري لصيغة الرقم ومطابقة الشبكة (موبيليس، جيزي، أوريدو) قبل الشحن، مما يوفر عليك مصاريف الراجع.'
                : 'Scoring instantané de la ligne téléphonique et détection des doublons pour sécuriser chaque commande avant expédition.'}
            </p>
          </div>

          {/* Interactive UI Fragment: Radar Phone Check */}
          <div className="p-4 rounded-2xl bg-[#1a120b] border border-[rgba(230,185,141,0.1)] space-y-2 text-xs">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#a69580]">{isAr ? 'فحص تلقائي للرقم :' : 'Scoring automatique :'}</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold font-mono">98/100 Fiable</span>
            </div>
            <div className="p-2 rounded-xl bg-[#0f0a06] border border-white/[0.05] flex items-center justify-between">
              <span className="font-mono text-[#fbf7f0]">0550 12 34 89</span>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                <Check className="w-3 h-3" /> Ooredoo DZ
              </span>
            </div>
          </div>
        </div>

        {/* Module 2: WhatsApp Darija Confirmations */}
        <div className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-6 hover:border-[#804d2a]/50 transition shadow-xl flex flex-col justify-between group">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition duration-300">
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

          {/* Interactive UI Fragment: WhatsApp Chat Bubble */}
          <div className="p-4 rounded-2xl bg-[#0d1a12] border border-emerald-500/20 space-y-2 text-xs">
            <div className="flex items-center gap-2 pb-1.5 border-b border-emerald-500/15">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-bold text-emerald-400">WhatsApp DZ Bot</span>
            </div>
            <p className="text-[11px] text-[#ded2be] italic leading-tight">
              {isAr ? '"سلام خويا، طلبيتك في وهران واجدة. تفضل الاستلام من المكتب (Stop-Desk) بـ 500 دج ؟"' : '"Salam ! Votre commande sur Alger est prête. Voulez-vous le retrait en agence Stop-Desk à 450 DZD ?"'}
            </p>
            <div className="flex gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">✓ Stop-Desk (450 DZD)</span>
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.05] text-[#a69580] text-[10px]">Domicile</span>
            </div>
          </div>
        </div>

        {/* Module 3: 58 Wilayas Yalidine & ZR Express Routing */}
        <div className="p-7 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] space-y-6 hover:border-[#804d2a]/50 transition shadow-xl flex flex-col justify-between group">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#804d2a]/20 border border-[#804d2a]/30 text-[#c8864e] flex items-center justify-center group-hover:scale-110 transition duration-300">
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

          {/* Interactive UI Fragment: A6 Thermal Label */}
          <div className="p-3.5 rounded-2xl bg-[#f8f5ee] text-[#120d09] space-y-2 text-xs shadow-lg font-sans">
            <div className="flex justify-between items-center border-b border-black/10 pb-1.5">
              <span className="font-black text-[11px] tracking-wider text-[#804d2a]">YALIDINE EXPRESS</span>
              <span className="font-mono text-[10px] font-bold">16 ALGER // BAB EZZOUAR</span>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-[10px] text-gray-500 uppercase font-bold">Colis COD</div>
                <div className="font-bold text-xs">#DZ-8941 • 6 800 DZD</div>
              </div>
              <Barcode className="w-10 h-6 text-black" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

