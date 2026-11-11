import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { Store, ExternalLink, Globe, Palette, Sparkles, Smartphone, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StorefrontManagePage() {
  const { user, setUser, language } = useAkira();
  const isAr = language === 'ar';
  const [storeName, setStoreName] = useState(user.businessName);
  const [slogan, setSlogan] = useState(isAr ? "منتجات وإلكترونيات عالية الجودة مع توصيل سريع للـ 69 ولاية" : "Produits High-Tech & Accessoires Livrés en 69 Wilayas");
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
          <span className="px-3.5 py-1 rounded-full bg-[#d2ff3a]/10 text-[#d2ff3a] border border-[#d2ff3a]/15 text-xs font-semibold flex items-center gap-1.5">
            <Store className="w-3.5 h-3.5" />
            <span>{isAr ? 'متجر الزبائن العام' : 'Vitrine Publique'}</span>
          </span>
          <span className="text-xs text-[#8e9891]">{isAr ? 'شراء ودفع عند الاستلام في 69 ولاية' : 'Tunnel E-Commerce 69 Wilayas'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-[#f5f6f5] tracking-tight mt-2">
          {isAr ? 'إعدادات متجري الإلكتروني للزبائن' : 'Personnalisation du Storefront Client'}
        </h1>
        <p className="text-xs sm:text-sm text-[#ccd0cd] mt-1">
          {isAr 
            ? 'تخصيص اسم المتجر، الشعار الإعلاني، استمارة طلب الشراء السريع والدفع عند الاستلام.' 
            : 'Configuration de votre boutique publique, formulaire de validation COD express et identité de marque.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-[#0d100f] border border-[rgba(226,240,232,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-[rgba(226,240,232,0.1)] pb-4">
            <div>
              <h3 className="text-lg font-bold text-[#f5f6f5] tracking-tight">
                {isAr ? 'المتجر:' : 'Boutique :'} {user.businessName}
              </h3>
              <span className="text-xs font-mono text-[#d2ff3a] block mt-0.5">akira-dz.com/store/{user.storeSlug}</span>
            </div>
            <Link
              to={`/store/${user.storeSlug}`}
              target="_blank"
              className="px-5 py-2.5 rounded-full ak-grad hover:brightness-110 text-[#f5f6f5] text-xs font-semibold flex items-center gap-2 shadow-lg shadow-[#d2ff3a]/10 transition"
            >
              <span>{isAr ? 'زيارة المتجر' : 'Visiter'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-[#ccd0cd] mb-1.5 font-medium">{isAr ? 'اسم المتجر المعروض للزبائن' : "Nom d'Enseigne Public"}</label>
              <input 
                type="text" 
                value={storeName} 
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#101312] border border-[#7fe7ff]/20 text-[#f5f6f5] outline-none focus:border-[#d2ff3a] transition" 
              />
            </div>

            <div>
              <label className="block text-[#ccd0cd] mb-1.5 font-medium">{isAr ? 'الشعار / الوصف التعريفي' : 'Slogan / Sous-Titre Commercial'}</label>
              <input 
                type="text" 
                value={slogan} 
                onChange={(e) => setSlogan(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#101312] border border-[#7fe7ff]/20 text-[#f5f6f5] outline-none focus:border-[#d2ff3a] transition" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 rounded-2xl bg-[#101312] border border-[rgba(226,240,232,0.1)]">
                <label className="block text-[#8e9891] mb-1.5 font-medium">{isAr ? 'التصميم اللوني' : 'Palette Principale'}</label>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg ak-grad shadow-sm" />
                  <span className="text-[#f5f6f5] font-medium">{isAr ? 'بني قهوة وبيج كريمي' : 'Café & Crème Obsidienne'}</span>
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#101312] border border-[rgba(226,240,232,0.1)]">
                <label className="block text-[#8e9891] mb-1.5 font-medium">{isAr ? 'طريقة الشراء' : 'Mode de Commande'}</label>
                <span className="text-[#d2ff3a] font-semibold block pt-0.5">{isAr ? 'دفع عند الاستلام COD' : 'COD Express + Chargily'}</span>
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
                className="px-6 py-2.5 rounded-full ak-grad hover:brightness-110 text-[#f5f6f5] font-semibold text-xs shadow-md shadow-[#d2ff3a]/15 transition"
              >
                {isAr ? 'حفظ إعدادات المتجر' : 'Sauvegarder les Réglages'}
              </button>
            </div>
          </form>
        </div>

        {/* Live Mobile Frame Preview */}
        <div className="lg:col-span-5 bg-[#0d100f] border border-[rgba(226,240,232,0.14)] rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[rgba(226,240,232,0.1)] pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#d2ff3a] flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5" />
              <span>{isAr ? 'معاينة شاشة الهاتف للزبون' : 'Aperçu Mobile Client'}</span>
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#070808] border border-[#d2ff3a]/20 space-y-3">
            <div className="text-center space-y-1">
              <div className="text-sm font-bold text-[#f5f6f5]">{storeName}</div>
              <div className="text-[11px] text-[#ccd0cd]/80">{slogan}</div>
            </div>

            <div className="p-3 rounded-xl bg-[#101211] border border-[rgba(226,240,232,0.1)] text-[11px] space-y-2 text-[#ccd0cd]">
              <div className="flex justify-between items-center text-[#f5f6f5] font-semibold">
                <span>{isAr ? 'استمارة طلب الشراء السريع' : 'Validation COD Express'}</span>
                <span className="text-emerald-400 font-mono text-[10px]">69 Wilayas</span>
              </div>
              <div className="p-2 rounded-lg bg-black/40 text-[#8e9891] text-[10px]">
                {isAr ? 'الاسم، رقم الهاتف والولاية...' : 'Nom, Téléphone, Wilaya...'}
              </div>
              <div className="w-full py-2 rounded-xl ak-grad text-center text-[#f5f6f5] font-bold text-[11px]">
                {isAr ? 'تأكيد الطلب والدفع عند الاستلام' : 'Commander en Paiement à la Livraison'}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
