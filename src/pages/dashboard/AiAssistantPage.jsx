import React, { useState, useRef, useEffect } from 'react';
import { useAkira } from '../../context/AkiraContext';
import { 
  Bot, 
  Send, 
  ShieldCheck, 
  CheckCircle2, 
  Zap, 
  Cpu 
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
    <div className="space-y-6 font-mono text-xs">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-[#c47c3e] text-white text-[9px] uppercase font-bold tracking-wider">
              FEATURE FIVE // ASSISTANT IA MARCHAND
            </span>
            <span className="text-white/40 text-[10px]">/dashboard/ai</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mt-1">
            AKIRA AI BUSINESS ANALYST
          </h1>
          <p className="text-xs text-[#A1A1A6] font-sans mt-0.5">
            Analyste autonome multi-tenant connecté aux commandes, retours, inventaires et comptes Yalidine/ZR Express.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <div className="px-3 py-1.5 bg-black border border-white/15 text-white/70">
            <span>Requêtes IA : </span>
            <strong className="text-[#c47c3e] tabular-nums">{usage.aiRequestsUsed} / {currentPlan.aiRequestsLimit}</strong>
          </div>
        </div>
      </div>

      {/* Main Terminal Container */}
      <div className="bg-[#08080C] border border-white/15 p-5 flex flex-col h-[600px]">
        
        {/* Terminal Title Bar */}
        <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4 text-[10px] text-white/40">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-400" />
            <span className="text-white font-bold uppercase">AKIRA-CORE-ANALYST // SESSION ISOLÉE</span>
          </div>
          <div>CONFIDENTIALITÉ MARCHAND CONFORME</div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {aiChat.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 bg-[#c47c3e] flex items-center justify-center text-white shrink-0 font-bold text-xs">
                    A
                  </div>
                )}

                <div className={`max-w-2xl p-4 text-xs space-y-3 ${
                  isUser 
                    ? 'bg-[#c47c3e] text-white font-sans' 
                    : 'bg-black border border-white/15 text-[#F5F5F7]'
                }`}>
                  <p className="leading-relaxed whitespace-pre-line font-sans text-xs">
                    {msg.text}
                  </p>

                  {/* Fact Classification (Section 30 Requirement) */}
                  {msg.verifiedFacts && msg.verifiedFacts.length > 0 && (
                    <div className="pt-2 border-t border-white/10 space-y-1">
                      <span className="text-[10px] uppercase text-[#c47c3e] font-bold block">
                        [FAITS VÉRIFIÉS EN BASE MARCHAND] :
                      </span>
                      {msg.verifiedFacts.map((fact, idx) => (
                        <div key={idx} className="p-2 bg-[#0E0E14] border border-white/5 text-[#A1A1A6] text-[11px]">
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
                        <div key={idx} className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px]">
                          💡 {rec}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="text-[9px] text-white/40 text-right">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                {isUser && (
                  <div className="w-7 h-7 bg-white/10 text-white flex items-center justify-center shrink-0 font-bold text-xs border border-white/20">
                    M
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex gap-2 items-center text-xs text-[#c47c3e]">
              <span className="w-1.5 h-1.5 bg-[#c47c3e] animate-ping" />
              <span>Interrogation de la base de données de la boutique en cours...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Suggested Queries */}
        <div className="pt-3 border-t border-white/10">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                className="px-2.5 py-1 bg-black hover:bg-white hover:text-black border border-white/15 text-white/70 text-[10px] whitespace-nowrap transition"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="pt-2 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder="Posez une question sur vos commandes, wilayas, retours ou stocks..."
            className="flex-1 px-3 py-2.5 bg-black border border-white/15 text-white text-xs outline-none focus:border-[#c47c3e] transition"
          />
          <button
            type="submit"
            disabled={!inputPrompt.trim() || loading}
            className="px-5 py-2.5 bg-[#c47c3e] hover:bg-[#d89052] text-white font-bold uppercase tracking-wider disabled:opacity-40 transition flex items-center gap-1.5"
          >
            <span>ENVOYER</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>

    </div>
  );
}
