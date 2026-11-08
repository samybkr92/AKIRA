import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  Settings, 
  Shield, 
  Bell, 
  Key, 
  Save, 
  Check,
  Building2,
  Copy
} from 'lucide-react';

export default function SettingsPages() {
  const { user, setUser, language } = useAkira();
  const isAr = language === 'ar';
  const [activeTab, setActiveTab] = useState('profile');

  // Tab 1: Profile & Company
  const [bName, setBName] = useState(user.businessName);
  const [uName, setUName] = useState(user.name);
  const [uEmail, setUEmail] = useState(user.email);
  const [uPhone, setUPhone] = useState(user.phone);
  const [rcNumber, setRcNumber] = useState('16/00-1928491B24');
  const [nifNumber, setNifNumber] = useState('002416091823901');

  // Tab 2: WhatsApp & Notifications
  const [notifyOnHighRisk, setNotifyOnHighRisk] = useState(true);
  const [notifyOnReturn, setNotifyOnReturn] = useState(true);
  const [dailyDigest, setDailyDigest] = useState(true);

  // Tab 3: API & Webhooks
  const [merchantApiKey] = useState('akira_live_sec_8921098492019482');
  const [webhookUrl, setWebhookUrl] = useState('https://mon-serveur.dz/api/akira-webhook');
  const [copiedKey, setCopiedKey] = useState(false);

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

  const tabs = [
    { id: 'profile', label: isAr ? 'بيانات المتجر والشركة' : 'Établissement & RC', icon: Building2 },
    { id: 'notifications', label: isAr ? 'تأكيدات واتساب والتنبيهات' : 'WhatsApp & Alertes', icon: Bell },
    { id: 'api', label: isAr ? 'مفاتيح الربط API' : 'Clés API & Webhooks', icon: Key },
    { id: 'security', label: isAr ? 'الأمان وحماية الحساب' : 'Sécurité & 2FA', icon: Shield }
  ];

  return (
    <div className="space-y-8 max-w-5xl font-sans">
      
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
            <Settings className="w-3.5 h-3.5" />
            <span>{isAr ? 'الإعدادات والملف التعريفي' : 'Configuration & Sécurité'}</span>
          </span>
          <span className="text-xs text-[#a69580]">{isAr ? 'حساب التاجر المعتمد' : 'Profil Établissement'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-[#fbf7f0] tracking-tight mt-2">
          {isAr ? 'إعدادات حساب المتجر' : 'Paramètres du Compte Marchand'}
        </h1>
        <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
          {isAr 
            ? 'البيانات التجارية، إعدادات الفوترة، معلومات السجل التجاري وخيارات الأمان.' 
            : "Coordonnées de facturation, informations légales de votre société et préférences d'automatisation."}
        </p>
      </div>

      {savedToast && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 shadow-lg">
          <Check size={18} />
          <span>{isAr ? 'تم حفظ التعديلات ومزامنتها بنجاح.' : 'Paramètres enregistrés et synchronisés avec succès.'}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[rgba(230,185,141,0.12)] pb-3">
        {tabs.map(tab => {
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
          <h3 className="text-lg font-bold text-[#fbf7f0]">
            {isAr ? 'المعلومات القانونية والتجارية' : "Informations Légales de l'Établissement"}
          </h3>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'اسم المتجر أو العلامة التجارية' : 'Raison Sociale / Marque Commerciale'}</label>
                <input 
                  type="text" 
                  value={bName} 
                  onChange={(e) => setBName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'اسم ولقب المسير' : 'Nom & Prénom du Gérant'}</label>
                <input 
                  type="text" 
                  value={uName} 
                  onChange={(e) => setUName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'رقم السجل التجاري (RC)' : 'Numéro de Registre de Commerce (RC)'}</label>
                <input 
                  type="text" 
                  value={rcNumber} 
                  onChange={(e) => setRcNumber(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] font-mono outline-none focus:border-[#804d2a] transition" 
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'الرقم التعريفي الجبائي (NIF)' : "Numéro d'Identification Fiscale (NIF)"}</label>
                <input 
                  type="text" 
                  value={nifNumber} 
                  onChange={(e) => setNifNumber(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] font-mono outline-none focus:border-[#804d2a] transition" 
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'البريد الإلكتروني المهني' : 'Email Professionnel Déclaré'}</label>
                <input 
                  type="email" 
                  value={uEmail} 
                  onChange={(e) => setUEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] outline-none focus:border-[#804d2a] transition" 
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'رقم الهاتف الرئيسي' : 'Numéro de Téléphone Principal (DZ)'}</label>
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
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] text-xs font-semibold shadow-md shadow-[#804d2a]/30 transition cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isAr ? 'حفظ البيانات' : 'Enregistrer les Modifications'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab 2: WhatsApp & Notifications */}
      {activeTab === 'notifications' && (
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl text-xs">
          <h3 className="text-lg font-bold text-[#fbf7f0]">
            {isAr ? 'إشعارات وتأكيدات واتساب' : 'Automatisations WhatsApp & Notifications'}
          </h3>

          <div className="space-y-4">
            <label className="flex items-center justify-between p-4 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.1)] cursor-pointer">
              <div>
                <div className="font-semibold text-[#fbf7f0]">{isAr ? 'تنبيه فوري عند اكتشاف طلب مشبوه' : 'Alerte immédiate en cas de score anti-retour critique (< 50)'}</div>
                <div className="text-[#a69580] text-[11px] mt-0.5">{isAr ? 'إرسال إشعار لك قبل إخراج الطرد' : 'Notification push et WhatsApp avant expédition'}</div>
              </div>
              <input 
                type="checkbox" 
                checked={notifyOnHighRisk} 
                onChange={(e) => setNotifyOnHighRisk(e.target.checked)} 
                className="w-4 h-4 accent-[#804d2a]"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.1)] cursor-pointer">
              <div>
                <div className="font-semibold text-[#fbf7f0]">{isAr ? 'إشعار فوري عند إرجاع أي طرد من شركة التوصيل' : 'Notification en cas de retour (RTS) déclaré par le transporteur'}</div>
                <div className="text-[#a69580] text-[11px] mt-0.5">{isAr ? 'لتحديد سبب الرفض وإعادة محاولة التسليم' : 'Déclenche immédiatement une tentative de réconciliation WhatsApp'}</div>
              </div>
              <input 
                type="checkbox" 
                checked={notifyOnReturn} 
                onChange={(e) => setNotifyOnReturn(e.target.checked)} 
                className="w-4 h-4 accent-[#804d2a]"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.1)] cursor-pointer">
              <div>
                <div className="font-semibold text-[#fbf7f0]">{isAr ? 'الملخص اليومي للمبيعات والأرباح' : 'Résumé quotidien par WhatsApp chaque soir'}</div>
                <div className="text-[#a69580] text-[11px] mt-0.5">{isAr ? 'تقرير بأهم الأرقام في الساعة 20:00' : 'Bilan des commandes livrées, encaissées et du chiffre net'}</div>
              </div>
              <input 
                type="checkbox" 
                checked={dailyDigest} 
                onChange={(e) => setDailyDigest(e.target.checked)} 
                className="w-4 h-4 accent-[#804d2a]"
              />
            </label>
          </div>
        </div>
      )}

      {/* Tab 3: API & Webhooks */}
      {activeTab === 'api' && (
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl text-xs">
          <h3 className="text-lg font-bold text-[#fbf7f0]">
            {isAr ? 'مفاتيح الربط والـ Webhooks' : 'Intégration API & Webhooks'}
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'مفتاح الربط الخاص بمتجرك (API Key)' : 'Clé API Marchand Secrète'}</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  readOnly 
                  value={merchantApiKey} 
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#c8864e] font-mono"
                />
                <button 
                  onClick={handleCopyKey}
                  className="px-4 py-2.5 rounded-xl bg-[#804d2a]/20 hover:bg-[#804d2a]/40 text-[#fbf7f0] border border-[#804d2a]/40 font-semibold flex items-center gap-1.5 shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedKey ? (isAr ? 'تم النسخ!' : 'Copié !') : (isAr ? 'نسخ' : 'Copier')}</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'رابط الـ Webhook لتلقي تحديثات الطلبيات' : 'URL du Webhook de Réception'}</label>
              <input 
                type="url" 
                value={webhookUrl} 
                onChange={(e) => setWebhookUrl(e.target.value)} 
                className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] font-mono"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Security */}
      {activeTab === 'security' && (
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl text-xs">
          <h3 className="text-lg font-bold text-[#fbf7f0]">
            {isAr ? 'أمان الحساب والمصادقة الثنائية' : 'Sécurité du Compte & 2FA'}
          </h3>

          <div className="p-5 rounded-2xl bg-[#18120c] border border-[rgba(230,185,141,0.1)] space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-sm text-[#fbf7f0]">{isAr ? 'المصادقة الثنائية عبر الرسائل القصيرة (2FA)' : 'Double Authentification (2FA)'}</div>
                <div className="text-[#ded2be]/80 text-xs mt-0.5">{isAr ? 'حماية الحساب برمز تحقق عند كل تسجيل دخول' : 'Sécurise votre compte lors de chaque nouvelle connexion'}</div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-semibold border border-emerald-500/30">
                {isAr ? 'مفعلة ونشطة' : 'Activée'}
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
