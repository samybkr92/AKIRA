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
    <footer className="site-footer font-sans">
      <div className="footer-top">
        <Link to="/" className="footer-brand" aria-label="Akira Home">
          <AkiraLogo size={32} tag="V4.0" />
        </Link>
        <p className="text-sm text-[#ded2be] max-w-md">
          {isAr 
            ? 'منصة الذكاء التجاري وحماية مبيعات الدفع عند الاستلام في الـ 58 ولاية الجزائرية.'
            : isEn
            ? 'The Algerian commerce intelligence copilot protecting merchants from failed COD returns across all 58 wilayas.'
            : 'Le copilote intelligent qui protège les marchands algériens des retours de colis COD sur les 58 wilayas.'}
        </p>
        <Link to="/register" className="footer-start">
          <span>{isAr ? 'إنشاء حساب تاجر مجاني' : isEn ? 'Start free trial' : 'Démarrer gratuitement'}</span>
          <span>↗</span>
        </Link>
      </div>

      <div className="footer-grid">
        <div>
          <span className="footer-label">{isAr ? 'المنصة' : 'Plateforme'}</span>
          <Link to="/features">{isAr ? 'المميزات' : 'Fonctionnalités'}</Link>
          <Link to="/pricing">{isAr ? 'الأسعار والخطط' : 'Tarifs & Abonnements'}</Link>
          <Link to="/dashboard">{isAr ? 'لوحة التحكم' : 'Tableau de Bord'}</Link>
          <Link to="/store/dzair-tech" target="_blank">{isAr ? 'معاينة متجر تجريبي' : 'Storefront Démo'}</Link>
        </div>

        <div>
          <span className="footer-label">{isAr ? 'الموارد والمعلومات' : 'Ressources'}</span>
          <Link to="/about">{isAr ? 'عن أكيرا' : 'À Propos'}</Link>
          <Link to="/blog">{isAr ? 'المدونة ودراسات الحالة' : 'Blog & Études de Cas'}</Link>
          <Link to="/faq">{isAr ? 'الأسئلة الشائعة' : 'FAQ Marchands'}</Link>
          <Link to="/contact">{isAr ? 'اتصل بالدعم' : 'Contact Support'}</Link>
        </div>

        <div>
          <span className="footer-label">{isAr ? 'شركاء الشحن والـ 58 ولاية' : 'Transport & 58 Wilayas'}</span>
          <Link to="/features">{isAr ? 'ربط يليدين إكسبريس' : 'API Yalidine Express'}</Link>
          <Link to="/features">{isAr ? 'ربط زر إكسبريس' : 'API ZR Express'}</Link>
          <Link to="/features">{isAr ? 'بوالص الشحن الحرارية A6' : 'Bordereaux Thermiques A6'}</Link>
          <Link to="/features">{isAr ? 'تأكيد واتساب بالدارجة' : 'Relances WhatsApp Darija'}</Link>
        </div>

        <div className="footer-note">
          <span className="footer-label">{isAr ? 'مصمم للواقع الميداني الجزائري' : 'Conçu pour le Terrain Algérien'}</span>
          <p className="text-xs text-[#ded2be] leading-relaxed">
            {isAr 
              ? '58 ولاية كاملة • حسابات أسعار المكاتب والمنازل • دفع آمن بالبطاقة الذهبية و CIB عبر شارجيلي باي.'
              : '58 Wilayas connectées • Calcul Stop-Desk vs Domicile • Règlements officiels DZD par carte Edahabia & CIB via Chargily Pay.'}
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Akira Commerce Technologies. {isAr ? 'كافة الحقوق محفوظة.' : 'Tous droits réservés.'}</span>
        <span>{isAr ? 'صُنع بدقة واحترافية للتجار في الجزائر 🇩🇿' : 'Fait avec fierté pour les marchands en Algérie 🇩🇿'}</span>
      </div>
    </footer>
  );
}
