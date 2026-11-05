import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { CheckCircle2, Truck, Phone, MapPin, ArrowRight, Store } from 'lucide-react';

export default function StorefrontSuccess() {
  const { orderId, storeSlug } = useParams();
  const { orders } = useAkira();

  const order = orders.find(o => o.id === orderId) || orders[0];

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 text-center space-y-8">
      
      <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500/50 flex items-center justify-center text-emerald-400 mx-auto shadow-2xl shadow-emerald-500/20 animate-bounce">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
          COMMANDE COD ENREGISTRÉE AVEC SUCCÈS
        </span>
        <h1 className="text-3xl sm:text-5xl font-black font-display text-white uppercase tracking-tight">
          Merci Pour Votre Achat !
        </h1>
        <p className="text-sm text-akira-text-secondary max-w-md mx-auto leading-relaxed">
          Votre colis est en cours de préparation. Le livreur prendra attache avec vous par téléphone ou WhatsApp avant la livraison.
        </p>
      </div>

      {order && (
        <div className="bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 text-left space-y-4 font-mono text-xs shadow-2xl">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <span className="text-akira-text-muted">Référence de Commande :</span>
            <strong className="text-white text-sm">{order.id}</strong>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-akira-text-muted">Numéro de Suivi Colis :</span>
            <span className="text-akira-cyan font-bold">{order.trackingId}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-akira-text-muted">Transporteur Partenaire :</span>
            <span className="text-white font-bold">{order.courier}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-akira-text-muted">Wilaya & Commune :</span>
            <span className="text-white">{order.wilayaName} ({order.commune})</span>
          </div>

          <div className="flex justify-between items-center border-t border-white/10 pt-3 text-sm">
            <span className="text-white font-bold">Montant Total à Payer à Réception :</span>
            <span className="text-emerald-400 font-black text-base">{order.total.toLocaleString()} DZD</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          to={`/store/${storeSlug || 'dzair-tech'}`}
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold transition flex items-center justify-center gap-2"
        >
          <Store className="w-4 h-4" />
          <span>Retour à la Boutique</span>
        </Link>

        <Link
          to="/dashboard/orders"
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-akira-blue hover:bg-akira-blue-light text-white font-display font-bold text-xs uppercase tracking-wider transition shadow-lg shadow-akira-blue/30 flex items-center justify-center gap-2"
        >
          <span>Voir la Commande dans le Dashboard</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}

