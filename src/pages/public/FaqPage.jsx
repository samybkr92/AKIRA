import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero, Reveal, CtaBand } from '../../site/page';
import { Magnetic } from '../../site/experience';
import { Arrow } from '../../components/common/Header';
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
    { id: 'logistics', label: isAr ? 'الشحن والـ 69 ولاية' : 'Logistique & 69 Wilayas' },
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
        : 'Akira maintient un index de performance en temps réel pour chacune des 69 wilayas. Selon que le client choisit la livraison à Domicile ou le retrait en Stop-Desk, notre moteur recommande automatiquement le transporteur affichant le meilleur taux de réussite.'
    },
    {
      category: 'logistics',
      q: isAr ? 'هل ولايات الجنوب العشر الجديدة مدعومة بالكامل؟' : 'Les 10 nouvelles wilayas du Sud sont-elles prises en charge ?',
      a: isAr
        ? 'نعم 100%. يدعم أكيرا التقسيم الإداري الرسمي الكامل للجزائر من أدرار 01 إلى الأبيض سيدي الشيخ 69، بما فيها تيميمون، عين صالح، جانت، برج باجي مختار، عين قزام، تقرت، وبني عباس.'
        : 'Absolument. Akira intègre le découpage administratif officiel complet de la République Algérienne, d\'Adrar (01) à El Abiodh Sidi Cheikh (69), incluant Timimoun, In Salah, Djanet, Bordj Badji Mokhtar, In Guezzam, Touggourt et Béni Abbès avec leurs grilles tarifaires respectives.'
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
    <div className="pg-site">
      <PageHero
        kicker="FAQ"
        title={isAr ? ['أسئلة،', 'وأجوبة واضحة.'] : language === 'en' ? ['Questions,', 'plain answers.'] : ['Questions,', 'réponses claires.']}
        sub={isAr ? 'ابحث عن سؤالك أو تصفح حسب الموضوع.' : language === 'en' ? 'Search for your question or browse by topic.' : 'Cherchez votre question ou parcourez par thème.'}
        lang={language} compact
      />
      <section className="sw faq-wrap">
        <div className="faq-tools">
          <div className="sfield faq-search">
            <label htmlFor="faq-q">{isAr ? 'بحث' : language === 'en' ? 'Search' : 'Rechercher'}</label>
            <input id="faq-q" value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setOpenIndex(0); }} placeholder={isAr ? 'مثال: يليدين' : 'ex : Yalidine, Chargily'} />
          </div>
          <div className="faq-cats" role="tablist">
            {categories.map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={selectedCategory === c.id} className={selectedCategory === c.id ? 'is-on' : ''} onClick={() => { setSelectedCategory(c.id); setOpenIndex(0); }}>{c.label}</button>
            ))}
          </div>
        </div>
        <div className="fl-faq-list faq-list">
          {filtered.length === 0 && <p className="muted2">{isAr ? 'لا نتيجة. جرّب كلمة أخرى.' : language === 'en' ? 'No result. Try another word.' : 'Aucun résultat. Essayez un autre mot.'}</p>}
          {filtered.map((item, i) => (
            <Reveal key={item.q} delay={Math.min(i, 6) * 50} className={`fl-q${openIndex === i ? ' is-open' : ''}`}>
              <button type="button" onClick={() => setOpenIndex(openIndex === i ? -1 : i)} aria-expanded={openIndex === i} data-cursor="link">
                <span><small className="faq-cat">{(categories.find((c) => c.id === item.category) || {}).label}</small>{item.q}</span><b aria-hidden="true">+</b>
              </button>
              <div><p>{item.a}</p></div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title={isAr ? ['سؤال آخر؟', 'اكتب لنا.'] : language === 'en' ? ['Another question?', 'Write to us.'] : ['Une autre question ?', 'Écrivez-nous.']} lang={language}>
        <Magnetic><Link to="/contact" className="sbtn" data-cursor="link"><span>{isAr ? 'اتصل بنا' : language === 'en' ? 'Contact us' : 'Nous contacter'}</span><i><Arrow /></i></Link></Magnetic>
      </CtaBand>
    </div>
  );
}
