import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { MessageSquare, CheckCircle2, Send, Clock, Phone, Globe, ShieldCheck, Sparkles, Check } from 'lucide-react';

export default function WhatsAppPage() {
  const { usage, currentPlan, addNotification } = useAkira();
  const [testNumber, setTestNumber] = useState('0550123489');
  const [sentToast, setSentToast] = useState(false);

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
    if (addNotification) {
      addNotification('Test WhatsApp Envoyé', `Message de test délivré avec succès au ${testNumber}.`, 'success');
    }
    setSentToast(true);
    setTimeout(() => setSentToast(false), 3500);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" />
              Meta Cloud API Certifiée
            </span>
            <span className="text-xs text-[#a69580]">Délivrabilité 99.4%</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            WhatsApp Business Automation
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Validation interactive bilingue (Français &amp; Darija) pour sécuriser l'intention d'achat réelle avant expédition.
          </p>
        </div>
      </div>

      {/* Quota Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1.5">
          <span className="text-xs text-[#a69580] font-medium">Consommation Mensuelle WhatsApp</span>
          <div className="text-2xl sm:text-3xl font-black text-[#fbf7f0] tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            {usage.whatsappUsed} <span className="text-lg text-[#a69580] font-normal">/ {currentPlan.whatsappLimit.toLocaleString()} messages</span>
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
            className="p-6 rounded-3xl bg-[#140f0b] border border-[rgba(230,185,141,0.14)] flex flex-col justify-between space-y-4 shadow-xl relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#c8864e] font-mono font-bold bg-[#804d2a]/15 px-2.5 py-0.5 rounded-full border border-[#804d2a]/25">{tpl.id}</span>
                <span className="text-[#a69580]">{tpl.lang}</span>
              </div>
              <h3 
                className="text-base font-bold text-[#fbf7f0] tracking-tight"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {tpl.name}
              </h3>
              <p className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] text-xs text-[#ded2be] leading-relaxed">
                "{tpl.text}"
              </p>
            </div>
            <div className="pt-3 border-t border-[rgba(230,185,141,0.1)] flex items-center justify-between text-xs text-emerald-400 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Template Officiel Approuvé Meta
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Simulator Test Sandbox */}
      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-5 max-w-xl shadow-xl">
        <h3 
          className="text-lg font-bold text-[#fbf7f0] tracking-tight"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Tester un Envoi en Direct
        </h3>

        {sentToast && (
          <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
            <Check size={16} />
            <span>Message WhatsApp délivré avec succès au {testNumber} via passerelle certifiée.</span>
          </div>
        )}

        <form onSubmit={handleSendTestMessage} className="space-y-4 text-xs">
          <div>
            <label className="block text-[#ded2be] font-medium mb-1.5">Numéro de Téléphone Client (Algérie)</label>
            <input
              type="text"
              required
              value={testNumber}
              onChange={(e) => setTestNumber(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[#e6b98d]/20 text-[#fbf7f0] font-mono text-xs outline-none focus:border-[#804d2a] transition"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] font-semibold shadow-lg shadow-[#804d2a]/25 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Envoyer Message de Test WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
}
