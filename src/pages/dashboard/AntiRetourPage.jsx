import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  Plus, 
  Phone, 
  MapPin, 
  Zap, 
  Lock,
  Sparkles,
  Trash2
} from 'lucide-react';

export default function AntiRetourPage() {
  const { orders, blacklist, addBlacklistPhone, removeBlacklistPhone, language } = useAkira();
  const isAr = language === 'ar';

  const [newBlacklistPhone, setNewBlacklistPhone] = useState('');
  const [newBlacklistReason, setNewBlacklistReason] = useState('');

  const handleAddBlacklist = (e) => {
    e.preventDefault();
    if (!newBlacklistPhone) return;
    addBlacklistPhone(newBlacklistPhone, newBlacklistReason || (isAr ? 'بلاغ من التاجر' : 'Signalement marchand'));
    setNewBlacklistPhone('');
    setNewBlacklistReason('');
  };

  const handleRemoveBlacklist = (entry) => {
    removeBlacklistPhone(entry.id);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1 rounded-full bg-[#d2ff3a]/10 text-[#d2ff3a] border border-[#d2ff3a]/15 text-xs font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isAr ? 'نظام الحماية والذكاء الاصطناعي' : 'Moteur Prédictif IA'}</span>
            </span>
            <span className="text-xs text-[#8e9891]">{isAr ? '69 ولاية متصلة' : '69 Wilayas Connectées'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-[#f5f6f5] tracking-tight mt-2">
            {isAr ? 'نظام مكافحة الرد وكشف الاحتيال' : 'Intelligence Anti-Retour & Détection de Risque'}
          </h1>
          <p className="text-xs sm:text-sm text-[#ccd0cd] mt-1">
            {isAr 
              ? 'فحص أرقام الهواتف، التنبؤ بالطرود المشبوهة، وقائمة حظر مشتركة لحماية التاجر الجزائري.' 
              : 'Validation algorithmique du risque de non-livraison, analyse de conformité des numéros et blacklist mutualisée.'}
          </p>
        </div>
      </div>

      {/* 3 Modern Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 sm:p-7 rounded-3xl bg-[#0d100f] border border-[rgba(226,240,232,0.14)] shadow-xl space-y-3 relative overflow-hidden group hover:border-[#d2ff3a]/20 transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#ccd0cd]">{isAr ? 'المبالغ الموفرة هذا الشهر' : 'Économies Réalisées ce Mois'}</span>
            <span className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-emerald-400 tracking-tight font-mono">
            48 500 <span className="text-lg font-bold text-emerald-400/70">DZD</span>
          </div>
          <p className="text-xs text-[#ccd0cd]/80 leading-relaxed">
            {isAr ? '38 شحنة مشبوهة تم إيقافها قبل طباعة بوليصة التوصيل.' : '38 expéditions à haut risque interceptées avant émission du bordereau de transport.'}
          </p>
        </div>

        <div className="p-6 sm:p-7 rounded-3xl bg-[#0d100f] border border-[rgba(226,240,232,0.14)] shadow-xl space-y-3 relative overflow-hidden group hover:border-[#d2ff3a]/20 transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#ccd0cd]">{isAr ? 'متوسط أمان الطلبيات' : 'Score Moyen des Commandes'}</span>
            <span className="p-2 rounded-xl bg-[#d2ff3a]/10 text-[#d2ff3a]">
              <Zap className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#d2ff3a] tracking-tight font-mono">
            87.6 <span className="text-lg font-bold text-[#8e9891]">/ 100</span>
          </div>
          <p className="text-xs text-[#ccd0cd]/80 leading-relaxed">
            {isAr ? 'مستوى موثوقية ممتاز في الولايات الرئيسية (الجزائر، وهران، قسنطينة).' : 'Niveau de fiabilité optimal sur vos bassins de clientèle majeurs (Alger, Oran, Constantine).'}
          </p>
        </div>

        <div className="p-6 sm:p-7 rounded-3xl bg-[#0d100f] border border-[rgba(226,240,232,0.14)] shadow-xl space-y-3 relative overflow-hidden group hover:border-[#d2ff3a]/20 transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#ccd0cd]">{isAr ? 'نمط الحماية' : 'Mode de Protection'}</span>
            <span className="p-2 rounded-xl bg-[#d2ff3a]/10 text-[#7fe7ff]">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#7fe7ff] tracking-tight">
            100% <span className="text-lg font-bold text-[#7fe7ff]/80">{isAr ? 'آلي وفوري' : 'Automatique'}</span>
          </div>
          <p className="text-xs text-[#ccd0cd]/80 leading-relaxed">
            {isAr ? 'تأكيد واتساب ذكي يُفعل فوراً لأي طلب يقل تقييمه عن 70 نقطة.' : 'Vérification WhatsApp interactive déclenchée sur tous les scores inférieurs à 70 points.'}
          </p>
        </div>
      </div>

      {/* Rules Evaluation & Custom Blacklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Rules explanation */}
        <div className="lg:col-span-7 bg-[#0d100f] border border-[rgba(226,240,232,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-[rgba(226,240,232,0.1)] pb-4">
            <h3 className="text-lg font-bold text-[#f5f6f5] tracking-tight">
              {isAr ? 'قواعد الفحص الذكي' : "Règles d'Évaluation Algorithmique"}
            </h3>
            <span className="text-xs text-[#d2ff3a] font-mono font-bold">V4.0 {isAr ? 'معاير' : 'CALIBRÉ'}</span>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#101312] border border-[rgba(226,240,232,0.1)] hover:border-[#d2ff3a]/15 transition-colors space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#d2ff3a]" />
                <strong className="text-sm font-semibold text-[#f5f6f5]">{isAr ? '1. فحص مشغلي الهاتف الجزائري' : "1. Analyse de l'Opérateur Téléphonique"}</strong>
              </div>
              <p className="text-xs text-[#ccd0cd] leading-relaxed pl-4 rtl:pl-0 rtl:pr-4">
                {isAr ? 'التأكد من بادئات الهواتف (06 موبيليس، 07 جيزي، 05 أوريدو) وتطابق الـ 10 أرقام.' : "Vérification instantanée du préfixe mobile national (Mobilis 06, Djezzy 07, Ooredoo 05) et de la longueur normalisée à 10 chiffres."}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#101312] border border-[rgba(226,240,232,0.1)] hover:border-[#d2ff3a]/15 transition-colors space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <strong className="text-sm font-semibold text-[#f5f6f5]">{isAr ? '2. التوافق الجغرافي للولاية والبلدية' : '2. Cohérence Géographique Wilaya & Commune'}</strong>
              </div>
              <p className="text-xs text-[#ccd0cd] leading-relaxed pl-4 rtl:pl-0 rtl:pr-4">
                {isAr ? 'مطابقة العنوان مع قاعدة الـ 69 ولاية و1541 بلدية وتفضيل مكاتب التوصيل السريع Stop-Desk.' : "Croisement spatial entre le libellé de l'adresse et le référentiel officiel des 69 wilayas et 1541 communes."}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#101312] border border-[rgba(226,240,232,0.1)] hover:border-[#d2ff3a]/15 transition-colors space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#7fe7ff]" />
                <strong className="text-sm font-semibold text-[#f5f6f5]">{isAr ? '3. السجل المشترك لرفض الطرود' : '3. Base Mutualisée des Refus de Colis'}</strong>
              </div>
              <p className="text-xs text-[#ccd0cd] leading-relaxed pl-4 rtl:pl-0 rtl:pr-4">
                {isAr ? 'فحص فوري في قاعدة بيانات الزبائن الذين يرفضون استلام الطرود عبر شبكة تجار أكيرا.' : 'Interrogation en temps réel du registre partagé des clients récidivistes du refus de colis.'}
              </p>
            </div>
          </div>
        </div>

        {/* Blacklist Management */}
        <div className="lg:col-span-5 bg-[#0d100f] border border-[rgba(226,240,232,0.14)] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-[rgba(226,240,232,0.1)] pb-4">
            <h3 className="text-lg font-bold text-[#f5f6f5] tracking-tight">
              {isAr ? 'القائمة السوداء الخاصة بك' : 'Liste Noire Personnalisée'}
            </h3>
            <span className="p-1.5 rounded-lg bg-rose-500/15 text-rose-400">
              <Lock className="w-4 h-4" />
            </span>
          </div>

          <form onSubmit={handleAddBlacklist} className="space-y-3">
            <div>
              <label className="text-xs font-medium text-[#ccd0cd] block mb-1">{isAr ? 'رقم الهاتف' : 'Numéro de téléphone'}</label>
              <input
                type="text"
                required
                value={newBlacklistPhone}
                onChange={(e) => setNewBlacklistPhone(e.target.value)}
                placeholder="Ex: 0550123489"
                className="w-full px-4 py-2.5 rounded-xl bg-[#101312] border border-[#7fe7ff]/20 text-[#f5f6f5] placeholder-[#8e9891]/50 text-xs focus:outline-none focus:border-[#d2ff3a] transition"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#ccd0cd] block mb-1">{isAr ? 'سبب الحظر' : 'Motif du blocage'}</label>
              <input
                type="text"
                value={newBlacklistReason}
                onChange={(e) => setNewBlacklistReason(e.target.value)}
                placeholder={isAr ? 'مثال: رفض متكرر للاستلام' : 'Ex: Refus systématique après confirmation'}
                className="w-full px-4 py-2.5 rounded-xl bg-[#101312] border border-[#7fe7ff]/20 text-[#f5f6f5] placeholder-[#8e9891]/50 text-xs focus:outline-none focus:border-[#d2ff3a] transition"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-gradient-to-r from-rose-600 to-rose-700 hover:brightness-110 text-[#f5f6f5] text-xs font-bold shadow-lg shadow-rose-600/25 transition-all duration-200 cursor-pointer"
            >
              {isAr ? '+ حظر هذا الرقم' : '+ Bloquer ce Numéro'}
            </button>
          </form>

          <div className="space-y-2 max-h-56 overflow-y-auto scrollbar-thin pt-2">
            {blacklist.map((b, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-[#101312] border border-[rgba(226,240,232,0.1)] flex justify-between items-start hover:border-[#d2ff3a]/15 transition-colors">
                <div>
                  <span className="text-xs font-bold text-[#f5f6f5] font-mono">{b.phone}</span>
                  <span className="text-[11px] text-[#ccd0cd]/80 block mt-0.5">{b.reason}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#8e9891] font-mono">{b.date || b.addedAt}</span>
                  <button 
                    onClick={() => handleRemoveBlacklist(b)}
                    className="text-rose-400/70 hover:text-rose-400 p-1 cursor-pointer"
                    title={isAr ? "إلغاء الحظر" : "Supprimer de la liste noire"}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
