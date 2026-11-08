import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Search, ArrowUpRight, Sparkles, HelpCircle } from 'lucide-react';
import HalftoneWaveBackground from '../../components/common/HalftoneWaveBackground';
import AkiraMascot from '../../components/common/AkiraMascot';
import { useAkira } from '../../context/AkiraContext';

export default function FaqPage() {
  const { language } = useAkira();
  const isAr = language === 'ar';

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(0);

  const categories = [
    { id: 'all', label: isAr ? 'جميع الأسئلة' : 'Toutes les Questions' },
    { id: 'setup', label: isAr ? 'البدء والإعداد' : 'Démarrage & Boutique' },
    { id: 'logistics', label: isAr ? 'الشحن والـ 58 ولاية' : 'Logistique & 58 Wilayas' },
    { id: 'billing', label: isAr ? 'الفوترة وشارجيلي باي' : 'Facturation & Chargily' },
    { id: 'antiretour', label: isAr ? 'الذكاء ضد الراجع' : 'Intelligence Anti-Retour' },
    { id: 'privacy', label: isAr ? 'الأمان والخصوصية' : 'Sécurité & Données' }
  ];

  const faqItems = [
    {
      category: 'setup',
      q: isAr ? 'كم يستغرق إطلاق متجري الأول على أكيرا؟' : 'Combien de temps faut-il pour lancer ma boutique sur Akira ?',
      a: isAr
        ? 'أقل من 10 دقائق. يأخذك معالج الإعداد التفاعلي خطوة بخطوة: إدخال اسم علامتك التجارية، إضافة منتجاتك مع خياراتها، ربط مفاتيح يليدين أو زر إكسبريس، ونشر رابط صفحة الدفع مباشرة.'
        : 'Moins de 10 minutes. Notre onboarding guidé vous accompagne pas à pas : saisie du nom de votre boutique, ajout de vos SKUs, liaison de vos comptes Yalidine ou ZR Express, et publication immédiate de votre tunnel de vente optimisé.'
    },
    {
      category: 'setup',
      q: isAr ? 'هل يمكنني ربط اسم نطاق خاص بي (.dz أو .com)؟' : 'Puis-je lier mon propre nom de domaine (.dz ou .com) ?',
      a: isAr
        ? 'نعم! ابتداءً من خطة Pro، يمكنك ربط نطاقك المخصص بكل سهولة مع شهادة أمان SSL تلقائية ومجانية وتسريع CDN فائق السرعة.'
        : 'Oui. Dès le forfait Pro, vous pouvez associer votre nom de domaine personnalisé (ex: boutique.dz ou marque.com) avec certificat SSL automatique et réseau CDN haute performance.'
    },
    {
      category: 'logistics',
      q: isAr ? 'كيف يعمل التوجيه الذكي بين يليدين وزر إكسبريس؟' : 'Comment fonctionne le routage automatique entre Yalidine et ZR Express ?',
      a: isAr
        ? 'يحتفظ أكيرا بسجل أداء تاريخي لكل ولاية وبلدية في الجزائر. بناءً على اختيار الزبون (توصيل للمنزل أو استلام من المكتب Stop-Desk)، يوجهك النظام آلياً للناقل الأسرع والأوفر والأعلى في نسبة التسليم.'
        : 'Akira maintient un index de performance en temps réel pour chacune des 58 wilayas. Selon que le client choisit la livraison à Domicile ou le retrait en Stop-Desk, notre moteur recommande automatiquement le transporteur affichant le meilleur taux de réussite.'
    },
    {
      category: 'logistics',
      q: isAr ? 'هل ولايات الجنوب العشر الجديدة مدعومة بالكامل؟' : 'Les 10 nouvelles wilayas du Sud sont-elles prises en charge ?',
      a: isAr
        ? 'نعم 100%. يدعم أكيرا التقسيم الإداري الرسمي الكامل للجزائر من أدرار 01 إلى المنيعة 58، بما فيها تيميمون، عين صالح، جانت، برج باجي مختار، عين قزام، تقرت، وبني عباس.'
        : 'Absolument. Akira intègre le découpage administratif officiel complet de la République Algérienne, d\'Adrar (01) à El Meniaa (58), incluant Timimoun, In Salah, Djanet, Bordj Badji Mokhtar, In Guezzam, Touggourt et Béni Abbès avec leurs grilles tarifaires respectives.'
    },
    {
      category: 'billing',
      q: isAr ? 'كيف يتم الدفع والاشتراك بالدينار الجزائري (DZD)؟' : 'Comment s\'effectuent les paiements d\'abonnement en Dinars (DZD) ?',
      a: isAr
        ? 'تتم المعالجة بالدينار الجزائري بأمان تام عبر بوابة شارجيلي باي الرسمية، باستخدام البطاقة الذهبية لبريد الجزائر أو البطاقات البنكية CIB مع إصدار فاتورة رسمية مطابقة.'
        : 'Tous les règlements s\'effectuent en Dinars Algériens (DZD) via la passerelle officielle Chargily Pay V2. Vous pouvez payer en toute sécurité avec votre carte Edahabia (BaridiMob) ou carte CIB bancaire avec quittance téléchargeable.'
    },
    {
      category: 'billing',
      q: isAr ? 'ماذا يحدث إذا تجاوز متجري عدد الطلبيات المسموح به شهرياً؟' : 'Que se passe-t-il si mon magasin dépasse le quota de commandes mensuel ?',
      a: isAr
        ? 'متجرك لا يتوقف أبداً عن استقبال الطلبيات. يتحول الحساب تلقائياً إلى تسعيرة شفافة حسب الاستخدام الإضافي (مثلاً +10 دج لكل طلب إضافي على خطة Pro) مع تنبيهات استباقية.'
        : 'Votre boutique ne s\'arrête jamais d\'enregistrer les ventes. Akira applique un tarif transparent à l\'usage pour les commandes excédentaires (+10 DZD par commande au-delà du forfait Pro) avec notifications préventives à 80% et 100% du quota.'
    },
    {
      category: 'antiretour',
      q: isAr ? 'هل يقوم نظام أكيرا بإلغاء الطلبيات تلقائياً؟' : 'Le moteur anti-retour annule-t-il automatiquement les commandes ?',
      a: isAr
        ? 'كلا! أكيرا لا يلغي أي طلبية من تلقاء نفسه، بل يمنح كل طلب مؤشر ثقة دقيق (آمن، مراجعة، خطر مرتفع) ويوجهه لمسار حماية: إرسال زر تأكيد على واتساب، أو اقتراح الاستلام من المكتب، أو التنبيه قبل التغليف.'
        : 'Non. Akira n\'annule jamais arbitrairement vos commandes. Il leur attribue un score de confiance (Sécurisé, À Vérifier, Risque Élevé) et déclenche des actions intelligentes : relance WhatsApp interactive, recommandation Stop-Desk ou alerte pour votre équipe.'
    },
    {
      category: 'antiretour',
      q: isAr ? 'كيف يعمل مسار تفتيش وعزل الطرود الراجعة؟' : 'Comment fonctionne l\'inspection en quarantaine des colis retournés ?',
      a: isAr
        ? 'عندما يعيد الناقل طرداً لم يُستلم، يضعه أكيرا في قسم العزل بدلاً من إعادته عشوائياً للمخزون المتاح للبيع. يقوم فريقك بتفتيش التغليف وتسجيل الأضرار إن وُجدت قبل الموافقة على إعادة إدراجه.'
        : 'Lorsqu\'un transporteur ramène un colis non livré, Akira l\'isole automatiquement dans un inventaire de quarantaine. Un membre de votre équipe vérifie l\'intégrité de l\'emballage avant de valider la remise en vente.'
    },
    {
      category: 'privacy',
      q: isAr ? 'هل بيانات زبائني وهوامش أرباحي في أمان؟' : 'Mes données clients et mon chiffre d\'affaires sont-ils confidentiels ?',
      a: isAr
        ? 'بكل تأكيد. كل قاعدة بيانات معزولة ومحمية بتشفير مصرفي. أكيرا لا يشارك أو يبيع أرقام هواتف زبائنك أو بيانات مبيعاتك لأي طرف ثالث نهائياً.'
        : 'Rigoureusement. Chaque base marchand est strictement isolée et protégée par un chiffrement de niveau bancaire. Akira ne commercialise ni ne partage aucune information sur vos acheteurs ou vos volumes de vente.'
    }
  ];

  const filtered = faqItems.filter(item => {
    const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchSearch = item.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        item.a.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="faq-page font-sans text-[#fbf7f0] min-h-screen">
      
      {/* Hero Header */}
      <HalftoneWaveBackground
        className="pt-28 pb-16 px-6 sm:px-12 relative overflow-hidden"
        bgColor="#0a0806"
        dotColor="245, 239, 230"
        accentColor="200, 134, 78"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#18130e]/90 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold tracking-wider uppercase backdrop-blur-md shadow-lg shadow-black/40 mb-6">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{isAr ? 'مركز المساعدة والإجابات' : 'Centre d\'Aide & FAQ'}</span>
          </div>

          <h1 
            className="text-4xl sm:text-6xl font-black text-[#fbf7f0] tracking-tight leading-[1.08] max-w-3xl"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            {isAr ? (
              <>كل ما تحتاج معرفته عن <span className="text-[#c8864e]">أكيرا الجزائر</span>.</>
            ) : (
              <>Toutes les réponses à vos questions sur <span className="text-[#c8864e]">Akira V4.0</span>.</>
            )}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#ded2be] max-w-2xl leading-relaxed">
            {isAr
              ? 'إجابات مباشرة ودقيقة حول ربط شركات الشحن، الفوترة بالدينار، حماية أرباحك من الطرود الراجعة، وكيفية إطلاق متجرك.'
              : 'Des réponses claires et détaillées sur les intégrations logistiques, la facturation en Dinars, la prévention des retours et la sécurité de vos données.'}
          </p>

          {/* Search Input */}
          <div className="w-full max-w-md mt-8 relative">
            <Search className="w-4 h-4 text-[#a69580] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isAr ? 'ابحث في الأسئلة الشائعة...' : 'Rechercher une question (ex: Yalidine, Chargily)...'}
              className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#140f0b]/90 border border-[rgba(230,185,141,0.25)] text-[#fbf7f0] text-xs placeholder-[#a69580] outline-none focus:border-[#804d2a] shadow-xl backdrop-blur-md transition"
            />
          </div>

        </div>
      </HalftoneWaveBackground>

      {/* Category Filter Pills */}
      <div className="max-w-5xl mx-auto px-6 -mt-4 relative z-20">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                selectedCategory === c.id
                  ? 'bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] shadow-md shadow-[#804d2a]/30 border border-[#c8864e]/30'
                  : 'bg-[#18130e] hover:bg-[#221810] text-[#ded2be] border border-[rgba(230,185,141,0.15)]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List */}
      <section className="max-w-4xl mx-auto px-6 py-14 space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-[#140f0b] rounded-3xl border border-[rgba(230,185,141,0.15)] p-8">
            <p className="text-sm text-[#ded2be]">
              {isAr ? 'لم نجد أي سؤال يطابق بحثك. جرب كلمة أخرى.' : 'Aucune question ne correspond à votre recherche.'}
            </p>
          </div>
        ) : (
          filtered.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#140f0b] border border-[rgba(230,185,141,0.15)] hover:border-[#804d2a]/40 rounded-2xl overflow-hidden transition-all duration-200 shadow-lg"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left sm:text-start flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span 
                    className="text-base sm:text-lg font-bold text-[#fbf7f0] tracking-tight"
                    style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                  >
                    {item.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'bg-[#804d2a] text-[#fbf7f0]' : 'bg-[#18130e] text-[#a69580]'
                  }`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#ded2be] leading-relaxed border-t border-[rgba(230,185,141,0.1)]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>

      {/* Akira Help Mascot Bottom Banner */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="bg-[#18130e] border border-[rgba(230,185,141,0.2)] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-5 text-center sm:text-start">
            <AkiraMascot size={70} mood="happy" showGlow={true} />
            <div className="space-y-1">
              <h4 
                className="text-lg font-bold text-[#fbf7f0]"
                style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
              >
                {isAr ? 'هل لديك سؤال غير موجود هنا؟' : 'Vous avez une question spécifique ?'}
              </h4>
              <p className="text-xs text-[#ded2be]/80">
                {isAr
                  ? 'تواصل مع فريقنا في الجزائر العاصمة وسنكون سعداء بمساعدتك.'
                  : 'Notre équipe à Alger vous répond sous 2h par WhatsApp ou email.'}
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold text-xs shadow-lg shadow-[#804d2a]/30 transition shrink-0 flex items-center gap-2"
          >
            <span>{isAr ? 'تواصل معنا الآن' : 'Contacter le support'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

    </div>
  );
}
