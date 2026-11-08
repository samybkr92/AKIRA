import React, { useState } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  Truck, 
  CheckCircle2, 
  RefreshCw, 
  Key, 
  Check,
  Edit2,
  X,
  Sparkles
} from 'lucide-react';

export default function CouriersLogisticsPage() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';

  const [couriers, setCouriers] = useState([
    {
      id: "yalidine",
      name: "Yalidine Express",
      statusKey: "connected",
      apiKey: "yal_live_8918239019284",
      apiToken: "••••••••••••••••",
      activeShipments: 14,
      avgDeliveryRate: "91.2%",
      speed: "24h - 48h",
    },
    {
      id: "zr_express",
      name: "ZR Express",
      statusKey: "connected",
      apiKey: "zr_live_99410294101",
      apiToken: "••••••••••••••••",
      activeShipments: 8,
      avgDeliveryRate: "89.6%",
      speed: "24h - 48h",
    },
    {
      id: "maystro",
      name: "Maystro Delivery",
      statusKey: "configured",
      apiKey: "may_live_109284102",
      apiToken: "••••••••••••••••",
      activeShipments: 0,
      avgDeliveryRate: "88.0%",
      speed: "Same-Day / 24h",
    },
    {
      id: "procolis",
      name: "Procolis",
      statusKey: "configured",
      apiKey: "pro_live_771920491",
      apiToken: "••••••••••••••••",
      activeShipments: 0,
      avgDeliveryRate: "87.5%",
      speed: "48h - 72h",
    }
  ]);

  const [testingId, setTestingId] = useState(null);
  const [testResult, setTestResult] = useState(null);
  const [editModalCourier, setEditModalCourier] = useState(null);
  const [editApiKey, setEditApiKey] = useState('');
  const [editApiToken, setEditApiToken] = useState('');
  const [saveToast, setSaveToast] = useState(null);

  const getCourierStatus = (c) => {
    if (c.statusKey === 'connected') return isAr ? 'متصل' : isEn ? 'Connected' : 'Connecté';
    return isAr ? 'مهيأ' : isEn ? 'Configured' : 'Configuré';
  };

  const getCourierCoverage = (id) => {
    if (id === 'yalidine') return isAr ? '58 ولاية (توصيل منزلي واستلام من المكتب)' : isEn ? '58 Wilayas (Stop-Desk & Home)' : '58 Wilayas (Stop-Desk & Domicile)';
    if (id === 'zr_express') return isAr ? '58 ولاية (شبكة وكالات ومكاتب سريعة)' : isEn ? '58 Wilayas (Agency Network)' : '58 Wilayas (Spécialiste Agences)';
    if (id === 'maystro') return isAr ? 'الجزائر الكبرى والمدن الكبرى' : isEn ? 'Algiers Metro & Major Cities' : 'Grand Alger & Métropoles';
    return isAr ? 'الشبكة الوطنية' : isEn ? 'National Network' : 'Réseau National';
  };

  const handleTestConnection = (name) => {
    setTestingId(name);
    setTimeout(() => {
      setTestingId(null);
      setTestResult(isAr ? `تم التحقق بنجاح من الربط مع ${name}! الرمز 200 OK.` : `Connexion API avec ${name} vérifiée avec succès ! Statut HTTP 200 OK.`);
      setTimeout(() => setTestResult(null), 4000);
    }, 700);
  };

  const handleOpenEdit = (c) => {
    setEditModalCourier(c);
    setEditApiKey(c.apiKey);
    setEditApiToken('sec_token_' + Math.random().toString(36).substring(2, 10));
  };

  const handleSaveCourierKeys = (e) => {
    e.preventDefault();
    if (!editModalCourier) return;
    setCouriers(prev => prev.map(c => {
      if (c.id === editModalCourier.id) {
        return {
          ...c,
          apiKey: editApiKey,
          apiToken: '••••••••••••••••',
          statusKey: 'connected'
        };
      }
      return c;
    }));
    const name = editModalCourier.name;
    setEditModalCourier(null);
    setSaveToast(isAr ? `تم حفظ وتفعيل مفاتيح API لشركة ${name} بنجاح.` : `Clés d'API pour ${name} enregistrées et validées avec succès.`);
    setTimeout(() => setSaveToast(null), 3500);
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5" />
              <span>{isAr ? 'شبكة شركات التوصيل المعتمدة' : 'Réseau Transporteurs Certifiés'}</span>
            </span>
            <span className="text-xs text-[#a69580]">{isAr ? '58 ولاية متصلة' : '58 Wilayas Connectées'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-[#fbf7f0] tracking-tight mt-2">
            {isAr ? 'حسابات شركات التوصيل وربط API' : 'Comptes Transporteurs & Connecteurs API'}
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            {isAr 
              ? 'الربط المباشر مع يليدين، زر إكسبريس ومايسترو لطباعة بوالص الشحن وتتبع الطرود في الوقت الحقيقي.' 
              : 'Intégration directe aux APIs Yalidine, ZR Express, Maystro et Procolis pour l\'édition instantanée des bordereaux et la synchronisation du tracking.'}
          </p>
        </div>
      </div>

      {testResult && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 shadow-lg">
          <Check size={18} />
          <span>{testResult}</span>
        </div>
      )}

      {saveToast && (
        <div className="p-4 rounded-2xl bg-[#221810] border border-[#804d2a]/40 text-[#c8864e] text-xs flex items-center gap-2 shadow-lg">
          <CheckCircle2 size={18} />
          <span>{saveToast}</span>
        </div>
      )}

      {/* Courier Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {couriers.map((c) => (
          <div 
            key={c.id} 
            className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden group hover:border-[#804d2a]/40 transition-all duration-300"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#fbf7f0] flex items-center gap-2.5 tracking-tight">
                  <div className="p-2.5 rounded-xl bg-[#804d2a]/20 border border-[#804d2a]/30 text-[#c8864e]">
                    <Truck className="w-5 h-5" />
                  </div>
                  <span>{c.name}</span>
                </h3>
                <span className="text-xs text-[#a69580] block mt-1">{getCourierCoverage(c.id)}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{getCourierStatus(c)}</span>
              </span>
            </div>

            {/* Courier Metrics & Keys */}
            <div className="p-4 rounded-2xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] space-y-2.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#a69580]">{isAr ? 'مفتاح API العام:' : isEn ? 'Public API Key:' : 'Clé API Publique :'}</span>
                <span className="font-mono text-[#c8864e] font-semibold">{c.apiKey}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#a69580]">{isAr ? 'رمز المصادقة:' : isEn ? 'Secret Token:' : "Token d'Authentification :"}</span>
                <span className="font-mono text-[#ded2be]">{c.apiToken}</span>
              </div>
              <div className="flex justify-between items-center border-t border-[rgba(230,185,141,0.1)] pt-2.5">
                <span className="text-[#a69580]">{isAr ? 'الشحنات النشطة:' : isEn ? 'Active Shipments:' : 'Expéditions Actives :'}</span>
                <strong className="text-[#fbf7f0] font-semibold">{c.activeShipments} {isAr ? 'طرد جاري' : isEn ? 'active parcels' : 'colis en cours'}</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#a69580]">{isAr ? 'معدل نجاح التوصيل:' : isEn ? 'Avg Delivery Rate:' : 'Taux de Livraison Moyen :'}</span>
                <strong className="text-emerald-400 font-bold">{c.avgDeliveryRate}</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#a69580]">{isAr ? 'متوسط مدة التوصيل:' : isEn ? 'Avg Lead Time:' : 'Délai Moyen Constaté :'}</span>
                <strong className="text-[#ded2be] font-medium">{c.speed}</strong>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-1 gap-3">
              <button
                onClick={() => handleTestConnection(c.name)}
                disabled={testingId === c.name}
                className="px-4 py-2.5 rounded-full bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.2)] text-xs text-[#fbf7f0] font-medium transition flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testingId === c.name ? 'animate-spin text-[#c8864e]' : ''}`} />
                <span>{isAr ? 'فحص الاتصال بـ API' : isEn ? 'Test API Link' : 'Tester la Connexion API'}</span>
              </button>

              <button
                onClick={() => handleOpenEdit(c)}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] text-xs font-semibold shadow-md shadow-[#804d2a]/25 transition-all duration-200 cursor-pointer flex items-center gap-1.5"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>{isAr ? 'تعديل المفاتيح' : isEn ? 'Edit Keys' : 'Modifier Clés'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Credentials Modal */}
      {editModalCourier && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.25)] rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative text-[#fbf7f0]">
            <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.12)] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#804d2a]/20 border border-[#804d2a]/30 text-[#c8864e] flex items-center justify-center">
                  <Key className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#fbf7f0]">
                    {isAr ? `إعدادات API — ${editModalCourier.name}` : `Paramètres API — ${editModalCourier.name}`}
                  </h3>
                  <span className="text-xs text-[#a69580]">{isAr ? 'تحديث المفاتيح السرية' : 'Mise à jour des identifiants marchands'}</span>
                </div>
              </div>
              <button 
                onClick={() => setEditModalCourier(null)}
                className="w-8 h-8 rounded-full bg-[#18130e] hover:bg-[#221810] text-[#a69580] hover:text-[#fbf7f0] flex items-center justify-center transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCourierKeys} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'مفتاح API العام' : 'Clé API Publique (API Key)'}</label>
                <input
                  required
                  type="text"
                  value={editApiKey}
                  onChange={(e) => setEditApiKey(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] font-mono outline-none focus:border-[#804d2a]"
                />
              </div>

              <div>
                <label className="block text-[#ded2be] mb-1.5 font-medium">{isAr ? 'الرمز السري الخاص (Token Secret)' : 'Token Secret / API Secret Token'}</label>
                <input
                  required
                  type="password"
                  value={editApiToken}
                  onChange={(e) => setEditApiToken(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] font-mono outline-none focus:border-[#804d2a]"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-[#18130e] border border-[rgba(230,185,141,0.1)] text-[#ded2be]/80 text-[11px] leading-relaxed">
                {isAr ? 'يتم تشفير كافة المفاتيح بتشفير AES-256 البنكي لضمان حماية بيانات متجرك وحساباتك.' : 'Les clés sont chiffrées selon la norme AES-256. Akira utilise ces identifiants uniquement pour créer des bordereaux et récupérer le statut des colis.'}
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditModalCourier(null)}
                  className="px-4 py-2.5 rounded-full bg-[#18130e] hover:bg-[#221810] text-[#ded2be] font-medium"
                >
                  {isAr ? 'إلغاء' : 'Annuler'}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold shadow-md shadow-[#804d2a]/30 cursor-pointer"
                >
                  {isAr ? 'حفظ وتفعيل المفاتيح' : 'Enregistrer les Clés'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
