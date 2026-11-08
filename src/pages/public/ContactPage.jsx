import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Check, 
  ArrowUpRight, 
  Clock, 
  ShieldCheck, 
  MessageSquare,
  Sparkles,
  Send
} from 'lucide-react';
import HalftoneWaveBackground from '../../components/common/HalftoneWaveBackground';
import AkiraMascot from '../../components/common/AkiraMascot';
import { useAkira } from '../../context/AkiraContext';

export default function ContactPage() {
  const { language } = useAkira();
  const isAr = language === 'ar';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'sales',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact-page font-sans text-[#fbf7f0] min-h-screen">
      
      {/* Hero Header */}
      <HalftoneWaveBackground
        className="pt-28 pb-16 px-6 sm:px-12 relative overflow-hidden"
        bgColor="#0a0806"
        dotColor="245, 239, 230"
        accentColor="200, 134, 78"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#18130e]/90 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold tracking-wider uppercase backdrop-blur-md shadow-lg shadow-black/40 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isAr ? 'فريق الدعم والمبيعات' : 'Équipe Support & Partenariats'}</span>
          </div>

          <h1 
            className="text-4xl sm:text-6xl font-black text-[#fbf7f0] tracking-tight leading-[1.08] max-w-3xl"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            {isAr ? (
              <>تحدث مباشرة مع فريق <span className="text-[#c8864e]">أكيرا الجزائر</span>.</>
            ) : (
              <>Échangez directement avec l'équipe <span className="text-[#c8864e]">Akira Algérie</span>.</>
            )}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#ded2be] max-w-2xl leading-relaxed">
            {isAr
              ? 'لديك استفسار حول الربط مع يليدين، إعدادات الدفع عبر شارجيلي، أو خطط الشركات الكبرى؟ خبراؤنا في الجزائر العاصمة يجيبونك خلال ساعتين.'
              : 'Une question sur les quotas, l\'intégration de vos clés API Yalidine ou ZR Express, ou le déploiement sur-mesure ? Notre équipe d\'Alger vous répond sous 2h.'}
          </p>

        </div>
      </HalftoneWaveBackground>

      {/* Main Grid: Form + Info Cards */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#140f0b] border border-[rgba(230,185,141,0.18)] rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
            
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 
                  className="text-2xl font-bold text-[#fbf7f0]"
                  style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                >
                  {isAr ? 'تم استلام رسالتك بنجاح !' : 'Message reçu avec succès !'}
                </h3>
                <p className="text-xs sm:text-sm text-[#ded2be] max-w-md mx-auto leading-relaxed">
                  {isAr
                    ? 'شكراً لتواصلك. سيقوم أحد مستشارينا بالاطلاع على طلبك ومراسلتك عبر الواتساب أو البريد الإلكتروني خلال أوقات العمل.'
                    : 'Merci pour votre message. Un spécialiste produit va examiner votre demande et vous recontacter par WhatsApp ou email dans les plus brefs délais.'}
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-[#18120c] hover:bg-[#221810] border border-[rgba(230,185,141,0.2)] text-xs font-semibold text-[#fbf7f0] transition cursor-pointer"
                  >
                    {isAr ? 'إرسال رسالة أخرى' : 'Envoyer un autre message'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 
                    className="text-xl sm:text-2xl font-bold text-[#fbf7f0]"
                    style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                  >
                    {isAr ? 'أرسل لنا استفسارك' : 'Formulaire de Contact'}
                  </h3>
                  <p className="text-xs text-[#a69580] mt-1">
                    {isAr ? 'املأ الحقول التالية وسنتواصل معك فوراً.' : 'Renseignez vos coordonnées pour être contacté en priorité.'}
                  </p>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[#ded2be] mb-1.5 font-medium">
                      {isAr ? 'الاسم واللقب / اسم المتجر' : 'Nom Complet & Nom de Boutique'}
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={isAr ? 'مثال: محمد أمين — متجر دزاد' : 'ex: Mohamed Amine (DzAir Tech)'}
                      className="w-full px-4 py-3 rounded-xl bg-[#18120c] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] outline-none focus:border-[#804d2a] transition"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#ded2be] mb-1.5 font-medium">
                        {isAr ? 'البريد الإلكتروني' : 'Email Professionnel'}
                      </label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="contact@boutique.dz"
                        className="w-full px-4 py-3 rounded-xl bg-[#18120c] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] outline-none focus:border-[#804d2a] transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[#ded2be] mb-1.5 font-medium">
                        {isAr ? 'رقم الهاتف الجزائري' : 'Numéro Mobile Algérien'}
                      </label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0550 12 34 89"
                        className="w-full px-4 py-3 rounded-xl bg-[#18120c] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] font-mono outline-none focus:border-[#804d2a] transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#ded2be] mb-1.5 font-medium">
                      {isAr ? 'موضوع الاستفسار' : 'Objet de la demande'}
                    </label>
                    <select
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#18120c] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] outline-none focus:border-[#804d2a] transition"
                    >
                      <option value="sales">{isAr ? 'طلب استعراض تجريبي للمنصة' : 'Démonstration personnalisée'}</option>
                      <option value="couriers">{isAr ? 'ربط مفاتيح API يليدين وزر إكسبريس' : 'Connecteurs API Yalidine & ZR Express'}</option>
                      <option value="billing">{isAr ? 'استفسار حول فوترة شارجيلي بالدينار' : 'Paiements Chargily Pay & Facturation'}</option>
                      <option value="enterprise">{isAr ? 'خطة المؤسسات وحجم الطلبات الكبير' : 'Offre Enterprise (+10 000 colis/mois)'}</option>
                      <option value="support">{isAr ? 'دعم فني لتاجر مسجل' : 'Support technique marchand'}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#ded2be] mb-1.5 font-medium">
                      {isAr ? 'نص الرسالة' : 'Votre message'}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={isAr ? 'أخبرنا عن نشاطك وحجم طلبياتك الشهرية...' : 'Précisez votre volume mensuel estimé ou vos questions...'}
                      className="w-full px-4 py-3 rounded-xl bg-[#18120c] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] outline-none focus:border-[#804d2a] transition resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold text-xs tracking-wide shadow-xl shadow-[#804d2a]/30 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isAr ? 'إرسال الرسالة إلى الفريق' : 'Envoyer la demande'}</span>
                </button>
              </form>
            )}

          </div>

          {/* Right: Instant Channels & Office (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Akira Mascot Card */}
            <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.18)] rounded-3xl p-6 sm:p-8 shadow-xl flex items-center gap-5">
              <AkiraMascot size={75} mood="winking" showGlow={true} />
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#c8864e]">
                  {isAr ? 'رد فوري عبر واتساب' : 'Réponse Prioritaire'}
                </span>
                <h4 
                  className="text-base font-bold text-[#fbf7f0]"
                  style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
                >
                  {isAr ? 'هل تحتاج إجابة عاجلة؟' : 'Besoin d\'une réponse rapide ?'}
                </h4>
                <p className="text-xs text-[#ded2be]/80 leading-snug">
                  {isAr
                    ? 'يمكنك مراسلتنا مباشرة على واتساب لتسريع تفعيل حسابك.'
                    : 'Notre équipe est également joignable sur WhatsApp pour les urgences.'}
                </p>
              </div>
            </div>

            {/* Direct WhatsApp Channel Card */}
            <a
              href="https://wa.me/213550123456?text=Salam%20Akira%2C%20je%20souhaite%20des%20informations%20sur%20la%20plateforme."
              target="_blank"
              rel="noreferrer"
              className="block p-6 rounded-3xl bg-[#0b141a] hover:bg-[#101d26] border border-emerald-500/30 shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-emerald-400 tracking-wider">WhatsApp Direct</span>
                    <div className="text-sm font-bold text-[#fbf7f0] font-mono">+213 550 12 34 56</div>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <p className="mt-3 text-xs text-[#aebac1]">
                {isAr ? 'انقر لفتح محادثة واتساب فورية مع أحد خبرائنا.' : 'Cliquez pour ouvrir un chat direct avec un conseiller commercial.'}
              </p>
            </a>

            {/* Direct Email Card */}
            <div className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.18)] shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#804d2a]/20 text-[#c8864e] flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#a69580] tracking-wider">Email Officiel</span>
                  <div className="text-sm font-bold text-[#fbf7f0]">contact@akira.dz</div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-[rgba(230,185,141,0.1)]">
                <div className="w-10 h-10 rounded-2xl bg-[#804d2a]/20 text-[#c8864e] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#a69580] tracking-wider">Siège Opérationnel</span>
                  <div className="text-xs text-[#ded2be]">Cyberpark de Sidi Abdellah &amp; Bab Ezzouar, Alger</div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-[rgba(230,185,141,0.1)]">
                <div className="w-10 h-10 rounded-2xl bg-[#804d2a]/20 text-[#c8864e] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#a69580] tracking-wider">Horaires de Permanence</span>
                  <div className="text-xs text-[#ded2be]">Dimanche au Jeudi : 08h30 — 17h30</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
