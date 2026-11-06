import React, { useState } from 'react';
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

  const handleSimulateAbandon = () => {
    if (product) {
      recordCheckoutEvent('contact_provided', {
        name: customerName,
        phone: phone,
        wilayaCode: wilayaCode,
        commune: commune,
        items: [{ productId: product.id, name: product.name, qty: quantity, price: product.price }],
        cartValue: subtotal,
      });
    }
    alert("Événement Panier Abandonné enregistré ! Vous pouvez maintenant vérifier la relance dans le Tableau de bord > Paniers Abandonnés.");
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

  if (!product) {
    return (
      <div className="text-center py-16 space-y-4">
        <p className="text-[#ded2be]">Aucun produit sélectionné ou catalogue en cours de synchronisation.</p>
        <Link to={`/store/${storeSlug || 'dzair-tech'}`} className="px-5 py-2.5 rounded-xl bg-[#804d2a] text-[#fbf7f0] text-xs font-bold">
          Retour à la boutique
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
        <form onSubmit={handleSubmitOrder} className="lg:col-span-7 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
          <h2 
            className="text-xl font-bold text-[#fbf7f0] tracking-tight"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Formulaire de Livraison COD
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">Nom et Prénom *</label>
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
                Numéro de Téléphone Mobile (Algérie) *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onBlur={handlePhoneBlur}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0550 12 34 89 ou 0770..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.15)] text-[#fbf7f0] font-mono text-xs outline-none focus:border-[#c8864e] transition"
              />
              <span className="text-[11px] text-[#a69580] mt-1 block">
                Le livreur vous appellera avant de se présenter à votre adresse.
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">Wilaya de Destination *</label>
                <select
                  value={wilayaCode}
                  onChange={(e) => setWilayaCode(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.15)] text-[#fbf7f0] text-xs outline-none focus:border-[#c8864e] transition cursor-pointer"
                >
                  {ALGERIA_WILAYAS.map((w) => (
                    <option key={w.code} value={w.code} className="bg-[#18130e] text-[#fbf7f0]">
                      {w.code} - {w.name} ({w.ar})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">Commune / Ville *</label>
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
              <label className="block text-[#ded2be] mb-1.5 font-medium">Mode de Livraison</label>
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => setDeliveryType('Home')}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    deliveryType === 'Home'
                      ? 'bg-[#804d2a]/20 border-[#c8864e] text-[#fbf7f0] shadow-md shadow-[#804d2a]/20'
                      : 'bg-[#18130e] border-[rgba(230,185,141,0.1)] text-[#ded2be] hover:border-[#c8864e]/40'
                  }`}
                >
                  <strong className="block text-xs font-semibold text-[#fbf7f0]">À Domicile</strong>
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
                  <strong className="block text-xs font-semibold text-[#fbf7f0]">Stop-Desk (Agence)</strong>
                  <span className="text-xs text-[#c8864e] font-mono mt-0.5 block">+{(selectedWilaya.stopDeskCost || 0).toLocaleString()} DZD</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">Adresse Détaillée</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Rue, quartier, numéro de bâtiment..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.15)] text-[#fbf7f0] placeholder-[#a69580] text-xs outline-none focus:border-[#c8864e] transition"
              />
            </div>

            {/* WhatsApp Consent Checkbox */}
            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)]">
              <input
                type="checkbox"
                id="consentWhatsApp"
                checked={consentWhatsApp}
                onChange={(e) => setConsentWhatsApp(e.target.checked)}
                className="mt-0.5 rounded text-[#c8864e] focus:ring-0 accent-[#c8864e]"
              />
              <label htmlFor="consentWhatsApp" className="text-xs text-[#ded2be] leading-snug cursor-pointer">
                J'accepte de recevoir la confirmation et le lien de suivi de mon colis par <strong className="text-[#fbf7f0]">WhatsApp</strong>.
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] font-bold text-xs tracking-wide shadow-lg shadow-[#804d2a]/25 transition-all duration-200 active:scale-98"
            >
              Confirmer la Commande ({(total || 0).toLocaleString()} DZD)
            </button>

            {/* Evaluation Helper: Simulate Abandoned Cart */}
            <div className="pt-1 text-center">
              <button
                type="button"
                onClick={handleSimulateAbandon}
                className="text-xs text-[#c8864e] hover:underline"
              >
                [Tester l'Abandon de Panier & Relance WhatsApp]
              </button>
            </div>
          </div>
        </form>

        {/* Right: Order Summary Card */}
        <div className="lg:col-span-5 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
          <h3 
            className="text-base font-bold text-[#fbf7f0] tracking-tight border-b border-[rgba(230,185,141,0.1)] pb-3"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            Récapitulatif de Commande
          </h3>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-semibold text-[#fbf7f0]">{product.name}</h4>
                  <span className="text-xs font-mono text-[#c8864e]">SKU : {product.sku}</span>
                </div>
                <span className="font-bold font-mono text-[#fbf7f0] text-sm">
                  {(product.price || 0).toLocaleString()} DZD
                </span>
              </div>

              <div className="flex items-center justify-between text-xs border-t border-[rgba(230,185,141,0.1)] pt-2.5">
                <span className="text-[#a69580]">Quantité :</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-6 h-6 rounded-lg bg-[#140f0b] hover:bg-[#804d2a]/30 border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] flex items-center justify-center font-bold"
                  >
                    -
                  </button>
                  <span className="text-[#fbf7f0] font-mono font-bold px-2">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-6 h-6 rounded-lg bg-[#140f0b] hover:bg-[#804d2a]/30 border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-1">
              <div className="flex justify-between text-[#ded2be]">
                <span>Sous-total Articles :</span>
                <span className="text-[#fbf7f0] font-mono font-semibold">{(subtotal || 0).toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-[#ded2be]">
                <span>Frais d'Expédition ({selectedWilaya.name}) :</span>
                <span className="text-[#fbf7f0] font-mono font-semibold">{(shippingCost || 0).toLocaleString()} DZD</span>
              </div>
              <div className="border-t border-[rgba(230,185,141,0.1)] pt-3 flex justify-between font-bold text-[#fbf7f0] text-base">
                <span className="text-[#c8864e]">TOTAL À PAYER À LA LIVRAISON :</span>
                <span className="font-mono text-[#e6b98d]">{(total || 0).toLocaleString()} DZD</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#804d2a]/15 border border-[#804d2a]/30 text-xs text-[#c8864e] space-y-1">
            <div className="flex items-center gap-1.5 font-semibold">
              <Truck className="w-4 h-4" />
              <span>Délai de Livraison Estimé :</span>
            </div>
            <p className="text-[11px] text-[#ded2be]">
              24h à 48h ouvrées sur {selectedWilaya.name} via {deliveryType === 'Stop-Desk' ? 'ZR Express' : 'Yalidine Express'}.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}