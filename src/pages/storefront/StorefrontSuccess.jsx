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
      
      <div className="w-20 h-20 rounded-full bg-[#804d2a]/25 border-2 border-[#c8864e]/50 flex items-center justify-center text-[#c8864e] mx-auto shadow-2xl shadow-[#804d2a]/30 animate-pulse">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-3">
        <span className="text-xs uppercase tracking-wider text-[#c8864e] font-bold bg-[#804d2a]/20 px-3.5 py-1 rounded-full border border-[#804d2a]/40 inline-block">
          Commande COD Enregistrée avec Succès
        </span>
        <h1 
          className="text-3xl sm:text-4xl font-bold text-[#fbf7f0] tracking-tight"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Merci Pour Votre Commande !
        </h1>
        <p className="text-sm text-[#ded2be] max-w-md mx-auto leading-relaxed">
          Votre colis est en cours de préparation. Le livreur prendra attache avec vous par téléphone ou WhatsApp avant la livraison.
        </p>
      </div>

      {order && (
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 text-left space-y-4 text-xs shadow-xl">
          <div className="flex justify-between items-center border-b border-[rgba(230,185,141,0.1)] pb-3">
            <span className="text-[#a69580]">Référence de Commande :</span>
            <strong className="text-[#fbf7f0] font-mono text-sm">{order.id}</strong>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#a69580]">Numéro de Suivi Colis :</span>
            <span className="text-[#c8864e] font-mono font-bold">{order.trackingId}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#a69580]">Transporteur Partenaire :</span>
            <span className="text-[#fbf7f0] font-semibold">{order.courier}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#a69580]">Wilaya & Commune :</span>
            <span className="text-[#ded2be]">{order.wilayaName} ({order.commune})</span>
          </div>

          <div className="flex justify-between items-center border-t border-[rgba(230,185,141,0.1)] pt-3 text-sm">
            <span className="text-[#fbf7f0] font-semibold">Montant à Régler à Réception :</span>
            <span className="text-[#e6b98d] font-black text-lg font-mono tabular-nums">{(order.total || 0).toLocaleString()} DZD</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          to={`/store/${storeSlug || 'dzair-tech'}`}
          className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#18130e] hover:bg-[#24160f] border border-[rgba(230,185,141,0.2)] text-[#ded2be] text-xs font-semibold transition flex items-center justify-center gap-2"
        >
          <Store className="w-4 h-4 text-[#c8864e]" />
          <span>Retour à la Boutique</span>
        </Link>

        <Link
          to="/dashboard/orders"
          className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-[#804d2a] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] text-xs font-bold shadow-lg shadow-[#804d2a]/25 transition flex items-center justify-center gap-2"
        >
          <span>Voir la Commande dans le Dashboard</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}