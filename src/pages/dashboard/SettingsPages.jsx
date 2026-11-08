import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  Settings, 
  Shield, 
  Bell, 
  Key, 
  Plug, 
  User, 
  Save, 
  Sparkles, 
  Check,
  Building2,
  Lock,
  Copy,
  CheckCircle2
} from 'lucide-react';

export default function SettingsPages() {
  const { user, setUser } = useAkira();
  const [activeTab, setActiveTab] = useState('profile');

  // Tab 1: Profile & Company
  const [bName, setBName] = useState(user.businessName);
  const [uName, setUName] = useState(user.name);
  const [uEmail, setUEmail] = useState(user.email);
  const [uPhone, setUPhone] = useState(user.phone);
  const [rcNumber, setRcNumber] = useState('16/00-1928491B24');
  const [nifNumber, setNifNumber] = useState('002416091823901');
  const [wilayaHQ, setWilayaHQ] = useState('Alger (16)');

  // Tab 2: WhatsApp & Notifications
  const [notifyOnHighRisk, setNotifyOnHighRisk] = useState(true);
  const [notifyOnReturn, setNotifyOnReturn] = useState(true);
  const [dailyDigest, setDailyDigest] = useState(true);
  const [waSenderPhone, setWaSenderPhone] = useState('0550123489');

  // Tab 3: API & Webhooks
  const [merchantApiKey, setMerchantApiKey] = useState('akira_live_sec_8921098492019482');
  const [webhookUrl, setWebhookUrl] = useState('https://mon-serveur.dz/api/akira-webhook');
  const [copiedKey, setCopiedKey] = useState(false);

  // Tab 4: Security
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    if (setUser) {
      setUser(prev => ({
        ...prev,
        businessName: bName,
        name: uName,
        email: uEmail,
        phone: uPhone
      }));
    }
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const handleCopyKey = () => {
    navigator.clipboard.writeText(merchantApiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-5xl font-sans">
      
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
            <Settings className="w-3.5 h-3.5" />
            Configuration &amp; Sécurité
          </span>
          <span className="text-xs text-[#a69580]">Profil Établissement</span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Paramètres du Compte Marchand
        </h1>
        <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
          Coordonnées de facturation, informations légales de votre société et préférences d'automatisation.
        </p>
      </div>

      {savedToast && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 shadow-lg">
          <Check size={18} />
          <span>Paramètres enregistrés et synchronisés avec succès.</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[rgba(230,185,141,0.12)] pb-3">
        {[
          { id: 'profile', label: 'Établissement & RC', icon: Building2 },
          { id: 'notifications', label: 'WhatsApp & Alertes', icon: Bell },
          { id: 'api', label: 'Clés API & Webhooks', icon: Key },
          { id: 'security', label: 'Sécurité & 2FA', icon: Shield }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] shadow-md shadow-[#804d2a]/30 border border-[#c8864e]/30'
                  : 'bg-[#18120c] hover:bg-[#221810] text-[#ded2be] border border-[rgba(230,185,141,0.1)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Profile & Company */}
      {activeTab === 'profile' && (
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h3 className="text-lg font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>
            Informations Légales de l'Établissement
          </h3>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">Raison Sociale / Marque Commerciale</label>
                <input 
                  type="text" 
                  value={bName} 
                  onChange={(e) => setBName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">Nom &amp; Prénom du Gérant</label>
                <input 
                  type="text" 
                  value={uName} 
                  onChange={(e) => setUName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">Numéro de Registre de Commerce (RC)</label>
                <input 
                  type="text" 
                  value={rcNumber} 
                  onChange={(e) => setRcNumber(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] font-mono outline-none focus:border-[#804d2a] transition" 
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">Numéro d'Identification Fiscale (NIF)</label>
                <input 
                  type="text" 
                  value={nifNumber} 
                  onChange={(e) => setNifNumber(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] font-mono outline-none focus:border-[#804d2a] transition" 
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">Email Professionnel Déclaré</label>
                <input 
                  type="email" 
                  value={uEmail} 
                  onChange={(e) => setUEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">Numéro de Téléphone Principal (DZ)</label>
                <input 
                  type="tel" 
                  value={uPhone} 
                  onChange={(e) => setUPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] font-mono outline-none focus:border-[#804d2a] transition" 
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button 
                type="submit" 
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] text-xs font-semibold shadow-md shadow-[#804d2a]/30 transition cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Enregistrer les Modifications</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab 2: WhatsApp & Notifications */}
      {activeTab === 'notifications' && (
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h3 className="text-lg font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>
            Alertes Opérationnelles &amp; Canaux WhatsApp
          </h3>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.12)] flex items-center justify-between">
              <div>
                <strong className="text-[#fbf7f0] block text-sm">Alerte Immédiate Commande à Risque Élevé</strong>
                <span className="text-[#a69580]">Recevoir une notification dès qu'un score anti-retour est inférieur à 50/100.</span>
              </div>
              <input
                type="checkbox"
                checked={notifyOnHighRisk}
                onChange={(e) => setNotifyOnHighRisk(e.target.checked)}
                className="w-5 h-5 accent-[#804d2a] cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.12)] flex items-center justify-between">
              <div>
                <strong className="text-[#fbf7f0] block text-sm">Notification Colis en Quarantaine Retour</strong>
                <span className="text-[#a69580]">Alerte dès qu'un transporteur signale un retour en agence pour inspection.</span>
              </div>
              <input
                type="checkbox"
                checked={notifyOnReturn}
                onChange={(e) => setNotifyOnReturn(e.target.checked)}
                className="w-5 h-5 accent-[#804d2a] cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.12)] flex items-center justify-between">
              <div>
                <strong className="text-[#fbf7f0] block text-sm">Rapport Quotidien de Rentabilité COD</strong>
                <span className="text-[#a69580]">Envoi d'un récapitulatif chaque soir à 20h00 avec le total encaissé.</span>
              </div>
              <input
                type="checkbox"
                checked={dailyDigest}
                onChange={(e) => setDailyDigest(e.target.checked)}
                className="w-5 h-5 accent-[#804d2a] cursor-pointer"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] text-[#fbf7f0] text-xs font-semibold shadow-md shadow-[#804d2a]/30 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Enregistrer Préférences</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: API & Webhooks */}
      {activeTab === 'api' && (
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h3 className="text-lg font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>
            Accès Développeur &amp; Webhooks Akira
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">Clé Secrète API Marchand</label>
              <div className="flex gap-2">
                <input
                  readOnly
                  type="text"
                  value={merchantApiKey}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18120c] border border-[rgba(230,185,141,0.18)] text-[#c8864e] font-mono text-xs outline-none"
                />
                <button
                  onClick={handleCopyKey}
                  className="px-4 py-2.5 rounded-xl bg-[#18120c] hover:bg-[#221810] border border-[rgba(230,185,141,0.2)] text-[#ded2be] hover:text-[#fbf7f0] flex items-center gap-1.5 shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedKey ? 'Copié !' : 'Copier'}</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">URL Webhook Événements Commandes</label>
              <input
                type="text"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#18120c] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] font-mono text-xs outline-none focus:border-[#804d2a]"
              />
              <span className="text-[11px] text-[#a69580] mt-1 block">
                Reçoit les événements : order.created, order.delivered, order.returned, payment.verified.
              </span>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] text-[#fbf7f0] text-xs font-semibold shadow-md shadow-[#804d2a]/30 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Sauvegarder Webhook</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 4: Security */}
      {activeTab === 'security' && (
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h3 className="text-lg font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>
            Sécurité du Compte &amp; Double Facteur (2FA)
          </h3>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.12)] flex items-center justify-between">
              <div>
                <strong className="text-[#fbf7f0] block text-sm">Authentification à Deux Facteurs (2FA)</strong>
                <span className="text-[#a69580]">Exiger un code de vérification par SMS ou BaridiMob à chaque connexion.</span>
              </div>
              <input
                type="checkbox"
                checked={twoFactorEnabled}
                onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                className="w-5 h-5 accent-[#804d2a] cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.12)] flex items-center justify-between">
              <div>
                <strong className="text-[#fbf7f0] block text-sm">Session Actuelle</strong>
                <span className="text-[#a69580]">Navigateur Chrome sur macOS — Alger, DZ (IP: 105.101.42.12)</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-bold text-[10px]">
                Active
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
