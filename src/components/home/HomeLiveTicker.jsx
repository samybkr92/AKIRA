import React from 'react';
import { Package, ShieldCheck, Truck, Zap, MapPin, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export default function HomeLiveTicker({ language }) {
  const isAr = language === 'ar';
  const isEn = language === 'en';

  const row1ItemsFr = [
    { type: 'delivered', tag: 'Livraison 24h', text: '16 Alger (Bab Ezzouar) • 6 800 DZD • Yalidine Stop-Desk' },
    { type: 'saved', tag: 'Anti-Retour', text: '09 Blida (Boufarik) • Numéro fantôme bloqué • 1 100 DZD économisés' },
    { type: 'confirmed', tag: 'WhatsApp Darija', text: '31 Oran (Es Senia) • Client a validé le retrait en Agence' },
    { type: 'label', tag: 'Bordereau A6', text: '19 Sétif (El Eulma) • ZR Express prêt à expédier • 14 500 DZD' },
    { type: 'delivered', tag: 'Succès 96%', text: '25 Constantine (Khroub) • Colis remis au client' },
    { type: 'saved', tag: 'Radar COD', text: '30 Ouargla (Hassi Messaoud) • Stop-Desk activé automatiquement' },
    { type: 'confirmed', tag: 'Auto-Sync', text: '15 Tizi Ouzou • Statut mis à jour en direct' }
  ];

  const row1ItemsAr = [
    { type: 'delivered', tag: 'تم التوصيل 24h', text: '16 الجزائر (باب الزوار) • 6 800 دج • يليدين Stop-Desk' },
    { type: 'saved', tag: 'كشف الاحتيال', text: '09 البليدة (بوفاريك) • تم حظر رقم وهمي • وفرت 1 100 دج' },
    { type: 'confirmed', tag: 'واتساب بالدارجة', text: '31 وهران (السانية) • الزبون أكد الاستلام من المكتب' },
    { type: 'label', tag: 'بوليصة A6', text: '19 سطيف (العلمة) • زر إكسبريس جاهز للشحن • 14 500 دج' },
    { type: 'delivered', tag: 'نجاح 96%', text: '25 قسنطينة (الخروب) • تم تسليم الطرد بنجاح' },
    { type: 'saved', tag: 'رادار أكيرا', text: '30 ورقلة (حاسي مسعود) • توجيه مباشر نحو Stop-Desk' },
    { type: 'confirmed', tag: 'مزامنة فورية', text: '15 تيزي وزو • تحديث حالة الشحنة آنياً' }
  ];

  const row2ItemsFr = [
    { icon: ShieldCheck, text: 'Score de fiabilité 98/100 sur 0550 12 34 89 (Ooredoo DZ)' },
    { icon: Truck, text: '58 Wilayas connectées en direct aux APIs Yalidine & ZR Express' },
    { icon: Zap, text: 'Bordereaux A6 thermiques officiels avec code-barres en 1 clic' },
    { icon: CheckCircle2, text: 'Confirmation automatique WhatsApp en Darija algérienne' },
    { icon: Package, text: 'Stop-Desk recommandé : 22% de retours en moins au Sud' },
    { icon: Zap, text: '+162 800 DZD épargnés en moyenne par marchand chaque mois' }
  ];

  const row2ItemsAr = [
    { icon: ShieldCheck, text: 'درجة أمان 98/100 على الرقم 0550 12 34 89 (أوريدو الجزائر)' },
    { icon: Truck, text: '58 ولاية كاملة مربوطة مباشرة مع يليدين وزر إكسبريس' },
    { icon: Zap, text: 'طباعة بوالص الشحن الحرارية A6 مع كود بار بنقرة واحدة' },
    { icon: CheckCircle2, text: 'تأكيد الطلبيات تلقائياً برسائل الدارجة عبر واتساب' },
    { icon: Package, text: 'تفعيل الاستلام من المكتب يخفض الراجع بـ 22% في ولايات الجنوب' },
    { icon: Zap, text: 'توفير أكثر من 162 800 دج شهرياً في مصاريف الشحن الراجع' }
  ];

  const row1 = isAr ? row1ItemsAr : row1ItemsFr;
  const row2 = isAr ? row2ItemsAr : row2ItemsFr;

  return (
    <div className="relative py-8 overflow-hidden border-y border-[rgba(230,185,141,0.12)] bg-[#0c0906]/80 backdrop-blur-md select-none font-sans">
      
      {/* Side gradient feather masks */}
      <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[#070605] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[#070605] to-transparent z-10 pointer-events-none" />

      {/* Row 1: Fast moving order flow */}
      <div className="flex overflow-hidden py-1.5">
        <div className="animate-marquee-left flex items-center gap-4 text-xs font-mono">
          {[...row1, ...row1].map((item, idx) => (
            <div 
              key={idx}
              className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#18120c] border border-[rgba(230,185,141,0.14)] text-[#ded2be] hover:border-[#c8864e]/60 hover:text-white transition cursor-default shrink-0"
            >
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase font-sans ${
                item.type === 'delivered' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' :
                item.type === 'saved' ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30' :
                item.type === 'confirmed' ? 'bg-blue-500/15 text-sky-400 border border-blue-500/30' :
                'bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/40'
              }`}>
                {item.tag}
              </span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Reverse moving telemetry flow */}
      <div className="flex overflow-hidden py-1.5 mt-1">
        <div className="animate-marquee-right flex items-center gap-4 text-xs">
          {[...row2, ...row2].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#140e0a] border border-white/[0.06] text-[#a69580] hover:text-[#fbf7f0] hover:border-[#804d2a]/50 transition cursor-default shrink-0"
              >
                <Icon className="w-3.5 h-3.5 text-[#c8864e] shrink-0" />
                <span className="font-medium text-[11px] sm:text-xs">{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

