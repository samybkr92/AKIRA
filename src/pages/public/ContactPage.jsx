import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Building, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'sales',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#07080b] min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-akira-blue font-bold">
          Support & Partenariats
        </span>
        <h1 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight">
          Contactez l'Équipe AKIRA
        </h1>
        <p className="text-akira-text-secondary text-base sm:text-lg">
          Une question sur un forfait, une intégration transporteur ou une assistance technique ? Nos conseillers basés à Alger vous répondent sous 2h.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-3xl bg-akira-card border border-white/10 space-y-6">
            <h3 className="text-xl font-bold font-display text-white">Coordonnées Officielles</h3>
            
            <div className="space-y-4 text-sm font-sans">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-akira-blue/10 border border-akira-blue/30 flex items-center justify-center text-akira-blue shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-white block font-medium">Siège Opérationnel</strong>
                  <span className="text-akira-text-secondary text-xs">
                    Boulevard Sidi Yahia, Hydra, Alger 16035, Algérie
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-akira-blue/10 border border-akira-blue/30 flex items-center justify-center text-akira-cyan shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-white block font-medium">Ligne Téléphonique Directe</strong>
                  <span className="text-akira-text-secondary font-mono text-xs">
                    +213 (0) 23 88 14 20 / 0550 99 44 11
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-white block font-medium">Courriel Professionnel</strong>
                  <span className="text-akira-text-secondary font-mono text-xs">
                    contact@akira-dz.com
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-white block font-medium">Support Marchand WhatsApp</strong>
                  <span className="text-akira-text-secondary font-mono text-xs">
                    Disponible 7j/7 de 8h à 21h
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#090b11] border border-white/5 text-xs text-akira-text-muted font-mono leading-relaxed">
              * Nos équipes interviennent directement auprès des hubs logistiques d'Alger, Oran, Sétif et Constantine pour faciliter vos enlèvements et retours.
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-akira-card border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl">
          {submitted ? (
            <div className="py-16 text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
              <h3 className="text-2xl font-black font-display text-white">Message Envoyé !</h3>
              <p className="text-sm text-akira-text-secondary max-w-md mx-auto">
                Merci {formData.name}. Un conseiller commercial AKIRA prendra attache avec vous par téléphone ou WhatsApp dans les plus brefs délais.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-xl bg-white/10 text-white text-xs font-mono hover:bg-white/20 transition mt-4"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-2xl font-bold font-display text-white">
                Formulaire de Demande
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-2">
                    Nom & Prénom *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="ex. Karim Hadjadj"
                    className="w-full px-4 py-3 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-2">
                    Numéro de Téléphone (Algérie) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="0550123489"
                    className="w-full px-4 py-3 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-2">
                    Adresse Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="votre-email@domaine.dz"
                    className="w-full px-4 py-3 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-2">
                    Type de Demande
                  </label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue"
                  >
                    <option value="sales">Souscription & Démonstration</option>
                    <option value="support">Support Technique & Intégration</option>
                    <option value="enterprise">Forfait Grand Compte Enterprise</option>
                    <option value="partnership">Partenariat Logistique / Fintech</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-akira-text-secondary mb-2">
                  Votre Message ou Description de Vos Besoins *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Décrivez votre volume de commandes actuel, transporteur principal (Yalidine, ZR Express) et objectifs..."
                  className="w-full px-4 py-3 rounded-xl bg-[#090b11] border border-white/10 text-white text-sm focus:outline-none focus:border-akira-blue resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-akira-blue hover:bg-akira-blue-light text-white font-display font-bold text-sm tracking-wide shadow-xl shadow-akira-blue/30 transition flex items-center justify-center gap-2 active:scale-98"
              >
                <Send className="w-4 h-4" />
                <span>Transmettre la Demande</span>
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}

