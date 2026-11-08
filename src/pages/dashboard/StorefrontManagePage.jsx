import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Store, ExternalLink, Globe, Palette, Sparkles, Smartphone, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StorefrontManagePage() {
  const { user, setUser, language } = useAkira();
  const isAr = language === 'ar';
  const [storeName, setStoreName] = useState(user.businessName);
  const [slogan, setSlogan] = useState(isAr ? "منتجات وإلكترونيات عالية الجودة مع توصيل سريع للـ 58 ولاية" : "Produits High-Tech & Accessoires Livrés en 58 Wilayas");
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    if (setUser) {
      setUser(prev => ({
        ...prev,
        businessName: storeName,
        storeSlug: storeName.toLowerCase().replace(/[^a-z0-9]/g, '-')
      }));
    }
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="space-y-8 font-sans">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
            <Store className="w-3.5 h-3.5" />
            <span>{isAr ? 'متجر الزبائن العام' : 'Vitrine Publique'}</span>
          </span>
          <span className="text-xs text-[#a69580]">{isAr ? 'شراء ودفع عند الاستلام في 58 ولاية' : 'Tunnel E-Commerce 58 Wilayas'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-[#fbf7f0] tracking-tight mt-2">
          {isAr ? 'إعدادات متجري الإلكتروني للزبائن' : 'Personnalisation du Storefront Client'}
        </h1>
        <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
          {isAr 
            ? 'تخصيص اسم المتجر، الشعار الإعلاني، استمارة طلب الشراء السريع والدفع عند الاستلام.' 
            : 'Configuration de votre boutique publique, formulaire de validation COD express et identité de marque.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.1)] pb-4">
            <div>
              <h3 className="text-lg font-bold text-[#fbf7f0] tracking-tight">
                {isAr ? 'المتجر:' : 'Boutique :'} {user.businessName}
              </h3>
              <span className="text-xs font-mono text-[#c8864e] block mt-0.5">akira-dz.com/store/{user.storeSlug}</span>
            </div>
            <Link
              to={`/store/${user.storeSlug}`}
              target="_blank"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] text-xs font-semibold flex items-center gap-2 shadow-lg shadow-[#804d2a]/20 transition"
            >
              <span>{isAr ? 'زيارة المتجر' : 'Visiter'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'اسم المتجر المعروض للزبائن' : "Nom d'Enseigne Public"}</label>
              <input 
                type="text" 
                value={storeName} 
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
              />
            </div>

            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'الشعار / الوصف التعريفي' : 'Slogan / Sous-Titre Commercial'}</label>
              <input 
                type="text" 
                value={slogan} 
                onChange={(e) => setSlogan(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)]">
                <label className="block text-[#a69580] mb-1.5 font-medium">{isAr ? 'التصميم اللوني' : 'Palette Principale'}</label>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-gradient-to-r from-[#804d2a] to-[#c8864e] shadow-sm" />
                  <span className="text-[#fbf7f0] font-medium">{isAr ? 'بني قهوة وبيج كريمي' : 'Café & Crème Obsidienne'}</span>
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)]">
                <label className="block text-[#a69580] mb-1.5 font-medium">{isAr ? 'طريقة الشراء' : 'Mode de Commande'}</label>
                <span className="text-[#c8864e] font-semibold block pt-0.5">{isAr ? 'دفع عند الاستلام COD' : 'COD Express + Chargily'}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              {savedToast ? (
                <span className="text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>{isAr ? 'تم حفظ التعديلات بنجاح!' : 'Modifications enregistrées !'}</span>
                </span>
              ) : <div />}

              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-semibold text-xs shadow-md shadow-[#804d2a]/30 transition"
              >
                {isAr ? 'حفظ إعدادات المتجر' : 'Sauvegarder les Réglages'}
              </button>
            </div>
          </form>
        </div>

        {/* Live Mobile Frame Preview */}
        <div className="lg:col-span-5 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.1)] pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#c8864e] flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5" />
              <span>{isAr ? 'معاينة شاشة الهاتف للزبون' : 'Aperçu Mobile Client'}</span>
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0a0806] border border-[#804d2a]/40 space-y-3">
            <div className="text-center space-y-1">
              <div className="text-sm font-bold text-[#fbf7f0]">{storeName}</div>
              <div className="text-[11px] text-[#ded2be]/80">{slogan}</div>
            </div>

            <div className="p-3 rounded-xl bg-[#18120c] border border-[rgba(230,185,141,0.1)] text-[11px] space-y-2 text-[#ded2be]">
              <div className="flex justify-between items-center text-[#fbf7f0] font-semibold">
                <span>{isAr ? 'استمارة طلب الشراء السريع' : 'Validation COD Express'}</span>
                <span className="text-emerald-400 font-mono text-[10px]">58 Wilayas</span>
              </div>
              <div className="p-2 rounded-lg bg-black/40 text-[#a69580] text-[10px]">
                {isAr ? 'الاسم، رقم الهاتف والولاية...' : 'Nom, Téléphone, Wilaya...'}
              </div>
              <div className="w-full py-2 rounded-xl bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-center text-[#fbf7f0] font-bold text-[11px]">
                {isAr ? 'تأكيد الطلب والدفع عند الاستلام' : 'Commander en Paiement à la Livraison'}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
