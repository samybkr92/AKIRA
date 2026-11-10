import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  MessageSquare, 
  CheckCircle2, 
  Send, 
  Clock, 
  Phone, 
  Globe, 
  ShieldCheck, 
  Sparkles, 
  Check,
  Smartphone,
  Edit3
} from 'lucide-react';

export default function WhatsAppPage() {
  const { usage, currentPlan, addNotification } = useAkira();
  const [testNumber, setTestNumber] = useState('0550123489');
  const [selectedTemplateId, setSelectedTemplateId] = useState('CONFIRM_COD');
  const [customText, setCustomText] = useState("Salam Mohamed ! Votre commande #AK-8921 sur DzAir Tech d'un montant de 7,300 DZD est prête. Merci de cliquer sur [Confirmer l'expédition] pour recevoir votre colis sous 24h.");
  const [sentToast, setSentToast] = useState(false);
  const [simulatedButtonState, setSimulatedButtonState] = useState(null);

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

  const handleSelectTemplate = (tpl) => {
    setSelectedTemplateId(tpl.id);
    let sample = tpl.text
      .replace('{{client_name}}', 'Mohamed Amine')
      .replace('{{order_id}}', 'AK-8921')
      .replace('{{store_name}}', 'DzAir Tech')
      .replace('{{amount}}', '7,300')
      .replace('{{courier}}', 'Yalidine Express')
      .replace('{{tracking_code}}', 'YAL-DZ-991823')
      .replace('{{wilaya}}', 'Alger (Bab Ezzouar)');
    setCustomText(sample);
  };

  const handleSendTestMessage = (e) => {
    e.preventDefault();
    if (addNotification) {
      addNotification('Test WhatsApp Envoyé', `Message délivré avec succès au ${testNumber}.`, 'success');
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
            <span className="px-3 py-1 rounded-full bg-[#6b3d24]/20 text-[#b08468] border border-[#6b3d24]/30 text-xs font-semibold flex items-center gap-1.5">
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

      {sentToast && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 shadow-lg">
          <Check size={18} />
          <span>Message WhatsApp de test expédié avec succès au {testNumber} ! Statut délivré.</span>
        </div>
      )}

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

      {/* Templates Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {templates.map((tpl) => (
          <button 
            key={tpl.id}
            onClick={() => handleSelectTemplate(tpl)}
            className={`p-6 rounded-3xl border text-left flex flex-col justify-between space-y-4 shadow-xl relative overflow-hidden transition-all duration-300 cursor-pointer ${
              selectedTemplateId === tpl.id
                ? 'bg-[#18130e] border-[#b08468] ring-2 ring-[#6b3d24]/30'
                : 'bg-[#140f0b] border-[rgba(230,185,141,0.14)] hover:border-[#6b3d24]/40'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#b08468] font-mono font-bold bg-[#6b3d24]/15 px-2.5 py-0.5 rounded-full border border-[#6b3d24]/25 text-[10px]">
                  {tpl.id}
                </span>
                <span className="text-[#a69580] text-[11px]">{tpl.lang}</span>
              </div>
              <h3 className="text-base font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>
                {tpl.name}
              </h3>
              <p className="p-3 rounded-xl bg-[#100b08] border border-[rgba(230,185,141,0.08)] text-xs text-[#ded2be]/80 leading-relaxed line-clamp-3">
                "{tpl.text}"
              </p>
            </div>
            <span className="text-[11px] font-semibold text-[#b08468] flex items-center gap-1">
              <span>{selectedTemplateId === tpl.id ? 'Modèle Actif' : 'Sélectionner ce modèle'}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Live WhatsApp Smartphone Simulator Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Customizer & Test Sender (7 cols) */}
        <div className="lg:col-span-7 bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#6b3d24]/20 border border-[#6b3d24]/30 text-[#b08468] flex items-center justify-center">
              <Edit3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>
                Personnalisation du Modèle Actif
              </h3>
              <span className="text-xs text-[#a69580]">Modifiez le texte et prévisualisez en temps réel.</span>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">Contenu du Message</label>
              <textarea
                rows={4}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#18120c] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] outline-none focus:border-[#6b3d24] transition resize-none leading-relaxed"
              />
            </div>

            {/* Test Send Form */}
            <form onSubmit={handleSendTestMessage} className="p-4 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.12)] space-y-3">
              <label className="block text-[#ded2be] font-semibold">
                Tester l'envoi vers un numéro mobile algérien
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="tel"
                  value={testNumber}
                  onChange={(e) => setTestNumber(e.target.value)}
                  placeholder="0550123489"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#100b08] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] font-mono outline-none focus:border-[#6b3d24]"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:brightness-110 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Envoyer Test</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right: Phone Chat Simulator (5 cols) */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-sm rounded-[38px] bg-[#000] border-4 border-[#252525] p-3 shadow-2xl relative">
            {/* Phone Speaker Notch */}
            <div className="w-24 h-4 bg-[#252525] rounded-full mx-auto mb-2" />

            {/* WhatsApp App Header */}
            <div className="bg-[#1f2c34] rounded-t-2xl p-3 flex items-center justify-between text-white text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#6b3d24] flex items-center justify-center font-bold text-xs">
                  A
                </div>
                <div>
                  <div className="font-bold">DzAir Tech Store</div>
                  <div className="text-[10px] text-emerald-400">Compte Entreprise Officiel</div>
                </div>
              </div>
              <Phone className="w-4 h-4 text-[#aebac1]" />
            </div>

            {/* WhatsApp Chat Body */}
            <div className="bg-[#0b141a] rounded-b-2xl p-4 min-h-[300px] flex flex-col justify-end space-y-3 text-xs">
              
              {/* Message Bubble */}
              <div className="bg-[#005c4b] text-[#e9edef] rounded-2xl rounded-tr-none p-3.5 shadow-md space-y-2.5 self-end max-w-[90%]">
                <p className="leading-relaxed text-[12px] whitespace-pre-wrap">
                  {customText}
                </p>
                <div className="text-[10px] text-[#8696a0] text-right">
                  14:32 ✓✓
                </div>
              </div>

              {/* Interactive Confirmation Button */}
              {selectedTemplateId === 'CONFIRM_COD' && (
                <div className="space-y-1.5 self-end max-w-[90%] w-full">
                  <button
                    onClick={() => setSimulatedButtonState('confirmed')}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs transition shadow-md flex items-center justify-center gap-2 ${
                      simulatedButtonState === 'confirmed'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#1f2c34] text-emerald-400 hover:bg-[#2a3942] border border-emerald-500/30'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{simulatedButtonState === 'confirmed' ? '✓ Confirmé par l\'acheteur !' : '👉 Confirmer la livraison'}</span>
                  </button>

                  <button
                    onClick={() => setSimulatedButtonState('cancelled')}
                    className="w-full py-1.5 rounded-xl text-[10px] text-[#aebac1] hover:text-rose-400 bg-[#1f2c34]/50 hover:bg-[#1f2c34] transition text-center"
                  >
                    Annuler la commande
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
