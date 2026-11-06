import React, { useState, useRef, useEffect } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  Bot, 
  Send, 
  ShieldCheck, 
  CheckCircle2, 
  Zap, 
  Cpu,
  Sparkles,
  Lightbulb
} from 'lucide-react';

export default function AiAssistantPage() {
  const { aiChat, queryAiAssistant, usage, currentPlan } = useAkira();
  const [inputPrompt, setInputPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiChat]);

  const suggestedQuestions = [
    "Quelle wilaya a le taux de retour le plus élevé ?",
    "Yalidine ou ZR Express : quel transporteur performe le mieux ?",
    "Quels produits ont besoin d'un réassort immédiat ?",
    "Combien m'ont coûté les colis retournés ce mois-ci ?",
    "Combien de revenus le moteur de paniers abandonnés a-t-il généré ?",
  ];

  const handleSend = async (textToSend) => {
    const q = textToSend || inputPrompt;
    if (!q.trim() || loading) return;

    setInputPrompt('');
    setLoading(true);
    await queryAiAssistant(q);
    setLoading(false);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 text-xs font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Intelligence Artificielle
            </span>
            <span className="text-xs text-[#a69580]">Analyse Multi-Sources 58 Wilayas</span>
          </div>
          <h1 
            className="text-2xl sm:text-3xl font-bold text-[#fbf7f0] tracking-tight mt-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Assistant IA & Diagnostic Décisionnel
          </h1>
          <p className="text-xs sm:text-sm text-[#ded2be] mt-1">
            Analyste autonome connecté en continu à vos commandes, retours, stocks et flux transporteurs.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <div className="px-4 py-2 rounded-full bg-[#18130e] border border-[rgba(230,185,141,0.15)] text-[#ded2be]">
            <span>Requêtes IA : </span>
            <strong className="text-[#c8864e] font-mono tabular-nums">{usage.aiRequestsUsed} / {currentPlan.aiRequestsLimit}</strong>
          </div>
        </div>
      </div>

      {/* Main Terminal / Chat Container */}
      <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-3xl p-6 sm:p-8 flex flex-col h-[650px] shadow-xl relative overflow-hidden">
        
        {/* Chat Title Bar */}
        <div className="flex justify-between items-center border-b border-[rgba(230,185,141,0.1)] pb-4 mb-4 text-xs text-[#a69580]">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[#fbf7f0] font-semibold">Session d'Analyse Sécurisée</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#ded2be]/80">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Données Isolées & Chiffrées</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-5 pr-2 scrollbar-thin">
          {aiChat.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#804d2a] to-[#6b3f20] flex items-center justify-center text-[#fbf7f0] shrink-0 font-bold text-xs shadow-md shadow-[#804d2a]/25 border border-[#c8864e]/30">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-2xl p-5 text-xs space-y-3.5 rounded-2xl ${
                  isUser 
                    ? 'bg-gradient-to-r from-[#804d2a] to-[#6b3f20] text-[#fbf7f0] shadow-lg shadow-[#804d2a]/25' 
                    : 'bg-[#18130e] border border-[rgba(230,185,141,0.12)] text-[#fbf7f0]'
                }`}>
                  <p className="leading-relaxed whitespace-pre-line text-xs sm:text-sm text-[#fbf7f0]">
                    {msg.text}
                  </p>

                  {/* Fact Classification */}
                  {msg.verifiedFacts && msg.verifiedFacts.length > 0 && (
                    <div className="pt-3 border-t border-[rgba(230,185,141,0.15)] space-y-1.5">
                      <span className="text-xs font-semibold text-[#c8864e] flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Faits Vérifiés en Base Marchand
                      </span>
                      {msg.verifiedFacts.map((fact, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-[#0a0806]/60 border border-[rgba(230,185,141,0.08)] text-[#ded2be] text-xs">
                          • {fact}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Operational Recommendations */}
                  {msg.recommendations && msg.recommendations.length > 0 && (
                    <div className="pt-3 border-t border-[rgba(230,185,141,0.15)] space-y-1.5">
                      <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5" />
                        Recommandations Opérationnelles
                      </span>
                      {msg.recommendations.map((rec, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium">
                          💡 {rec}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className={`text-[10px] ${isUser ? 'text-[#fbf7f0]/80' : 'text-[#a69580]'} text-right font-mono`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-full bg-[#18130e] text-[#fbf7f0] flex items-center justify-center shrink-0 font-bold text-xs border border-[rgba(230,185,141,0.25)]">
                    M
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex gap-2.5 items-center text-xs text-[#c8864e] p-3 rounded-xl bg-[#18130e]">
              <span className="w-2 h-2 rounded-full bg-[#804d2a] animate-ping" />
              <span>Interrogation de la base de données et calcul du diagnostic en cours...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Suggested Queries */}
        <div className="pt-3 border-t border-[rgba(230,185,141,0.1)]">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                className="px-3.5 py-1.5 rounded-full bg-[#18130e] hover:bg-[#221811] border border-[rgba(230,185,141,0.12)] text-[#ded2be] hover:text-[#fbf7f0] text-xs whitespace-nowrap transition cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="pt-3 flex items-center gap-3"
        >
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder="Posez une question sur vos livraisons, retours, marges ou stocks..."
            className="flex-1 px-5 py-3 rounded-full bg-[#18130e] border border-[rgba(230,185,141,0.18)] text-[#fbf7f0] text-xs placeholder-[#a69580]/50 outline-none focus:border-[#804d2a] transition"
          />
          <button
            type="submit"
            disabled={!inputPrompt.trim() || loading}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#804d2a] to-[#6b3f20] hover:from-[#b06f3b] hover:to-[#804d2a] text-[#fbf7f0] font-semibold text-xs disabled:opacity-40 shadow-lg shadow-[#804d2a]/25 transition-all duration-200 flex items-center gap-2 cursor-pointer"
          >
            <span>Envoyer</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>

    </div>
  );
}
