import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { MessageSquare, CheckCircle2, Send, Clock, Phone, Globe, ShieldCheck, Sparkles } from 'lucide-react';

export default function WhatsAppPage() {
  const { usage, currentPlan, addNotification } = useAkira();
  const [testNumber, setTestNumber] = useState('0550123489');
  const [testLanguage, setTestLanguage] = useState('fr');

  const templates = [
    {
      id: "CONFIRM_COD",
      name: "Confirmation Commande Interactive",
      lang: "Français & Darija",
      text: "Salam {{client_name}}, votre commande #{{order_id}} sur {{store_name}} d'un montant de {{amount}} DZD est prête. Merci de cliquer sur [Confirmer l'expédition] pour recevoir votre colis sous 24h/48h.",
    },
    {
      id: "TRACKING_DISPATCH",
      name: "Notification d'Expédition & Numéro de Suivi",
      lang: "Français",
      text: "Votre colis a été remis au transporteur {{courier}} ! Suivez votre livraison en direct avec le code : {{tracking_code}}.",
    },
    {
      id: "STOP_DESK_READY",
      name: "Avis d'Arrivée en Agence Stop-Desk",
      lang: "Darija & Français",
      text: "Salam {{client_name}}, votre colis vous attend à l'agence {{courier}} de {{wilaya}}. Horaires d'ouverture : 08h30 - 17h00. Montant à régler : {{amount}} DZD.",
    }
  ];

  const handleSendTestMessage = (e) => {
    e.preventDefault();
    addNotification('Test WhatsApp Envoyé', `Message de test délivré avec succès au ${testNumber}.`, 'success');
    alert(`Message WhatsApp de test transmis avec succès au numéro ${testNumber} via Meta Cloud API V4.`);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#c47c3e]/15 text-[#e8a46e] border border-[#c47c3e]/30 text-xs font-semibold flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" />
              Meta Cloud API Certifiée
            </span>
            <span className="text-xs text-white/40">Délivrabilité 99.4%</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2"
            style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
          >
            WhatsApp Business Automation
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            Validation interactive bilingue (Français & Darija) pour sécuriser l'intention d'achat réelle avant expédition.
          </p>
        </div>
      </div>

      {/* Quota Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0b0e14] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1.5">
          <span className="text-xs text-white/50 font-medium">Consommation Mensuelle WhatsApp</span>
          <div className="text-2xl sm:text-3xl font-black text-white tracking-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {usage.whatsappUsed} <span className="text-lg text-white/40 font-normal">/ {currentPlan.whatsappLimit.toLocaleString()} messages</span>
          </div>
          <p className="text-xs text-emerald-400 font-medium">
            Routage haute priorité vérifié sur Mobilis, Djezzy et Ooredoo.
          </p>
        </div>
        <span className="px-4 py-2 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-semibold border border-emerald-500/30 self-start sm:self-auto flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Passerelle 100% Opérationnelle
        </span>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {templates.map((tpl) => (
          <div 
            key={tpl.id} 
            className="p-6 rounded-3xl bg-[#0b0e14] border border-white/[0.08] flex flex-col justify-between space-y-4 shadow-xl relative overflow-hidden group hover:border-[#c47c3e]/30 transition-all duration-300"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#e8a46e] font-mono font-bold bg-[#c47c3e]/10 px-2.5 py-0.5 rounded-full border border-[#c47c3e]/20">{tpl.id}</span>
                <span className="text-white/40">{tpl.lang}</span>
              </div>
              <h3 
                className="text-base font-bold text-white tracking-tight"
                style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
              >
                {tpl.name}
              </h3>
              <p className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-xs text-white/70 leading-relaxed">
                "{tpl.text}"
              </p>
            </div>
            <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-emerald-400 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Template Officiel Approuvé Meta
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Simulator Test Sandbox */}
      <div className="bg-[#0b0e14] border border-white/[0.08] rounded-3xl p-6 sm:p-8 space-y-5 max-w-xl shadow-xl">
        <h3 
          className="text-lg font-bold text-white tracking-tight"
          style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
        >
          Tester un Envoi en Direct
        </h3>
        <form onSubmit={handleSendTestMessage} className="space-y-4 text-xs">
          <div>
            <label className="block text-white/60 font-medium mb-1.5">Numéro de Téléphone Client (Algérie)</label>
            <input
              type="text"
              required
              value={testNumber}
              onChange={(e) => setTestNumber(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs outline-none focus:border-[#c47c3e] transition"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold shadow-lg shadow-emerald-500/20 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Envoyer Message de Test WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
}
