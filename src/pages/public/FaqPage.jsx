import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero, Reveal, CtaBand } from '../../site/page';
import { Magnetic } from '../../site/experience';
import { Arrow } from '../../components/common/Header';
import { useAkira } from '../../context/AkiraContext';

export default function FaqPage() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const L = (fr, en, ar) => (isAr ? ar : language === 'en' ? en : fr);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(0);

  const categories = [
    { id: 'all', label: L('Toutes les Questions', 'All questions', 'جميع الأسئلة') },
    { id: 'setup', label: L('Démarrage & Boutique', 'Getting started & store', 'البدء والإعداد') },
    { id: 'logistics', label: L('Logistique & 69 Wilayas', 'Logistics & 69 wilayas', 'الشحن والـ 69 ولاية') },
    { id: 'billing', label: L('Facturation & Chargily', 'Billing & Chargily', 'الفوترة وشارجيلي باي') },
    { id: 'antiretour', label: L('Intelligence Anti-Retour', 'Anti-return intelligence', 'الذكاء ضد الراجع') },
    { id: 'privacy', label: L('Sécurité & Données', 'Security & data', 'الأمان والخصوصية') }
  ];

  const faqItems = [
    {
      category: 'setup',
      q: L('Combien de temps faut-il pour lancer ma boutique sur Akira ?', 'How long does it take to launch my store on Akira?', 'كم يستغرق إطلاق متجري الأول على أكيرا؟'),
      a: L('Moins de 10 minutes. Notre onboarding guidé vous accompagne pas à pas : saisie du nom de votre boutique, ajout de vos SKUs, liaison de vos comptes Yalidine ou ZR Express, et publication immédiate de votre tunnel de vente optimisé.', 'Under 10 minutes. The guided setup takes you step by step: your store name, your products, your Yalidine or ZR Express accounts, then your sales page goes live.', 'أقل من 10 دقائق. يأخذك معالج الإعداد التفاعلي خطوة بخطوة: إدخال اسم علامتك التجارية، إضافة منتجاتك مع خياراتها، ربط مفاتيح يليدين أو زر إكسبريس، ونشر رابط صفحة الدفع مباشرة.')
    },
    {
      category: 'setup',
      q: L('Puis-je lier mon propre nom de domaine (.dz ou .com) ?', 'Can I connect my own domain (.dz or .com)?', 'هل يمكنني ربط اسم نطاق خاص بي (.dz أو .com)؟'),
      a: L('Oui. Dès le forfait Pro, vous pouvez associer votre nom de domaine personnalisé (ex: boutique.dz ou marque.com) avec certificat SSL automatique et réseau CDN haute performance.', 'Yes. From the Pro plan you can connect your own domain (for example store.dz or brand.com), with an automatic SSL certificate and a fast CDN.', 'نعم! ابتداءً من خطة Pro، يمكنك ربط نطاقك المخصص بكل سهولة مع شهادة أمان SSL تلقائية ومجانية وتسريع CDN فائق السرعة.')
    },
    {
      category: 'logistics',
      q: L('Comment fonctionne le routage automatique entre Yalidine et ZR Express ?', 'How does automatic routing between Yalidine and ZR Express work?', 'كيف يعمل التوجيه الذكي بين يليدين وزر إكسبريس؟'),
      a: L('Akira maintient un index de performance en temps réel pour chacune des 69 wilayas. Selon que le client choisit la livraison à Domicile ou le retrait en Stop-Desk, notre moteur recommande automatiquement le transporteur affichant le meilleur taux de réussite.', 'Akira keeps a live delivery index for each of the 69 wilayas. Depending on whether the customer chooses home delivery or stop-desk pick-up, it suggests the courier with the best success rate there.', 'يحتفظ أكيرا بسجل أداء تاريخي لكل ولاية وبلدية في الجزائر. بناءً على اختيار الزبون (توصيل للمنزل أو استلام من المكتب Stop-Desk)، يوجهك النظام آلياً للناقل الأسرع والأوفر والأعلى في نسبة التسليم.')
    },
    {
      category: 'logistics',
      q: L('Les 10 nouvelles wilayas du Sud sont-elles prises en charge ?', 'Are the newest southern wilayas covered?', 'هل ولايات الجنوب العشر الجديدة مدعومة بالكامل؟'),
      a: L('Absolument. Akira intègre le découpage administratif officiel complet de la République Algérienne, d\'Adrar (01) à El Abiodh Sidi Cheikh (69), incluant Timimoun, In Salah, Djanet, Bordj Badji Mokhtar, In Guezzam, Touggourt et Béni Abbès avec leurs grilles tarifaires respectives.', 'Yes. Akira includes the full official administrative map of Algeria, from Adrar (01) to El Abiodh Sidi Cheikh (69), including Timimoun, In Salah, Djanet, Bordj Badji Mokhtar, In Guezzam, Touggourt and Béni Abbès, each with its rates.', 'نعم 100%. يدعم أكيرا التقسيم الإداري الرسمي الكامل للجزائر من أدرار 01 إلى الأبيض سيدي الشيخ 69، بما فيها تيميمون، عين صالح، جانت، برج باجي مختار، عين قزام، تقرت، وبني عباس.')
    },
    {
      category: 'billing',
      q: L('Comment s\'effectuent les paiements d\'abonnement en Dinars (DZD) ?', 'How are subscriptions paid in dinars (DZD)?', 'كيف يتم الدفع والاشتراك بالدينار الجزائري (DZD)؟'),
      a: L('Tous les règlements s\'effectuent en Dinars Algériens (DZD) via la passerelle officielle Chargily Pay V2. Vous pouvez payer en toute sécurité avec votre carte Edahabia (BaridiMob) ou carte CIB bancaire avec quittance téléchargeable.', 'All payments are in Algerian dinars (DZD) through the Chargily Pay V2 gateway. You pay with an Edahabia (BaridiMob) or CIB card and can download the receipt.', 'تتم المعالجة بالدينار الجزائري بأمان تام عبر بوابة شارجيلي باي الرسمية، باستخدام البطاقة الذهبية لبريد الجزائر أو البطاقات البنكية CIB مع إصدار فاتورة رسمية مطابقة.')
    },
    {
      category: 'billing',
      q: L('Que se passe-t-il si mon magasin dépasse le quota de commandes mensuel ?', 'What happens if my store goes over its monthly order quota?', 'ماذا يحدث إذا تجاوز متجري عدد الطلبيات المسموح به شهرياً؟'),
      a: L('Votre boutique ne s\'arrête jamais d\'enregistrer les ventes. Akira applique un tarif transparent à l\'usage pour les commandes excédentaires (+10 DZD par commande au-delà du forfait Pro) avec notifications préventives à 80% et 100% du quota.', 'Your store never stops taking orders. Orders above your plan are billed transparently (+10 DZD per order above the Pro plan), and you are notified at 80% and 100% of your quota.', 'متجرك لا يتوقف أبداً عن استقبال الطلبيات. يتحول الحساب تلقائياً إلى تسعيرة شفافة حسب الاستخدام الإضافي (مثلاً +10 دج لكل طلب إضافي على خطة Pro) مع تنبيهات استباقية.')
    },
    {
      category: 'antiretour',
      q: L('Le moteur anti-retour annule-t-il automatiquement les commandes ?', 'Does the anti-return engine cancel orders automatically?', 'هل يقوم نظام أكيرا بإلغاء الطلبيات تلقائياً؟'),
      a: L('Non. Akira n\'annule jamais arbitrairement vos commandes. Il leur attribue un score de confiance (Sécurisé, À Vérifier, Risque Élevé) et déclenche des actions intelligentes : relance WhatsApp interactive, recommandation Stop-Desk ou alerte pour votre équipe.', 'No. Akira never cancels an order on its own. It gives each order a trust score (safe, to check, high risk) and triggers an action: a WhatsApp follow-up, a stop-desk suggestion or an alert for your team.', 'كلا! أكيرا لا يلغي أي طلبية من تلقاء نفسه، بل يمنح كل طلب مؤشر ثقة دقيق (آمن، مراجعة، خطر مرتفع) ويوجهه لمسار حماية: إرسال زر تأكيد على واتساب، أو اقتراح الاستلام من المكتب، أو التنبيه قبل التغليف.')
    },
    {
      category: 'antiretour',
      q: L('Comment fonctionne l\'inspection en quarantaine des colis retournés ?', 'How does quarantine inspection of returned parcels work?', 'كيف يعمل مسار تفتيش وعزل الطرود الراجعة؟'),
      a: L('Lorsqu\'un transporteur ramène un colis non livré, Akira l\'isole automatiquement dans un inventaire de quarantaine. Un membre de votre équipe vérifie l\'intégrité de l\'emballage avant de valider la remise en vente.', 'When a courier brings back an undelivered parcel, Akira puts it in a quarantine stock. Someone on your team checks the packaging before it goes back on sale.', 'عندما يعيد الناقل طرداً لم يُستلم، يضعه أكيرا في قسم العزل بدلاً من إعادته عشوائياً للمخزون المتاح للبيع. يقوم فريقك بتفتيش التغليف وتسجيل الأضرار إن وُجدت قبل الموافقة على إعادة إدراجه.')
    },
    {
      category: 'privacy',
      q: L('Mes données clients et mon chiffre d\'affaires sont-ils confidentiels ?', 'Are my customer data and revenue kept confidential?', 'هل بيانات زبائني وهوامش أرباحي في أمان؟'),
      a: L('Rigoureusement. Chaque base marchand est strictement isolée et protégée par un chiffrement de niveau bancaire. Akira ne commercialise ni ne partage aucune information sur vos acheteurs ou vos volumes de vente.', 'Yes. Each merchant\'s data is kept separate and encrypted. Akira never sells or shares anything about your buyers or your sales volume.', 'بكل تأكيد. كل قاعدة بيانات معزولة ومحمية بتشفير مصرفي. أكيرا لا يشارك أو يبيع أرقام هواتف زبائنك أو بيانات مبيعاتك لأي طرف ثالث نهائياً.')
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
