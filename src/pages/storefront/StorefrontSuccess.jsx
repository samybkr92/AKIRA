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
      
      <div className="w-20 h-20 rounded-full bg-emerald-500/15 border-2 border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto shadow-2xl shadow-emerald-500/20 animate-bounce">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-3">
        <span className="text-xs uppercase tracking-wider text-emerald-400 font-semibold bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20 inline-block">
          Commande COD Enregistrée avec Succès
        </span>
        <h1 
          className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Merci Pour Votre Commande !
        </h1>
        <p className="text-sm text-white/60 max-w-md mx-auto leading-relaxed">
          Votre colis est en cours de préparation. Le livreur prendra attache avec vous par téléphone ou WhatsApp avant la livraison.
        </p>
      </div>

      {order && (
        <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-8 text-left space-y-4 text-xs shadow-xl">
          <div className="flex justify-between items-center border-b border-white/[0.06] pb-3">
            <span className="text-white/50">Référence de Commande :</span>
            <strong className="text-white font-mono text-sm">{order.id}</strong>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-white/50">Numéro de Suivi Colis :</span>
            <span className="text-[#e8a46e] font-mono font-bold">{order.trackingId}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-white/50">Transporteur Partenaire :</span>
            <span className="text-white font-semibold">{order.courier}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-white/50">Wilaya & Commune :</span>
            <span className="text-white">{order.wilayaName} ({order.commune})</span>
          </div>

          <div className="flex justify-between items-center border-t border-white/[0.06] pt-3 text-sm">
            <span className="text-white font-semibold">Montant à Régler à Réception :</span>
            <span className="text-emerald-400 font-black text-lg font-mono tabular-nums">{order.total.toLocaleString()} DZD</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          to={`/store/${storeSlug || 'dzair-tech'}`}
          className="w-full sm:w-auto px-6 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-semibold transition flex items-center justify-center gap-2"
        >
          <Store className="w-4 h-4" />
          <span>Retour à la Boutique</span>
        </Link>

        <Link
          to="/dashboard/orders"
          className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-[#d89052] to-[#c47c3e] hover:from-[#e8a46e] hover:to-[#d89052] text-white text-xs font-semibold shadow-lg shadow-[#c47c3e]/20 transition flex items-center justify-center gap-2"
        >
          <span>Voir la Commande dans le Dashboard</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}
