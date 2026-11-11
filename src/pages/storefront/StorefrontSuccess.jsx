import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { CheckCircle2, Truck, Phone, MapPin, ArrowRight, Store, Sparkles } from 'lucide-react';

export default function StorefrontSuccess() {
  const { orderId, storeSlug } = useParams();
  const { orders } = useAkira();

  const order = orders.find(o => o.id === orderId) || orders[0];

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 text-center space-y-8 font-sans">
      
      <div className="w-20 h-20 rounded-full bg-[#d2ff3a]/10 border-2 border-[#d2ff3a]/25 flex items-center justify-center text-[#d2ff3a] mx-auto shadow-2xl shadow-[#d2ff3a]/15 animate-pulse">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-3">
        <span className="text-xs uppercase tracking-wider text-[#d2ff3a] font-bold bg-[#d2ff3a]/10 px-3.5 py-1 rounded-full border border-[#d2ff3a]/20 inline-block">
          Commande COD Enregistrée avec Succès
        </span>
        <h1 
          className="text-3xl sm:text-4xl font-bold text-[#f5f6f5] tracking-tight"
        >
          Merci Pour Votre Commande !
        </h1>
        <p className="text-sm text-[#ccd0cd] max-w-md mx-auto leading-relaxed">
          Votre colis est en cours de préparation. Le livreur prendra attache avec vous par téléphone ou WhatsApp avant la livraison.
        </p>
      </div>

      {order && (
        <div className="bg-[#0d100f] border border-[rgba(226,240,232,0.14)] rounded-3xl p-6 sm:p-8 text-left space-y-4 text-xs shadow-xl">
          <div className="flex justify-between items-center border-b border-[rgba(226,240,232,0.1)] pb-3">
            <span className="text-[#8e9891]">Référence de Commande :</span>
            <strong className="text-[#f5f6f5] font-mono text-sm">{order.id}</strong>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#8e9891]">Numéro de Suivi Colis :</span>
            <span className="text-[#d2ff3a] font-mono font-bold">{order.trackingId}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#8e9891]">Transporteur Partenaire :</span>
            <span className="text-[#f5f6f5] font-semibold">{order.courier}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#8e9891]">Wilaya & Commune :</span>
            <span className="text-[#ccd0cd]">{order.wilayaName} ({order.commune})</span>
          </div>

          <div className="flex justify-between items-center border-t border-[rgba(226,240,232,0.1)] pt-3 text-sm">
            <span className="text-[#f5f6f5] font-semibold">Montant à Régler à Réception :</span>
            <span className="text-[#7fe7ff] font-black text-lg font-mono tabular-nums">{(order.total || 0).toLocaleString()} DZD</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          to={`/store/${storeSlug || 'dzair-tech'}`}
          className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#101312] hover:bg-[#161a18] border border-[rgba(226,240,232,0.2)] text-[#ccd0cd] text-xs font-semibold transition flex items-center justify-center gap-2"
        >
          <Store className="w-4 h-4 text-[#d2ff3a]" />
          <span>Retour à la Boutique</span>
        </Link>

        <Link
          to="/dashboard/orders"
          className="w-full sm:w-auto px-6 py-3 rounded-full ak-grad hover:brightness-110 text-[#f5f6f5] text-xs font-bold shadow-lg shadow-[#d2ff3a]/10 transition flex items-center justify-center gap-2"
        >
          <span>Voir la Commande dans le Dashboard</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}