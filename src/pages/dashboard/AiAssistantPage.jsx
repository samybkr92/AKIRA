import React, { useState, useRef, useEffect } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  Bot, 
  Send, 
  ShieldCheck, 
  CheckCircle2, 
  Zap, 
  Cpu, 
  Download 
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
    <div className="space-y-6 font-mono">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#0044FF] text-white text-[10px] uppercase font-bold">
              FEATURE FIVE • ASSISTANT IA
            </span>
            <span className="text-xs text-[#6E6E73]">/dashboard/ai</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black font-display text-white uppercase tracking-tight mt-1">
            AKIRA AI Business Analyst
          </h1>
          <p className="text-xs text-[#A1A1A6] font-sans mt-0.5">
            Analyste autonome connecté aux commandes, retours, inventaires et comptes Yalidine/ZR Express.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-full bg-[#0A0A0E] border border-white/10 text-[#A1A1A6]">
            <span>Consommation : </span>
            <strong className="text-[#00D2FF]">{usage.aiRequestsUsed} / {currentPlan.aiRequestsLimit}</strong>
          </div>
        </div>
      </div>

      {/* Main Terminal Container */}
      <div className="bg-[#09090D] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col h-[620px] shadow-2xl">
        
        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-2">
          {aiChat.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-[#0044FF] flex items-center justify-center text-white shrink-0 font-bold">
                    A
                  </div>
                )}

                <div className={`max-w-2xl rounded-2xl p-5 text-xs space-y-3 ${
                  isUser 
                    ? 'bg-[#0044FF] text-white font-sans' 
                    : 'bg-black border border-white/10 text-[#F5F5F7]'
                }`}>
                  <p className="leading-relaxed whitespace-pre-line font-sans text-xs">
                    {msg.text}
                  </p>

                  {/* Fact Classification (Section 30 Requirement) */}
                  {msg.verifiedFacts && msg.verifiedFacts.length > 0 && (
                    <div className="pt-2 border-t border-white/10 space-y-1">
                      <span className="text-[10px] uppercase text-[#00D2FF] font-bold block">
                        [FAITS VÉRIFIÉS EN BASE MARCHAND] :
                      </span>
                      {msg.verifiedFacts.map((fact, idx) => (
                        <div key={idx} className="p-2 rounded-lg bg-[#0E0E14] border border-white/5 text-[#A1A1A6] text-[11px]">
                          • {fact}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Operational Recommendations */}
                  {msg.recommendations && msg.recommendations.length > 0 && (
                    <div className="pt-2 border-t border-white/10 space-y-1">
                      <span className="text-[10px] uppercase text-emerald-400 font-bold block">
                        [RECOMMANDATIONS OPÉRATIONNELLES] :
                      </span>
                      {msg.recommendations.map((rec, idx) => (
                        <div key={idx} className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px]">
                          💡 {rec}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="text-[9px] text-[#6E6E73] text-right">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0 font-bold text-xs">
                    M
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex gap-2 items-center text-xs text-[#00D2FF] animate-pulse">
              <span className="w-2 h-2 rounded-full bg-[#0044FF]" />
              <span>Interrogation de la base de données de la boutique en cours...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Suggested Queries */}
        <div className="pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                className="px-3 py-1.5 rounded-full bg-black hover:bg-white/10 border border-white/10 text-[#A1A1A6] hover:text-white text-[11px] whitespace-nowrap transition"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="pt-3 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder="Posez une question sur vos commandes, wilayas, retours ou stocks..."
            className="flex-1 px-4 py-3 rounded-full bg-black border border-white/15 text-white text-xs focus:outline-none focus:border-[#0044FF] transition"
          />
          <button
            type="submit"
            disabled={!inputPrompt.trim() || loading}
            className="p-3 rounded-full bg-[#0044FF] hover:bg-[#0038D1] text-white disabled:opacity-40 transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
}
