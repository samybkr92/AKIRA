import React from 'react';
import { Link } from 'react-router-dom';
import AkiraLogo from './AkiraLogo';
import { useAkira } from '../../context/AkiraContext';
import { ShieldCheck, Truck, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';

  return (
    <footer className="footer closing font-sans border-t border-[rgba(230,185,141,0.14)] bg-[#070605] py-16 text-[#ded2be]">
      <div className="wrap space-y-12">
        <div className="footer-top flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-[rgba(230,185,141,0.1)]">
          <div className="space-y-3">
            <Link to="/" className="footer-brand inline-block" aria-label="Akira Home">
              <AkiraLogo size={32} tag="V4.0" />
            </Link>
            <p className="text-xs sm:text-sm text-[#ded2be] max-w-lg leading-relaxed">
              {isAr 
                ? 'منصة الذكاء التجاري وحماية مبيعات الدفع عند الاستلام في الـ 58 ولاية الجزائرية.'
                : isEn
                ? 'The Algerian commerce intelligence copilot protecting merchants from failed COD returns across all 58 wilayas.'
                : 'Le copilote intelligent qui protège les marchands algériens des retours de colis COD sur les 58 wilayas.'}
            </p>
          </div>

          <div>
            <Link 
              to="/register" 
              className="btn btn--primary inline-flex items-center gap-2 text-xs font-bold px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#804d2a] to-[#c8864e] text-white hover:brightness-110 shadow-lg transition"
            >
              <span>{isAr ? 'إنشاء حساب تاجر مجاني' : isEn ? 'Start free trial' : 'Démarrer gratuitement'}</span>
              <svg className="m-arrow w-3.5 h-3.5 rtl:rotate-180" viewBox="0 0 12 12" aria-hidden="true">
                <path className="m-arrow__stem" d="M1 6h8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="footer-grid grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          <div className="space-y-2.5 flex flex-col">
            <span className="footer-label text-[11px] font-bold uppercase tracking-wider text-[#fcfaf6]">{isAr ? 'المنصة' : 'Plateforme'}</span>
            <Link to="/features" className="hover:text-[#c8864e] transition">{isAr ? 'المميزات' : 'Fonctionnalités'}</Link>
            <Link to="/pricing" className="hover:text-[#c8864e] transition">{isAr ? 'الأسعار والخطط' : 'Tarifs & Abonnements'}</Link>
            <Link to="/dashboard" className="hover:text-[#c8864e] transition">{isAr ? 'لوحة التحكم' : 'Tableau de Bord'}</Link>
            <Link to="/store/dzair-tech" target="_blank" className="hover:text-[#c8864e] transition">{isAr ? 'معاينة متجر تجريبي' : 'Storefront Démo'}</Link>
          </div>

          <div className="space-y-2.5 flex flex-col">
            <span className="footer-label text-[11px] font-bold uppercase tracking-wider text-[#fcfaf6]">{isAr ? 'الموارد والمعلومات' : 'Ressources'}</span>
            <Link to="/about" className="hover:text-[#c8864e] transition">{isAr ? 'عن أكيرا' : 'À Propos'}</Link>
            <Link to="/blog" className="hover:text-[#c8864e] transition">{isAr ? 'المدونة ودراسات الحالة' : 'Blog & Études de Cas'}</Link>
            <Link to="/faq" className="hover:text-[#c8864e] transition">{isAr ? 'الأسئلة الشائعة' : 'FAQ Marchands'}</Link>
            <Link to="/contact" className="hover:text-[#c8864e] transition">{isAr ? 'اتصل بالدعم' : 'Contact Support'}</Link>
          </div>

          <div className="space-y-2.5 flex flex-col">
            <span className="footer-label text-[11px] font-bold uppercase tracking-wider text-[#fcfaf6]">{isAr ? 'شركاء الشحن' : 'Transporteurs API'}</span>
            <Link to="/features" className="hover:text-[#c8864e] transition">{isAr ? 'ربط يليدين إكسبريس' : 'API Yalidine Express'}</Link>
            <Link to="/features" className="hover:text-[#c8864e] transition">{isAr ? 'ربط زر إكسبريس' : 'API ZR Express'}</Link>
            <Link to="/features" className="hover:text-[#c8864e] transition">{isAr ? 'بوالص الشحن الحرارية A6' : 'Bordereaux Thermiques A6'}</Link>
            <Link to="/features" className="hover:text-[#c8864e] transition">{isAr ? 'تأكيد واتساب بالدارجة' : 'Relances WhatsApp Darija'}</Link>
          </div>

          <div className="footer-note space-y-2.5">
            <span className="footer-label text-[11px] font-bold uppercase tracking-wider text-[#fcfaf6]">{isAr ? 'الواقع الميداني الجزائري' : 'Terrain Algérien'}</span>
            <p className="text-xs text-[#a69580] leading-relaxed">
              {isAr 
                ? '58 ولاية كاملة • حسابات أسعار المكاتب والمنازل • دفع آمن بالبطاقة الذهبية و CIB عبر شارجيلي باي.'
                : '58 Wilayas connectées • Calcul Stop-Desk vs Domicile • Règlements officiels DZD par carte Edahabia & CIB via Chargily Pay.'}
            </p>
          </div>
        </div>

        <div className="footer-bottom flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 border-t border-[rgba(230,185,141,0.08)] text-[11px] text-[#a69580]">
          <span>© {new Date().getFullYear()} Akira Commerce Technologies. {isAr ? 'كافة الحقوق محفوظة.' : 'Tous droits réservés.'}</span>
          <span>{isAr ? 'صُنع بدقة واحترافية للتجار في الجزائر 🇩🇿' : 'Fait avec fierté pour les 58 wilayas d\'Algérie 🇩🇿'}</span>
        </div>
      </div>
    </footer>
  );
}
