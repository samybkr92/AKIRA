import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { MessageSquare, CheckCircle2, Send, Clock, Phone, Globe, ShieldCheck } from 'lucide-react';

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
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono uppercase font-bold border border-emerald-500/30">
            Connecteur Meta Cloud API
          </span>
          <span className="text-xs font-mono text-akira-text-muted">/dashboard/whatsapp</span>
        </div>
        <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight mt-1">
          WhatsApp Business Automation
        </h1>
        <p className="text-xs sm:text-sm text-akira-text-secondary mt-0.5">
          Confirmation interactive bilingue (Français/Darija) pour valider l'intention d'achat avant expédition.
        </p>
      </div>

      {/* Quota Banner */}
      <div className="p-6 rounded-3xl bg-akira-card border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-mono text-akira-text-muted uppercase">Consommation Mensuelle WhatsApp</span>
          <div className="text-2xl font-black font-display text-white">
            {usage.whatsappUsed} / {currentPlan.whatsappLimit.toLocaleString()} messages
          </div>
          <p className="text-xs text-akira-text-secondary font-mono">
            Délivrabilité certifiée sur les 3 réseaux : Mobilis, Djezzy, Ooredoo.
          </p>
        </div>
        <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/30 self-start sm:self-auto">
          Passerelle Connectée (100% Uptime)
        </span>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {templates.map((tpl) => (
          <div key={tpl.id} className="p-6 rounded-3xl bg-akira-card border border-white/10 flex flex-col justify-between space-y-4 shadow-xl">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-akira-cyan font-bold">{tpl.id}</span>
                <span className="text-akira-text-muted">{tpl.lang}</span>
              </div>
              <h3 className="text-base font-bold font-display text-white">{tpl.name}</h3>
              <p className="p-3 rounded-xl bg-[#090b11] border border-white/5 text-xs text-akira-text-secondary leading-relaxed font-sans">
                "{tpl.text}"
              </p>
            </div>
            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>Modèle Officiel Vérifié</span>
            </div>
          </div>
        ))}
      </div>

      {/* Simulator Test Sandbox */}
      <div className="bg-akira-card border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4 max-w-xl">
        <h3 className="text-base font-bold font-display text-white uppercase">
          Tester un Envoi en Direct
        </h3>
        <form onSubmit={handleSendTestMessage} className="space-y-4 text-xs font-mono">
          <div>
            <label className="block text-akira-text-secondary mb-1">Numéro Téléphone Algérien</label>
            <input
              type="text"
              required
              value={testNumber}
              onChange={(e) => setTestNumber(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#090b11] border border-white/10 text-white font-mono"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Envoyer Message de Test WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
}

