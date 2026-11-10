import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';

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
      links: [
        ['/blog', 'Blog'],
        ['/faq', 'FAQ'],
        ['/about', L('À propos', 'About', 'من نحن')],
        ['/contact', 'Contact'],
      ],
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
    <footer className="ak-foot">
      <div className="ak-foot-top">
        <div className="ak-foot-lead">
          <p>{L('Le copilote anti-retour des marchands algériens.', 'The anti-return copilot for Algerian merchants.', 'مساعد التجار الجزائريين ضد المرتجعات.')}</p>
          <Link to="/register" className="ak-foot-cta">
            {L("Démarrer l'essai gratuit", 'Start the free trial', 'ابدأ التجربة المجانية')} <ArrowUpRight size={22} strokeWidth={1.25} />
          </Link>
        </div>
        {cols.map((col) => (
          <div className="ak-foot-col" key={col.title}>
            <span>{col.title}</span>
            {col.links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          </div>
        ))}
      </div>
      <div className="ak-foot-word" aria-hidden="true" dir="ltr">Akira<i>.</i></div>
      <div className="ak-foot-base">
        <span>© {new Date().getFullYear()} Akira Commerce Technologies</span>
        <span>{L('58 wilayas · Paiement DZD via Chargily Pay', '58 wilayas · DZD billing via Chargily Pay', '58 ولاية · الدفع بالدينار عبر شارجيلي')}</span>
        <span>{L('Conçu à Alger', 'Made in Algiers', 'صُنع في الجزائر')} 🇩🇿</span>
      </div>
    </footer>
  );
}
