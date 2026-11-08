import React, { useState } from 'react';
import { 
  ShieldCheck, 
  MessageSquare, 
  Printer, 
  DollarSign, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  Truck,
  Check,
  TrendingUp,
  MapPin,
  Barcode
} from 'lucide-react';

export default function HomeAppPreview({ language }) {
  const isAr = language === 'ar';
  const isEn = language === 'en';
  const [heroTab, setHeroTab] = useState('antiretour');
  const [testPhone, setTestPhone] = useState('0550 12 34 89');
  const [testResult, setTestResult] = useState({
    valid: true,
    carrier: 'Ooredoo DZ (05)',
    score: 96,
    note: isAr ? 'رقم حقيقي ومؤكد — مؤهل للشحن الفوري عبر يليدين' : isEn ? 'Verified active number — Ready for Yalidine dispatch' : 'Numéro vérifié actif — Éligible expédition immédiate Yalidine'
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
        note: isAr ? `${carrier} • رقم مطابق وجاهز للشحن الفوري` : isEn ? `${carrier} • Active line, zero return history` : `${carrier} • Ligne active, historique de livraison fiable`
      });
    } else {
      setTestResult({
        valid: false,
        carrier: isAr ? 'رقم مشبوه أو غير مطابق' : isEn ? 'Suspicious / Incomplete Number' : 'Numéro Suspect / Incomplet',
        score: 24,
        note: isAr ? 'تحذير: الرقم غير مطابق لشبكات الهاتف الجزائرية' : isEn ? 'Alert: Invalid prefix or phantom number, high return risk' : 'Alerte: Préfixe erroné ou numéro fantôme, risque de retour élevé'
      });
    }
  };

  return (
    <div className="w-full max-w-5xl rounded-3xl bg-[#120d09] border border-[rgba(230,185,141,0.22)] shadow-2xl shadow-[#804d2a]/30 overflow-hidden text-left rtl:text-right font-sans">
      
      {/* Window Title Bar */}
      <div className="px-5 py-3.5 bg-[#19110b] border-b border-[rgba(230,185,141,0.12)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-3 h-3 rounded-full bg-[#804d2a]/70" />
          <span className="w-3 h-3 rounded-full bg-[#c8864e]/70" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
          <span className="text-[11px] font-mono text-[#a69580] ml-2 hidden sm:inline">
            akira-os-v4 // live-telemetry // 58-wilayas
          </span>
        </div>

        {/* Interactive Feature Tabs */}
        <div className="flex items-center gap-1 bg-[#0e0906] p-1 rounded-xl border border-[rgba(230,185,141,0.12)] text-xs">
          <button
            onClick={() => setHeroTab('antiretour')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              heroTab === 'antiretour' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isAr ? 'كشف الاحتيال' : isEn ? 'Anti-Return Radar' : 'Radar Anti-Retour'}</span>
          </button>
          <button
            onClick={() => setHeroTab('whatsapp')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              heroTab === 'whatsapp' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{isAr ? 'واتساب بالدارجة' : isEn ? 'WhatsApp Bot' : 'WhatsApp Darija'}</span>
          </button>
          <button
            onClick={() => setHeroTab('label')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              heroTab === 'label' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{isAr ? 'بوالص يليدين' : isEn ? 'Thermal Labels' : 'Bordereaux A6'}</span>
          </button>
          <button
            onClick={() => setHeroTab('finance')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 ${
              heroTab === 'finance' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>{isAr ? 'الأرباح DZD' : isEn ? 'Net Margin' : 'Relevé DZD'}</span>
          </button>
        </div>
      </div>

      {/* Window Body */}
      <div className="p-5 sm:p-8 bg-gradient-to-b from-[#140e09] to-[#0d0906]">
        
        {/* VIEW 1: ANTI-RETOUR SCORER & LIVE ORDER RADAR */}
        {heroTab === 'antiretour' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                  {isAr ? 'فحص آني للهواتف الجزائرية' : isEn ? 'Live Phone Verification' : 'Diagnostic Algérien en Direct'}
                </span>
                <span className="text-xs text-[#a69580]">Mobilis • Djezzy • Ooredoo</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#fbf7f0] tracking-tight">
                {isAr ? 'فحص فوري قبل دفع أي دينار للناقل' : isEn ? 'Stop phantom COD orders before dispatch' : 'Arrêtez les commandes fantômes avant expédition'}
              </h3>
              <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
                {isAr 
                  ? 'جرب كتابة أي رقم هاتف أو اضغط على أحد الأمثلة لترى كيف يحلل أكيرا الرقم ويحسب درجة الأمان في جزء من الثانية.'
                  : isEn
                  ? 'Test any Algerian phone number to see the instant prefix recognition, blacklist database check, and confidence score.'
                  : 'Tapez un numéro algérien pour tester l\'algorithme d\'identification des faux numéros et voir la détection de risque en temps réel.'}
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap gap-2">
                  {['0550 12 34 89', '0661 98 76 54', '0770 45 12 88', '021 00 00 00'].map((num) => (
                    <button
                      key={num}
                      onClick={() => handleTestPhone(num)}
                      className={`px-2.5 py-1 rounded-full text-xs font-mono transition cursor-pointer ${
                        testPhone === num ? 'bg-[#804d2a] text-[#fbf7f0] border border-[#c8864e]' : 'bg-[#1e150f] text-[#ded2be] border border-[rgba(230,185,141,0.15)] hover:border-[#c8864e]/50'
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
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0a0704] border border-[#804d2a]/50 text-[#fbf7f0] font-mono text-sm outline-none focus:border-[#c8864e] transition"
                />
                <div className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                  testResult.valid ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/30 border-rose-500/40 text-rose-300'
                }`}>
                  <div className="flex items-center gap-2">
                    {testResult.valid ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />}
                    <span className="font-bold">{testResult.carrier}</span>
                    <span>•</span>
                    <span className="truncate max-w-[200px] sm:max-w-xs">{testResult.note}</span>
                  </div>
                  <span className="font-mono font-bold shrink-0">{testResult.score}/100</span>
                </div>
              </div>
            </div>

            {/* REAL APPLICATION ORDER RADAR STREAM */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between text-xs pb-1 border-b border-[rgba(230,185,141,0.1)]">
                <span className="text-[#a69580] font-mono uppercase tracking-wider">
                  {isAr ? 'شريط الطلبيات الممسوحة آنياً' : isEn ? 'Live Scanned Order Stream' : 'Flux Commandes Analysées'}
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{isAr ? 'الرادار نشط' : 'Radar Actif'}</span>
                </span>
              </div>

              <div className="space-y-2">
                {[
                  { id: '#DZ-8941', name: 'Mohamed A.', city: isAr ? '16 الجزائر (باب الزوار)' : '16 Alger (Bab Ezzouar)', score: 98, status: 'safe', courier: 'Yalidine Stop-Desk', amount: '6 800 DZD' },
                  { id: '#DZ-8942', name: 'Karim B.', city: isAr ? '09 البليدة (بوفاريك)' : '09 Blida (Boufarik)', score: 38, status: 'warning', courier: 'ZR Express Domicile', amount: '9 400 DZD' },
                  { id: '#DZ-8943', name: 'Yasmine K.', city: isAr ? '31 وهران (السانية)' : '31 Oran (Es Senia)', score: 94, status: 'safe', courier: 'Yalidine Stop-Desk', amount: '4 200 DZD' },
                  { id: '#DZ-8944', name: 'Bilal M.', city: isAr ? '25 قسنطينة (الخروب)' : '25 Constantine (Khroub)', score: 91, status: 'safe', courier: 'Maystro Delivery', amount: '12 500 DZD' }
                ].map((item) => (
                  <div key={item.id} className="p-3 rounded-2xl bg-[#17110c] border border-[rgba(230,185,141,0.12)] flex items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[#c8864e] font-bold">{item.id}</span>
                        <strong className="text-[#fbf7f0]">{item.name}</strong>
                      </div>
                      <div className="text-[11px] text-[#a69580] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#c8864e]" />
                        <span>{item.city}</span>
                      </div>
                    </div>
                    <div className="text-right rtl:text-left space-y-1">
                      <div className="font-mono font-bold text-[#fbf7f0]">{item.amount}</div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-block ${
                        item.status === 'safe' 
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      }`}>
                        {item.status === 'safe' ? (isAr ? `آمن (${item.score}/100)` : `Fiable (${item.score}/100)`) : (isAr ? `مراجعة (${item.score}/100)` : `À Vérifier (${item.score}/100)`)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-[#1c140d] border border-[rgba(230,185,141,0.15)] flex items-center justify-between text-xs text-[#ded2be]">
                <span>{isAr ? 'معدل نجاح التوصيل العام:' : 'Taux global de délivrabilité :'}</span>
                <strong className="text-emerald-400 font-mono font-bold text-sm">94.2% (+28% vs standard)</strong>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: WHATSAPP AUTOMATION CONVERSATION */}
        {heroTab === 'whatsapp' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="px-2.5 py-0.5 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold">
                {isAr ? 'رسائل واتساب ذكية بالدارجة والفرنسية' : isEn ? 'Automated Darija WhatsApp Follow-ups' : 'Relances Automatiques en Darija & Français'}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#fbf7f0] tracking-tight">
                {isAr ? 'تأكيد الطلب بضغطة زر يرفع نسبة الاستلام بـ 38%' : isEn ? 'Warm WhatsApp confirmations in everyday Algerian Darija' : 'La confirmation chaleureuse qui engage le client algérien'}
              </h3>
              <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
                {isAr 
                  ? 'رسالة لطيفة تصل الزبون فور الطلب لتأكيد العنوان وتحديد موعد التسليم مع خيار الاستلام من المكتب لتوفير مصاريف الشحن.'
                  : isEn
                  ? 'Automated WhatsApp triggers confirm the exact municipality, propose Stop-Desk collection to save shipping costs, and schedule delivery times.'
                  : 'Un message WhatsApp automatisé rassure le client, valide la commune exacte et propose le retrait au Stop-Desk pour un taux de délivrabilité maximal.'}
              </p>

              <div className="space-y-2 pt-1 text-xs">
                <div className="flex items-center gap-2 text-[#ded2be]">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{isAr ? 'إرسال آلي خلال 3 دقائق من إنشاء الطلب' : 'Déclenchement automatique 3 min après validation panier'}</span>
                </div>
                <div className="flex items-center gap-2 text-[#ded2be]">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{isAr ? 'اقتراح أقرب مكتب يليدين أو زر إكسبريس للزبون' : 'Suggestion de l\'agence Stop-Desk la plus proche'}</span>
                </div>
                <div className="flex items-center gap-2 text-[#ded2be]">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{isAr ? 'تحديث فوري لبيانات الطلب في لوحة التحكم' : 'Synchronisation directe avec vos bordereaux de livraison'}</span>
                </div>
              </div>
            </div>

            {/* REALISTIC WHATSAPP CHAT MOCKUP */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#0b140e] border border-emerald-500/30 overflow-hidden shadow-2xl font-sans text-xs">
                {/* Chat Top Header */}
                <div className="p-3.5 bg-[#122217] border-b border-emerald-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#1b3a24] text-emerald-400 font-bold flex items-center justify-center text-xs border border-emerald-500/40">
                      DZ
                    </div>
                    <div>
                      <div className="font-bold text-[#fbf7f0] text-xs">DzAir Tech Store</div>
                      <div className="text-[10px] text-emerald-400">Compte Professionnel Vérifié ✓</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-[#a69580] font-mono">14:22</span>
                </div>

                {/* Messages Body */}
                <div className="p-4 space-y-3 bg-[#0a110c] min-h-[220px]">
                  <div className="p-3 rounded-2xl rounded-tl-none bg-[#142318] border border-emerald-500/20 text-[#fbf7f0] max-w-sm space-y-1">
                    <p className="font-semibold text-emerald-300">Salam Mohamed ! C'est la boutique DzAir Tech 🛍️</p>
                    <p className="text-[11px] text-[#ded2be] leading-relaxed">
                      Votre commande #DZ-8941 (Montre Connectée Pro — 6 800 DZD) est prête. Confirmez-vous la livraison à Bab Ezzouar (Alger) demain ?
                    </p>
                    <div className="text-[9px] text-right text-emerald-400/70 pt-1 font-mono">14:22 ✓✓</div>
                  </div>

                  <div className="flex justify-end">
                    <div className="p-2.5 rounded-2xl rounded-tr-none bg-[#804d2a]/30 border border-[#804d2a]/50 text-[#fbf7f0] text-[11px] max-w-xs space-y-1">
                      <p>Oui khouya je confirme ! Je serai présent demain inchaAllah 👍</p>
                      <div className="text-[9px] text-right text-[#c8864e] font-mono">14:24 ✓✓</div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold text-[10px]">
                      ✓ Commande confirmée automatiquement
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] font-bold text-[10px]">
                      Bordereau Yalidine prêt à imprimer
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: THERMAL SHIPPING LABEL (YALIDINE & ZR) */}
        {heroTab === 'label' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="px-2.5 py-0.5 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold">
                {isAr ? 'توليد فوري لبوالص الشحن الرسمية' : isEn ? 'Official 1-Click A6 Thermal Labels' : 'Bordereaux Thermiques A6 en 1 Clic'}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#fbf7f0] tracking-tight">
                {isAr ? 'وداعاً لكتابة الطرود يدوياً كل مساء' : isEn ? 'Direct API integration with Yalidine & ZR Express' : 'Connecteurs Directs Yalidine Express & ZR Express'}
              </h3>
              <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
                {isAr 
                  ? 'ربط مباشر عبر مفاتيح API الخاصة بك. تطبع 100 بوليصة حرارية في ثوانٍ مع تتبع آلي لكل طرد في الـ 58 ولاية.'
                  : isEn
                  ? 'Direct API integration with your Yalidine & ZR accounts. Generate standard 100x150mm barcode labels ready for thermal printers.'
                  : 'Liaison directe avec vos comptes transporteurs. Éditez vos bordereaux au format thermique A6 et suivez l\'état de livraison sans ouvrir plusieurs onglets.'}
              </p>
              <ul className="space-y-2 text-xs text-[#ded2be]">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" /> {isAr ? 'متوافق مع طابعات الباركود الحرارية (Xprinter, Zebra)' : 'Compatible imprimantes thermiques standard (Xprinter, Zebra)'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" /> {isAr ? 'توجيه ذكي بين يليدين وزر إكسبريس حسب الولاية' : 'Routage automatique vers le transporteur le plus économique'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" /> {isAr ? 'طباعة جماعية لـ 50 بوليصة بنقرة واحدة' : 'Impression groupée en lot de 50+ bordereaux'}</li>
              </ul>
            </div>

            {/* REALISTIC OFFICIAL A6 THERMAL LABEL */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-xs bg-white text-black p-4 rounded-2xl shadow-2xl border-2 border-[#804d2a] font-mono text-[11px] space-y-2.5">
                <div className="flex justify-between items-center border-b-2 border-black pb-2">
                  <div>
                    <strong className="text-xs font-black tracking-wider block">YALIDINE EXPRESS</strong>
                    <span className="text-[9px] text-gray-600">58 WILAYAS LOGISTICS DZ</span>
                  </div>
                  <span className="bg-black text-white px-2 py-0.5 text-[9px] font-bold rounded">
                    STOP-DESK
                  </span>
                </div>

                <div className="space-y-1 text-[10px] border-b border-gray-300 pb-2">
                  <div className="text-gray-600">EXPÉDITEUR: DzAir Tech Store (Alger Centre)</div>
                  <div className="font-bold text-xs text-black">DESTINATAIRE: MOHAMED AMINE</div>
                  <div>TÉL: 0550 12 34 89 / 0770 98 76 54</div>
                  <div className="font-bold">WILAYA: 16 - ALGER // COMMUNE: BAB EZZOUAR</div>
                  <div className="text-gray-700">AGENCE: Centre Yalidine Bab Ezzouar (CUB)</div>
                </div>

                {/* SVG Code-128 Barcode Mockup */}
                <div className="py-2 text-center border-b border-black">
                  <div className="flex justify-center items-center gap-0.5 h-10 px-2">
                    {[3,1,2,4,1,3,2,1,4,2,3,1,2,4,1,2,3,1,4,2,1,3,2,4,1,3,2,1,4,2,3].map((w, idx) => (
                      <span key={idx} className="bg-black inline-block h-full" style={{ width: `${w * 1.5}px` }} />
                    ))}
                  </div>
                  <div className="text-[10px] tracking-widest font-bold mt-1">YAL-DZ-16-894102</div>
                </div>

                <div className="flex justify-between items-center font-bold text-xs pt-0.5">
                  <span>MONTANT CRBT :</span>
                  <span className="text-base text-black font-black">6 800 DZD</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: DZD FINANCIAL LEDGER */}
        {heroTab === 'finance' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                {isAr ? 'مطابقة الأموال المحصلة بالدينار الجزائري' : isEn ? 'DZD Net Cash Settlement & Margin' : 'Réconciliation Financière Nette DZD'}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#fbf7f0] tracking-tight">
                {isAr ? 'تعرف على ربحك الصافي بعد خصم الشحن والراجع' : isEn ? 'Know your true net margin after courier fees and returns' : 'Savoir exactement ce qui rentre dans votre compte'}
              </h3>
              <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
                {isAr
                  ? 'متابعة يومية لأموالك المحصلة من يليدين وزر إكسبريس، مع تقارير واضحة لكافة النفقات وتوفير مباشر في جيبك.'
                  : isEn
                  ? 'Live reconciliation of COD cash collected across Yalidine, ZR Express, and Maystro, subtracting return penalties and measuring real net ROI.'
                  : 'Vue consolidée du cash encaissé chez Yalidine et ZR Express, déduction des frais de retour évités et rentabilité réelle par produit.'}
              </p>
              
              <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#17110c] border border-[rgba(230,185,141,0.15)] space-y-1">
                  <span className="text-[#a69580]">{isAr ? 'مبيعات مستلمة' : isEn ? 'Total COD Encashment' : 'Cash Encaissé (COD)'}</span>
                  <div className="text-lg sm:text-xl font-black text-[#fbf7f0] font-mono">1,842,500 <span className="text-xs text-[#a69580]">DZD</span></div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#17110c] border border-emerald-500/30 space-y-1">
                  <span className="text-emerald-400">{isAr ? 'أموال وُفّرت ضد الراجع' : isEn ? 'Avoided Return Loss' : 'Pertes Évitées'}</span>
                  <div className="text-lg sm:text-xl font-black text-emerald-400 font-mono">+162,800 <span className="text-xs">DZD</span></div>
                </div>
              </div>
            </div>

            {/* FINANCIAL BREAKDOWN CARD */}
            <div className="lg:col-span-6 space-y-2.5">
              <div className="p-4 rounded-2xl bg-[#17110c] border border-[rgba(230,185,141,0.14)] space-y-3 text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-[rgba(230,185,141,0.1)]">
                  <span className="text-[#fbf7f0] font-bold">{isAr ? 'ملخص التسوية الأسبوعية' : 'Relevé Hebdomadaire Consolidé'}</span>
                  <span className="text-emerald-400 font-mono text-[10px]">100% Vérifié</span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[#ded2be]">
                    <span>{isAr ? 'إجمالي طرود الدفع عند الاستلام المسلمة:' : 'Total colis livrés avec succès :'}</span>
                    <strong className="text-[#fbf7f0] font-mono">284 colis</strong>
                  </div>
                  <div className="flex justify-between items-center text-[#ded2be]">
                    <span>{isAr ? 'رسوم الشحن المخصومة (يليدين وزر إكسبريس):' : 'Frais de transport déduits :'}</span>
                    <span className="text-rose-400 font-mono">- 148,600 DZD</span>
                  </div>
                  <div className="flex justify-between items-center text-[#ded2be]">
                    <span>{isAr ? 'تكاليف الراجع التي تم تفاديها مع أكيرا:' : 'Frais de retour épargnés avec Akira :'}</span>
                    <span className="text-emerald-400 font-mono font-bold">+ 162,800 DZD</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-[rgba(230,185,141,0.1)] text-sm">
                    <strong className="text-[#fbf7f0]">{isAr ? 'صافي الأرباح المحولة لحسابك:' : 'Net versé sur compte bancaire :'}</strong>
                    <strong className="text-[#c8864e] font-mono font-black">1,693,900 DZD</strong>
                  </div>
                </div>
              </div>

              {/* Top Margin Wilayas */}
              <div className="p-3.5 rounded-2xl bg-[#140e0a] border border-[rgba(230,185,141,0.1)] flex items-center justify-between text-[11px] text-[#ded2be]">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{isAr ? 'أعلى نسبة تسليم: سطيف (96.2%)، الجزائر (95.4%)' : 'Top wilayas délivrabilité : Sétif (96.2%), Alger (95.4%)'}</span>
                </div>
                <span className="text-[#c8864e] font-bold font-mono">58 Wilayas</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
