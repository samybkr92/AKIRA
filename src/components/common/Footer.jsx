import React from 'react';
import { Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { AkiraMark } from './AkiraLogo';
import { LangSwitch, Arrow } from './Header';
import { Magnetic, Scramble } from '../../site/experience';

export default function Footer() {
  const { language } = useAkira();
  const L = (fr, en, ar) => (language === 'ar' ? ar : language === 'en' ? en : fr);

  const cols = [
    {
      title: L('Produit', 'Product', 'المنتج'),
      links: [
        ['/features', L('Fonctionnalités', 'Features', 'المزايا')],
        ['/pricing', L('Tarifs', 'Pricing', 'الأسعار')],
        ['/dashboard', L('Démo du tableau de bord', 'Dashboard demo', 'لوحة التحكم التجريبية')],
        ['/store/dzair-tech', L('Boutique démo', 'Demo storefront', 'متجر تجريبي')],
      ],
    },
    {
      title: L('Ressources', 'Resources', 'الموارد'),
      links: [['/blog', L('Blog', 'Blog', 'المدونة')], ['/faq', L('FAQ', 'FAQ', 'الأسئلة الشائعة')], ['/about', L('À propos', 'About', 'من نحن')], ['/contact', L('Contact', 'Contact', 'اتصل بنا')]],
    },
    {
      title: L('Légal', 'Legal', 'قانوني'),
      links: [
        ['/terms', L('Conditions', 'Terms', 'الشروط')],
        ['/privacy', L('Confidentialité', 'Privacy', 'الخصوصية')],
        ['/refund-policy', L('Remboursement', 'Refunds', 'الاسترجاع')],
        ['/cookies', 'Cookies'],
      ],
    },
  ];

  return (
    <footer className="sf">
      <div className="sf-top">
        <div className="sf-lead">
          <span className="sf-kicker"><AkiraMark size={18} /> {L('Anti-retour pour le COD algérien', 'Return control for Algerian COD', 'مكافحة المرتجعات للدفع عند الاستلام')}</span>
          <p>{L('Expédiez moins de colis qui reviennent.', 'Ship fewer parcels that come back.', 'اشحن طروداً أقل تعود إليك.')}</p>
          <Magnetic>
            <Link to="/register" className="sbtn" data-cursor="link"><span>{L('Essayer gratuitement', 'Start free', 'جرّب مجاناً')}</span><i><Arrow /></i></Link>
          </Magnetic>
        </div>
        <div className="sf-cols">
          {cols.map((col) => (
            <div className="sf-col" key={col.title}>
              <span>{col.title}</span>
              {col.links.map(([to, label]) => <Link key={to} to={to}><Scramble text={label} /></Link>)}
            </div>
          ))}
        </div>
      </div>
      {/* each letter group carries its own gradient: Safari does not paint a parent's clipped text into nested boxes */}
      <div className="sf-word" aria-hidden="true" dir="ltr"><span className="sf-g">ak</span><span className="sf-word-i"><span className="sf-g">ı</span><i /></span><span className="sf-g">ra</span></div>
      <div className="sf-base">
        <span>© {new Date().getFullYear()} Akira Commerce Technologies</span>
        <span>{L('Carte : © contributeurs OpenStreetMap (ODbL)', 'Map: © OpenStreetMap contributors (ODbL)', 'الخريطة: © مساهمو OpenStreetMap (ODbL)')}</span>
        <LangSwitch />
      </div>
    </footer>
  );
}
