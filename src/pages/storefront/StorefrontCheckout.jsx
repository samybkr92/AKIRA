import React, { useState } from 'react';
import { useSearchParams, useNavigate, useParams, Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import { ShoppingBag, Truck, ShieldCheck, ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';

export default function StorefrontCheckout() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { storeSlug } = useParams();
  const { products, placeStorefrontOrder, recordCheckoutEvent, language } = useAkira();
  const isAr = language === 'ar';

  const preselectedProductId = searchParams.get('product') || products[0]?.id;
  const product = products.find(p => p.id === preselectedProductId) || products[0];

  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState(isAr ? 'محمد أمين' : 'Anis Mansouri');
  const [phone, setPhone] = useState('0554192837');
  const [wilayaCode, setWilayaCode] = useState('16'); // Alger
  const [commune, setCommune] = useState('Bab Ezzouar');
  const [address, setAddress] = useState('Cité 5 Juillet, Bâtiment C');
  const [deliveryType, setDeliveryType] = useState('Home'); // 'Home' | 'Stop-Desk'
  const [consentWhatsApp, setConsentWhatsApp] = useState(true);

  const selectedWilaya = ALGERIA_WILAYAS.find(w => w.code === wilayaCode) || ALGERIA_WILAYAS[15];
  const shippingCost = deliveryType === 'Stop-Desk' ? selectedWilaya.stopDeskCost : selectedWilaya.homeCost;
  const subtotal = product ? product.price * quantity : 5000;
  const total = subtotal + shippingCost;

  // Track contact provided event on blur for Abandoned Order Recovery
  const handlePhoneBlur = () => {
    if (phone && phone.length >= 9 && consentWhatsApp && product) {
      recordCheckoutEvent('contact_provided', {
        name: customerName,
        phone: phone,
        wilayaCode: wilayaCode,
        commune: commune,
        items: [{ productId: product.id, name: product.name, qty: quantity, price: product.price }],
        cartValue: subtotal,
      });
    }
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!product) return;

    const newOrder = placeStorefrontOrder({
      customerName,
      phone,
      wilayaCode,
      commune,
      address,
      deliveryType,
      items: [{ productId: product.id, name: product.name, qty: quantity, price: product.price }],
    });

    navigate(`/store/${storeSlug || 'dzair-tech'}/order-success/${newOrder.id}`);
  };

  if (!product) {
    return (
      <div className="text-center py-16 space-y-4">
        <p className="text-[#ded2be]">{isAr ? 'لا توجد منتجات محددة.' : 'Aucun produit sélectionné ou catalogue en cours de synchronisation.'}</p>
        <Link to={`/store/${storeSlug || 'dzair-tech'}`} className="px-5 py-2.5 rounded-xl bg-[#804d2a] text-[#fbf7f0] text-xs font-bold">
          {isAr ? 'العودة للمتجر' : 'Retour à la boutique'}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 font-sans">
      
      <div className="flex items-center justify-between">
        <Link
          to={`/store/${storeSlug || 'dzair-tech'}`}
          className="text-xs text-[#a69580] hover:text-[#fbf7f0] flex items-center gap-1.5 transition"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{isAr ? 'مواصلة التسوق' : 'Continuer mes achats'}</span>
        </Link>
        <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
          <ShieldCheck className="w-4 h-4" />
          <span>{isAr ? 'الدفع نقداً 100% عند الاستلام' : 'Paiement 100% Sécurisé à la Livraison'}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Rapid Algerian COD Checkout Form */}
        <form onSubmit={handleSubmitOrder} className="lg:col-span-7 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
          <h2 className="text-xl font-bold text-[#fbf7f0] tracking-tight">
            {isAr ? 'استمارة تأكيد الطلبية (الدفع عند الاستلام)' : 'Formulaire de Livraison COD'}
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'الاسم واللقب *' : 'Nom et Prénom *'}</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ex. Mohamed Amine Benali"
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.15)] text-[#fbf7f0] placeholder-[#a69580] text-xs outline-none focus:border-[#c8864e] transition"
              />
            </div>

            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">
                {isAr ? 'رقم الهاتف المحمول (الجزائر) *' : 'Numéro de Téléphone Mobile (Algérie) *'}
              </label>
              <input
                type="tel"
                required
                value={phone}
                onBlur={handlePhoneBlur}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0550 12 34 89"
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.15)] text-[#fbf7f0] font-mono text-xs outline-none focus:border-[#c8864e] transition"
              />
              <span className="text-[11px] text-[#a69580] mt-1 block">
                {isAr ? 'سيتصل بك موزع شركة التوصيل قبل الحضور لعنوانك.' : 'Le livreur vous appellera avant de se présenter à votre adresse.'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'الولاية *' : 'Wilaya de Destination *'}</label>
                <select
                  value={wilayaCode}
                  onChange={(e) => setWilayaCode(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.15)] text-[#fbf7f0] text-xs outline-none focus:border-[#c8864e] transition cursor-pointer"
                >
                  {ALGERIA_WILAYAS.map((w) => (
                    <option key={w.code} value={w.code} className="bg-[#18130e] text-[#fbf7f0]">
                      {w.code} - {isAr ? w.ar : w.name} ({isAr ? w.name : w.ar})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'البلدية / المدينة *' : 'Commune / Ville *'}</label>
                <input
                  type="text"
                  required
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.15)] text-[#fbf7f0] text-xs outline-none focus:border-[#c8864e] transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'طريقة الاستلام' : 'Mode de Livraison'}</label>
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => setDeliveryType('Home')}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    deliveryType === 'Home'
                      ? 'bg-[#804d2a]/20 border-[#c8864e] text-[#fbf7f0] shadow-md shadow-[#804d2a]/20'
                      : 'bg-[#18130e] border-[rgba(230,185,141,0.1)] text-[#ded2be] hover:border-[#c8864e]/40'
                  }`}
                >
                  <strong className="block text-xs font-semibold text-[#fbf7f0]">{isAr ? 'توصيل للمنزل' : 'À Domicile'}</strong>
                  <span className="text-xs text-[#c8864e] font-mono mt-0.5 block">+{(selectedWilaya.homeCost || 0).toLocaleString()} DZD</span>
                </div>

                <div
                  onClick={() => setDeliveryType('Stop-Desk')}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    deliveryType === 'Stop-Desk'
                      ? 'bg-[#804d2a]/20 border-[#c8864e] text-[#fbf7f0] shadow-md shadow-[#804d2a]/20'
                      : 'bg-[#18130e] border-[rgba(230,185,141,0.1)] text-[#ded2be] hover:border-[#c8864e]/40'
                  }`}
                >
                  <strong className="block text-xs font-semibold text-[#fbf7f0]">{isAr ? 'استلام من المكتب (Stop-Desk)' : 'Stop-Desk (Agence)'}</strong>
                  <span className="text-xs text-[#c8864e] font-mono mt-0.5 block">+{(selectedWilaya.stopDeskCost || 0).toLocaleString()} DZD</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'العنوان بالتفصيل' : 'Adresse Détaillée'}</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Ex. Rue de la Liberté, Bâtiment 4"
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.15)] text-[#fbf7f0] text-xs outline-none focus:border-[#c8864e] transition"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold text-sm shadow-xl shadow-[#804d2a]/30 border border-[#c8864e]/40 transition cursor-pointer"
            >
              {isAr ? 'تأكيد الطلبية والدفع عند الاستلام' : 'Confirmer la Commande & Payer à la Livraison'}
            </button>
          </div>
        </form>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl text-xs">
          <h3 className="text-lg font-bold text-[#fbf7f0]">
            {isAr ? 'ملخص الطلبية' : 'Récapitulatif de Commande'}
          </h3>

          <div className="p-4 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.1)] space-y-3">
            <div className="flex justify-between items-center text-[#fbf7f0]">
              <span className="font-semibold">{product.name}</span>
              <span className="font-mono font-bold text-[#c8864e]">{(product.price || 0).toLocaleString()} DZD</span>
            </div>
            <div className="flex justify-between items-center text-[#ded2be]">
              <span>{isAr ? 'الكمية' : 'Quantité'}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-6 h-6 rounded bg-[#241a12] text-[#fbf7f0] font-bold"
                >
                  -
                </button>
                <span className="font-mono font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-6 h-6 rounded bg-[#241a12] text-[#fbf7f0] font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2 border-t border-[rgba(230,185,141,0.1)] pt-4 text-[#ded2be]">
            <div className="flex justify-between">
              <span>{isAr ? 'المجموع الفرعي:' : 'Sous-total :'}</span>
              <span className="font-mono font-semibold text-[#fbf7f0]">{subtotal.toLocaleString()} DZD</span>
            </div>
            <div className="flex justify-between">
              <span>{isAr ? 'مصاريف التوصيل:' : 'Frais de port :'}</span>
              <span className="font-mono font-semibold text-[#c8864e]">{shippingCost.toLocaleString()} DZD</span>
            </div>
            <div className="flex justify-between text-base font-bold text-[#fbf7f0] border-t border-[rgba(230,185,141,0.1)] pt-3">
              <span>{isAr ? 'المجموع الإجمالي عند الاستلام:' : 'Total à Payer (COD) :'}</span>
              <span className="font-mono text-[#c8864e]">{total.toLocaleString()} DZD</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
