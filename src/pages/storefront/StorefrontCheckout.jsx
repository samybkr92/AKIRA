import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, useParams, Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import { ShoppingBag, Truck, CheckCircle2, ShieldCheck, Phone, MapPin, AlertCircle, ArrowLeft, Sparkles } from 'lucide-react';

export default function StorefrontCheckout() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { storeSlug } = useParams();
  const { products, placeStorefrontOrder, recordCheckoutEvent } = useAkira();

  const preselectedProductId = searchParams.get('product') || products[0]?.id;
  const product = products.find(p => p.id === preselectedProductId) || products[0];

  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('Anis Mansouri');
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

  // Track contact provided event on blur for Feature 1 (Abandoned Order Recovery)
  const handlePhoneBlur = () => {
    if (phone && phone.length >= 9 && consentWhatsApp) {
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

  const handleSimulateAbandon = () => {
    recordCheckoutEvent('contact_provided', {
      name: customerName,
      phone: phone,
      wilayaCode: wilayaCode,
      commune: commune,
      items: [{ productId: product.id, name: product.name, qty: quantity, price: product.price }],
      cartValue: subtotal,
    });
    alert("Événement Panier Abandonné émis ! Consultez le Dashboard Marchand sous /dashboard/marketing/recovery pour voir la séquence de relance active.");
    navigate('/dashboard/marketing/recovery');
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

  return (
    <div className="max-w-4xl mx-auto space-y-8 font-sans">
      
      <div className="flex items-center justify-between">
        <Link
          to={`/store/${storeSlug || 'dzair-tech'}`}
          className="text-xs text-white/50 hover:text-white flex items-center gap-1.5 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continuer mes achats</span>
        </Link>
        <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          <ShieldCheck className="w-4 h-4" />
          <span>Paiement 100% Sécurisé à la Livraison</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Rapid Algerian COD Checkout Form */}
        <form onSubmit={handleSubmitOrder} className="lg:col-span-7 bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
          <h2 
            className="text-xl font-bold text-white tracking-tight"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Formulaire de Livraison COD
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-white/60 mb-1.5 font-medium">Nom et Prénom *</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ex. Mohamed Amine Benali"
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs outline-none focus:border-[#c47c3e] transition"
              />
            </div>

            <div>
              <label className="block text-white/60 mb-1.5 font-medium">
                Numéro de Téléphone Mobile (Algérie) *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onBlur={handlePhoneBlur}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0550 12 34 89 ou 0770..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs outline-none focus:border-[#c47c3e] transition"
              />
              <span className="text-[11px] text-white/40 mt-1 block">
                Le livreur vous appellera avant de se présenter à votre adresse.
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white/60 mb-1.5 font-medium">Wilaya de Destination *</label>
                <select
                  value={wilayaCode}
                  onChange={(e) => setWilayaCode(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#07080c] border border-white/10 text-white text-xs outline-none focus:border-[#c47c3e] transition"
                >
                  {ALGERIA_WILAYAS.map((w) => (
                    <option key={w.code} value={w.code} className="bg-[#0b0e15]">
                      {w.code} - {w.name} ({w.ar})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-white/60 mb-1.5 font-medium">Commune / Ville *</label>
                <input
                  type="text"
                  required
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs outline-none focus:border-[#c47c3e] transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-white/60 mb-1.5 font-medium">Mode de Livraison</label>
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => setDeliveryType('Home')}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    deliveryType === 'Home'
                      ? 'bg-[#c47c3e]/15 border-[#c47c3e] text-white shadow-md shadow-[#c47c3e]/15'
                      : 'bg-white/[0.02] border-white/[0.06] text-white/60 hover:border-white/20'
                  }`}
                >
                  <strong className="block text-xs font-semibold text-white">À Domicile</strong>
                  <span className="text-xs text-[#e8a46e] font-mono mt-0.5 block">+{selectedWilaya.homeCost} DZD</span>
                </div>

                <div
                  onClick={() => setDeliveryType('Stop-Desk')}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    deliveryType === 'Stop-Desk'
                      ? 'bg-[#c47c3e]/15 border-[#c47c3e] text-white shadow-md shadow-[#c47c3e]/15'
                      : 'bg-white/[0.02] border-white/[0.06] text-white/60 hover:border-white/20'
                  }`}
                >
                  <strong className="block text-xs font-semibold text-white">Stop-Desk (Agence)</strong>
                  <span className="text-xs text-[#e8a46e] font-mono mt-0.5 block">+{selectedWilaya.stopDeskCost} DZD</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-white/60 mb-1.5 font-medium">Adresse Détaillée</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Rue, quartier, numéro de bâtiment..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs outline-none focus:border-[#c47c3e] transition"
              />
            </div>

            {/* WhatsApp Consent Checkbox */}
            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <input
                type="checkbox"
                id="consentWhatsApp"
                checked={consentWhatsApp}
                onChange={(e) => setConsentWhatsApp(e.target.checked)}
                className="mt-0.5 rounded text-[#c47c3e] focus:ring-0"
              />
              <label htmlFor="consentWhatsApp" className="text-xs text-white/70 leading-snug cursor-pointer">
                J'accepte de recevoir la confirmation et le lien de suivi de mon colis par <strong className="text-white">WhatsApp</strong>.
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white font-bold text-xs tracking-wide shadow-lg shadow-[#c47c3e]/25 transition-all duration-200 active:scale-98"
            >
              Confirmer la Commande ({total.toLocaleString()} DZD)
            </button>

            {/* Evaluation Helper: Simulate Abandoned Cart */}
            <div className="pt-1 text-center">
              <button
                type="button"
                onClick={handleSimulateAbandon}
                className="text-xs text-[#e8a46e] hover:underline"
              >
                [Tester l'Abandon de Panier & Relance WhatsApp]
              </button>
            </div>
          </div>
        </form>

        {/* Right: Order Summary Card */}
        <div className="lg:col-span-5 bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
          <h3 
            className="text-base font-bold text-white tracking-tight border-b border-white/[0.06] pb-3"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Récapitulatif de Commande
          </h3>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-semibold text-white">{product.name}</h4>
                  <span className="text-xs font-mono text-[#e8a46e]">SKU : {product.sku}</span>
                </div>
                <span className="font-bold font-mono text-emerald-400 text-sm">
                  {product.price.toLocaleString()} DZD
                </span>
              </div>

              <div className="flex items-center justify-between text-xs border-t border-white/[0.06] pt-2.5">
                <span className="text-white/50">Quantité :</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold"
                  >
                    -
                  </button>
                  <span className="text-white font-mono font-bold px-2">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-1">
              <div className="flex justify-between text-white/60">
                <span>Sous-total Articles :</span>
                <span className="text-white font-mono font-semibold">{subtotal.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Frais d'Expédition ({selectedWilaya.name}) :</span>
                <span className="text-white font-mono font-semibold">{shippingCost} DZD</span>
              </div>
              <div className="border-t border-white/[0.06] pt-3 flex justify-between font-bold text-emerald-400 text-base">
                <span>TOTAL À PAYER À LA LIVRAISON :</span>
                <span className="font-mono">{total.toLocaleString()} DZD</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#c47c3e]/10 border border-[#c47c3e]/20 text-xs text-[#e8a46e] space-y-1">
            <div className="flex items-center gap-1.5 font-semibold">
              <Truck className="w-4 h-4" />
              <span>Délai de Livraison Estimé :</span>
            </div>
            <p className="text-[11px] text-white/60">
              24h à 48h ouvrées sur {selectedWilaya.name} via {deliveryType === 'Stop-Desk' ? 'ZR Express' : 'Yalidine Express'}.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
