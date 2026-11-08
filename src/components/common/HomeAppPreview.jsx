import React, { useState } from 'react';
import { 
  ShieldCheck, 
  MessageSquare, 
  Printer, 
  DollarSign, 
  CheckCircle2, 
  Check 
} from 'lucide-react';
import AkiraMascot from './AkiraMascot';

export default function HomeAppPreview({ language }) {
  const isAr = language === 'ar';
  const [heroTab, setHeroTab] = useState('antiretour');
  const [testPhone, setTestPhone] = useState('0550 12 34 89');
  const [testResult, setTestResult] = useState({
    valid: true,
    carrier: 'Ooredoo DZ (05)',
    score: 96,
    note: isAr ? 'رقم حقيقي ومؤكد — جاهز للشحن الفوري مع يليدين' : 'Numéro valide — Éligible expédition immédiate Yalidine'
  });

  const handleTestPhone = (val) => {
    setTestPhone(val);
    const clean = val.replace(/\s/g, '');
    if (/^(05|06|07)\d{8}$/.test(clean)) {
      const carrier = clean.startsWith('05') ? 'Ooredoo DZ (05)' : clean.startsWith('06') ? 'Mobilis DZ (06)' : 'Djezzy DZ (07)';
      setTestResult({
        valid: true,
        carrier,
        score: 96,
        note: isAr ? `${carrier} • رقم مطابق وجاهز للشحن الفوري` : `${carrier} • Ligne active, historique de livraison fiable`
      });
    } else {
      setTestResult({
        valid: false,
        carrier: isAr ? 'رقم مشبوه أو غير مطابق' : 'Numéro Suspect',
        score: 22,
        note: isAr ? 'تحذير: الرقم غير متطابق مع شبكات الهاتف الجزائرية' : 'Alerte: Préfixe erroné ou numéro fantôme, risque de retour élevé'
      });
    }
  };

  return (
    <div className="w-full max-w-5xl rounded-3xl bg-[#120d09] border border-[rgba(230,185,141,0.22)] shadow-2xl shadow-[#804d2a]/30 overflow-hidden text-left rtl:text-right">
      
      {/* Window Title Bar */}
      <div className="px-6 py-4 bg-[#19110b] border-b border-[rgba(230,185,141,0.12)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-3 h-3 rounded-full bg-[#804d2a]/60" />
          <span className="w-3 h-3 rounded-full bg-[#c8864e]/60" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/60" />
          <span className="text-xs font-mono text-[#a69580] ml-3 hidden sm:inline">akira-os-v4 // live-telemetry</span>
        </div>

        {/* Interactive Feature Tabs */}
        <div className="flex items-center gap-1.5 bg-[#0e0906] p-1 rounded-xl border border-[rgba(230,185,141,0.12)] text-xs">
          <button
            onClick={() => setHeroTab('antiretour')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              heroTab === 'antiretour' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isAr ? 'كشف الاحتيال' : 'Anti-Retour'}</span>
          </button>
          <button
            onClick={() => setHeroTab('whatsapp')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              heroTab === 'whatsapp' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{isAr ? 'واتساب بالدارجة' : 'WhatsApp'}</span>
          </button>
          <button
            onClick={() => setHeroTab('label')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              heroTab === 'label' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{isAr ? 'بوليصة يليدين' : 'Bordereaux'}</span>
          </button>
          <button
            onClick={() => setHeroTab('finance')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              heroTab === 'finance' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>{isAr ? 'الأرباح DZD' : 'Relevé DZD'}</span>
          </button>
        </div>
      </div>

      {/* Window Body */}
      <div className="p-6 sm:p-10 bg-gradient-to-b from-[#140e09] to-[#0d0906]">
        
        {/* VIEW 1: ANTI-RETOUR SCORER */}
        {heroTab === 'antiretour' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                  {isAr ? 'فحص آني للهواتف الجزائرية' : 'Diagnostic Algérien en Direct'}
                </span>
                <span className="text-xs text-[#a69580]">Mobilis • Djezzy • Ooredoo</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#fbf7f0]">
                {isAr ? 'فحص فوري قبل دفع أي دينار للناقل' : 'Arrêtez les commandes fantômes avant expédition'}
              </h3>
              <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
                {isAr 
                  ? 'جرب كتابة أي رقم هاتف أو اضغط على أحد الأمثلة لترى كيف يحلل أكيرا الرقم ويحسب درجة الأمان في جزء من الثانية.'
                  : 'Tapez un numéro algérien pour tester l\'algorithme d\'identification des faux numéros et voir la détection de risque en temps réel.'}
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  {['0550 12 34 89', '0661 98 76 54', '0770 45 12 88', '021 00 00 00'].map((num) => (
                    <button
                      key={num}
                      onClick={() => handleTestPhone(num)}
                      className={`px-3 py-1 rounded-full text-xs font-mono transition cursor-pointer ${
                        testPhone === num ? 'bg-[#804d2a] text-[#fbf7f0] border border-[#c8864e]' : 'bg-[#1e150f] text-[#ded2be] border border-[rgba(230,185,141,0.15)]'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={testPhone}
                  onChange={(e) => handleTestPhone(e.target.value)}
                  placeholder="0550123489"
                  className="w-full px-4 py-3 rounded-xl bg-[#0a0704] border border-[#804d2a]/50 text-[#fbf7f0] font-mono text-sm outline-none focus:border-[#c8864e]"
                />
                <div className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                  testResult.valid ? 'bg-emerald-950/25 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/25 border-rose-500/40 text-rose-300'
                }`}>
                  <div className="flex items-center gap-2">
                    {testResult.valid ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <ShieldCheck className="w-4 h-4 text-rose-400" />}
                    <span className="font-bold">{testResult.carrier}</span>
                    <span>•</span>
                    <span>{testResult.note}</span>
                  </div>
                  <span className="font-mono font-bold">{testResult.score}/100</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <AkiraMascot size={220} pose="hero" showSpeechBubble={true} interactive={true} />
            </div>
          </div>
        )}

        {/* VIEW 2: WHATSAPP CONFIRMATION IN DARIJA */}
        {heroTab === 'whatsapp' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="px-2.5 py-0.5 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold">
                {isAr ? 'رسائل واتساب ذكية بالدارجة والفرنسية' : 'Relances Automatiques en Darija & Français'}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#fbf7f0]">
                {isAr ? 'تأكيد الطلب بضغطة زر يرفع نسبة الاستلام بـ 38%' : 'La confirmation chaleureuse qui engage le client algérien'}
              </h3>
              <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
                {isAr 
                  ? 'رسالة لطيفة تصل الزبون فور الطلب لتأكيد العنوان وتحديد موعد التسليم مع خيار الاستلام من المكتب لتوفير مصاريف الشحن.'
                  : 'Un message WhatsApp automatisé rassure le client, valide la commune exacte et propose le retrait au Stop-Desk pour un taux de délivrabilité maximal.'}
              </p>

              <div className="p-4 rounded-2xl bg-[#0c130d] border border-emerald-500/30 space-y-3 font-sans text-xs">
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
                  <span className="font-bold text-emerald-400">WhatsApp Business • Akira Automation</span>
                  <span className="text-[11px] text-emerald-400/70">Aujourd'hui 14:22</span>
                </div>
                <div className="space-y-2">
                  <div className="p-3 rounded-2xl rounded-tl-none bg-[#142318] text-[#fbf7f0] max-w-sm space-y-1">
                    <p className="font-semibold">Salam Mohamed ! C'est la boutique DzAir Tech 🛍️</p>
                    <p className="text-[11px] text-[#ded2be]">Votre commande #DZ-9841 (Montre Connectée Pro — 7 300 DZD) est prête. Confirmez-vous la livraison à Bab Ezzouar (Alger) ?</p>
                  </div>
                  <div className="flex justify-end">
                    <div className="p-2.5 rounded-2xl rounded-tr-none bg-[#804d2a]/30 border border-[#804d2a]/50 text-[#fbf7f0] text-[11px]">
                      Oui khouya je confirme ! Je serai présent demain inchaAllah 👍
                    </div>
                  </div>
                </div>
                <div className="pt-2 flex gap-2">
                  <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-bold text-[10px]">
                    ✓ Commande confirmée automatiquement
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-[#804d2a]/20 text-[#c8864e] font-bold text-[10px]">
                    Bordereau Yalidine prêt
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <AkiraMascot size={220} pose="waving" showSpeechBubble={false} interactive={false} />
            </div>
          </div>
        )}

        {/* VIEW 3: THERMAL SHIPPING LABEL (YALIDINE & ZR) */}
        {heroTab === 'label' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="px-2.5 py-0.5 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold">
                {isAr ? 'توليد فوري لبوالص الشحن الرسمية' : 'Bordereaux Thermiques A6 en 1 Clic'}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#fbf7f0]">
                {isAr ? 'وداعاً لكتابة الطرود يدوياً كل مساء' : 'Connecteurs Directs Yalidine Express & ZR Express'}
              </h3>
              <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
                {isAr 
                  ? 'ربط مباشر عبر مفاتيح API الخاصة بك. تطبع 100 بوليصة حرارية في ثوانٍ مع تتبع آلي لكل طرد في الـ 58 ولاية.'
                  : 'Liaison directe avec vos comptes transporteurs. Éditez vos bordereaux au format thermique A6 et suivez l\'état de livraison sans ouvrir plusieurs onglets.'}
              </p>
              <ul className="space-y-2 text-xs text-[#ded2be]">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'متوافق مع جميع طابعات الباركود الحرارية (Xprinter, Zebra)' : 'Compatible imprimantes thermiques standard (Xprinter, Zebra)'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'توجيه ذكي بين يليدين وزر إكسبريس حسب الولاية' : 'Routage automatique vers le transporteur le plus économique'}</li>
              </ul>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="w-72 bg-white text-black p-5 rounded-2xl shadow-2xl border-2 border-[#804d2a] font-mono text-[11px] space-y-3">
                <div className="flex justify-between items-center border-b-2 border-black pb-2">
                  <strong className="text-sm tracking-wider">YALIDINE EXPRESS</strong>
                  <span className="bg-black text-white px-2 py-0.5 text-[10px] font-bold">STOP-DESK</span>
                </div>
                <div className="space-y-1">
                  <div className="font-bold text-xs">DESTINATAIRE : MOHAMED AMINE</div>
                  <div>TÉL : 0550 12 34 89</div>
                  <div>WILAYA : 16 - ALGER (BAB EZZOUAR)</div>
                </div>
                <div className="py-2 text-center border-y border-dashed border-gray-400">
                  <div className="tracking-widest text-lg font-bold">||| | ||||| || ||| |||||</div>
                  <div className="text-[10px] tracking-wider text-gray-700">TRACKING: YAL-984102-DZ</div>
                </div>
                <div className="flex justify-between items-center font-bold text-xs pt-1">
                  <span>MONTANT COD :</span>
                  <span className="text-sm">7,300 DZD</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: DZD FINANCIAL LEDGER */}
        {heroTab === 'finance' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                {isAr ? 'مطابقة الأموال المحصلة بالدينار الجزائري' : 'Réconciliation Financière Nette DZD'}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#fbf7f0]">
                {isAr ? 'تعرف على ربحك الصافي بعد خصم الشحن والراجع' : 'Savoir exactement ce qui rentre dans votre compte'}
              </h3>
              <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
                {isAr
                  ? 'متابعة يومية لأموالك المحصلة من يليدين وزر إكسبريس، مع تقارير واضحة لكافة النفقات وتوفير مباشر في جيبك.'
                  : 'Vue consolidée du cash encaissé chez Yalidine et ZR Express, déduction des frais de retour évités et rentabilité réelle par produit.'}
              </p>
              
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3.5 rounded-xl bg-[#1c140d] border border-[rgba(230,185,141,0.15)] space-y-1">
                  <span className="text-[#a69580]">{isAr ? 'مبيعات مستلمة' : 'Cash Encaissé (COD)'}</span>
                  <div className="text-xl font-black text-[#fbf7f0] font-mono">489,600 <span className="text-xs text-[#a69580]">DZD</span></div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#1c140d] border border-emerald-500/30 space-y-1">
                  <span className="text-emerald-400">{isAr ? 'أموال وُفّرت ضد الراجع' : 'Pertes Évitées'}</span>
                  <div className="text-xl font-black text-emerald-400 font-mono">+48,500 <span className="text-xs">DZD</span></div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <AkiraMascot size={220} pose="avatar" showSpeechBubble={false} interactive={false} />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
