import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, useParams, Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import { ShoppingBag, Truck, CheckCircle2, ShieldCheck, Phone, MapPin, AlertCircle, ArrowLeft } from 'lucide-react';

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
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="flex items-center justify-between">
        <Link
          to={`/store/${storeSlug || 'dzair-tech'}`}
          className="text-xs font-mono text-akira-text-muted hover:text-white flex items-center gap-1.5 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continuer mes achats</span>
        </Link>
        <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1">
          <ShieldCheck className="w-4 h-4" />
          <span>Paiement 100% Sécurisé à la Livraison</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Rapid Algerian COD Checkout Form */}
        <form onSubmit={handleSubmitOrder} className="lg:col-span-7 bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
          <h2 className="text-xl font-bold font-display text-white uppercase">
            Formulaire de Livraison COD
          </h2>

          <div className="space-y-4 text-xs font-mono">
            <div>
              <label className="block text-akira-text-secondary mb-1">Nom et Prénom *</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="ex. Mohamed Amine Benali"
                className="w-full px-4 py-2.5 rounded-xl bg-[#08090d] border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-akira-blue"
              />
            </div>

            <div>
              <label className="block text-akira-text-secondary mb-1">
                Numéro de Téléphone Mobile (Algérie) *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onBlur={handlePhoneBlur}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0550 12 34 89 ou 0770..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#08090d] border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-akira-blue"
              />
              <span className="text-[10px] text-akira-text-muted mt-1 block">
                Le livreur vous appellera avant de se présenter à votre adresse.
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-akira-text-secondary mb-1">Wilaya de Destination *</label>
                <select
                  value={wilayaCode}
                  onChange={(e) => setWilayaCode(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#08090d] border border-white/10 text-white font-sans text-xs focus:outline-none focus:border-akira-blue"
                >
                  {ALGERIA_WILAYAS.map((w) => (
                    <option key={w.code} value={w.code} className="bg-[#0b0e15]">
                      {w.code} - {w.name} ({w.ar})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-akira-text-secondary mb-1">Commune / Ville *</label>
                <input
                  type="text"
                  required
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#08090d] border border-white/10 text-white font-sans text-xs focus:outline-none focus:border-akira-blue"
                />
              </div>
            </div>

            <div>
              <label className="block text-akira-text-secondary mb-1">Mode de Livraison</label>
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => setDeliveryType('Home')}
                  className={`p-3 rounded-xl border cursor-pointer transition ${
                    deliveryType === 'Home'
                      ? 'bg-akira-blue/20 border-akira-blue text-white'
                      : 'bg-[#08090d] border-white/5 text-akira-text-secondary'
                  }`}
                >
                  <strong className="block text-xs font-sans">À Domicile</strong>
                  <span className="text-[10px] text-akira-cyan font-mono">+{selectedWilaya.homeCost} DZD</span>
                </div>

                <div
                  onClick={() => setDeliveryType('Stop-Desk')}
                  className={`p-3 rounded-xl border cursor-pointer transition ${
                    deliveryType === 'Stop-Desk'
                      ? 'bg-akira-blue/20 border-akira-blue text-white'
                      : 'bg-[#08090d] border-white/5 text-akira-text-secondary'
                  }`}
                >
                  <strong className="block text-xs font-sans">Stop-Desk (Agence)</strong>
                  <span className="text-[10px] text-emerald-400 font-mono">+{selectedWilaya.stopDeskCost} DZD (Éco)</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-akira-text-secondary mb-1">Adresse Détaillée *</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Quartier, Numéro de rue, Bâtiment..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#08090d] border border-white/10 text-white font-sans text-xs focus:outline-none focus:border-akira-blue"
              />
            </div>

            {/* Consent checkbox for WhatsApp recovery (Section 26 Privacy Requirement) */}
            <div className="p-3 rounded-xl bg-[#08090d] border border-white/5 flex items-start gap-2.5">
              <input
                type="checkbox"
                id="consentWhatsApp"
                checked={consentWhatsApp}
                onChange={(e) => setConsentWhatsApp(e.target.checked)}
                className="mt-0.5 rounded text-akira-blue focus:ring-0"
              />
              <label htmlFor="consentWhatsApp" className="text-[11px] text-akira-text-secondary leading-tight cursor-pointer">
                J'accepte de recevoir la confirmation et le lien de suivi de ma commande par <strong className="text-white">WhatsApp</strong>.
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-akira-blue to-akira-cyan text-white font-display font-black text-sm uppercase tracking-wider shadow-xl shadow-akira-blue/30 hover:opacity-95 transition active:scale-98"
            >
              Confirmer la Commande ({total.toLocaleString()} DZD)
            </button>

            {/* Evaluation Helper: Simulate Abandoned Cart */}
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={handleSimulateAbandon}
                className="text-[11px] font-mono text-purple-400 hover:underline"
              >
                [Tester l'Abandon de Panier & Relance WhatsApp V4]
              </button>
            </div>
          </div>
        </form>

        {/* Right: Order Summary Card */}
        <div className="lg:col-span-5 bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
          <h3 className="text-base font-bold font-display text-white uppercase border-b border-white/10 pb-3">
            Récapitulatif de Commande
          </h3>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#08090d] border border-white/5 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-bold font-display text-white">{product.name}</h4>
                  <span className="text-[10px] font-mono text-akira-cyan">SKU : {product.sku}</span>
                </div>
                <span className="font-bold font-mono text-emerald-400 text-sm">
                  {product.price.toLocaleString()} DZD
                </span>
              </div>

              <div className="flex items-center justify-between text-xs font-mono border-t border-white/5 pt-2">
                <span className="text-akira-text-muted">Quantité :</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-6 h-6 rounded bg-white/5 hover:bg-white/10 text-white flex items-center justify-center font-bold"
                  >
                    -
                  </button>
                  <span className="text-white font-bold px-2">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-6 h-6 rounded bg-white/5 hover:bg-white/10 text-white flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs font-mono pt-2">
              <div className="flex justify-between text-akira-text-secondary">
                <span>Sous-total Articles :</span>
                <span className="text-white font-bold">{subtotal.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-akira-text-secondary">
                <span>Frais d'Expédition ({selectedWilaya.name}) :</span>
                <span className="text-white font-bold">{shippingCost} DZD</span>
              </div>
              <div className="border-t border-white/10 pt-3 flex justify-between font-black text-emerald-400 text-base">
                <span>TOTAL À PAYER À LA LIVRAISON :</span>
                <span>{total.toLocaleString()} DZD</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-akira-blue/10 border border-akira-blue/20 text-xs font-mono text-akira-cyan space-y-1">
            <div className="flex items-center gap-1.5 font-bold">
              <Truck className="w-4 h-4" />
              <span>Délai de Livraison Estimé :</span>
            </div>
            <p className="text-[11px] text-akira-text-secondary font-sans">
              24h à 48h ouvrées sur {selectedWilaya.name} par {deliveryType === 'Stop-Desk' ? 'ZR Express' : 'Yalidine'}.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}

