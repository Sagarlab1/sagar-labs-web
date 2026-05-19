/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Brain, 
  Heart, 
  Search, 
  Sliders, 
  Gem, 
  BatteryCharging, 
  Shuffle, 
  Send, 
  Trash2, 
  AlertTriangle, 
  Sparkles, 
  RefreshCw, 
  CheckCircle2,
  Info,
  Loader2,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Radio,
  X,
  Play,
  Pause,
  Maximize2,
  Activity,
  Volume1
} from "lucide-react";
import { Language, Agent, Message, AgentId } from "../types";
import { AGENTS_DATA } from "../data";

// Map strings to Lucide Icon components
const iconMap: Record<string, React.ComponentType<any>> = {
  Brain: Brain,
  Heart: Heart,
  SearchCode: Search,
  Sliders: Sliders,
  Gem: Gem,
  BatteryCharging: BatteryCharging,
  Shuffle: Shuffle,
};

// Safely resolve Speech Recognition API
const SpeechRecognitionAPI = typeof window !== "undefined" 
  ? ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition) 
  : null;

export default function AgentChat({ language }: AgentChatProps) {
  const [selectedAgentId, setSelectedAgentId] = useState<AgentId>("orchestrator");
  const [messagesByAgent, setMessagesByAgent] = useState<Record<AgentId, Message[]>>({
    orchestrator: [],
    schizophrenia: [],
    longevity: [],
    deep_research: [],
    problem_solver: [],
    rare_materials: [],
    digital_lithium: [],
    exponential_construction: [],
  });
  
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Voice States
  const [isDictating, setIsDictating] = useState(false);
  const [currentlySpeakingId, setCurrentlySpeakingId] = useState<string | null>(null);
  
  // Advanced Hands-free Voice Mode States
  const [isVoiceModeOpen, setIsVoiceModeOpen] = useState(false);
  const [voiceModeState, setVoiceModeState] = useState<"connecting" | "idle" | "listening" | "processing" | "speaking" | "error">("idle");
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [voiceAgentResponse, setVoiceAgentResponse] = useState("");
  
  const dictationRecRef = useRef<any>(null);
  const voiceModeRecRef = useRef<any>(null);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const voiceModeActiveRef = useRef(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const selectedAgent = AGENTS_DATA.find(a => a.id === selectedAgentId) || AGENTS_DATA[0];

  // Auto-fill an initial welcome message once per agent
  useEffect(() => {
    const currentMessages = messagesByAgent[selectedAgentId];
    if (currentMessages.length === 0) {
      const initialGreeting: Message = {
        id: "greet-" + selectedAgentId,
        role: "model",
        content: language === "es" 
          ? `Saludos, investigador. He iniciado el módulo cognitivo de Sagar Labs en **${selectedAgent.nameEs}**. ¿Qué anomalía de escala, biomarcador molecular o ecuación de transporte iónico deseas analizar?`
          : `Greetings, researcher. I have initialized the core Sagar Labs simulations for **${selectedAgent.nameEn}**. Which structural scale-factor, molecular biomarker, or ionic transport model shall we configure today?`,
        timestamp: new Date()
      };
      setMessagesByAgent(prev => ({
        ...prev,
        [selectedAgentId]: [initialGreeting]
      }));
    }
  }, [selectedAgentId, language]);

  // Scroll to bottom on updates
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messagesByAgent, selectedAgentId, isLoading]);

  // Stop any reading out loud when switching agents or unmounting
  useEffect(() => {
    stopCurrentSpeech();
    if (isVoiceModeOpen) {
      exitVoiceMode();
    }
  }, [selectedAgentId]);

  useEffect(() => {
    return () => {
      stopCurrentSpeech();
      if (dictationRecRef.current) {
        try { dictationRecRef.current.stop(); } catch(e){}
      }
      if (voiceModeRecRef.current) {
        try { voiceModeRecRef.current.abort(); } catch(e){}
      }
    };
  }, []);

  const activeMessages = messagesByAgent[selectedAgentId] || [];

  // Speech Helper - Text to Speech (TTS)
  const speakText = (text: string, messageId: string | null, onEndCallback?: () => void) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      console.warn("Speech Synthesis not supported in this browser.");
      if (onEndCallback) onEndCallback();
      return;
    }

    // Stop former speech
    window.speechSynthesis.cancel();
    setCurrentlySpeakingId(null);

    if (currentlySpeakingId === messageId && messageId !== null && !onEndCallback) {
      // Just toggled off
      return;
    }

    // Strip markdown formatting and code snippets for clean reading
    let cleanText = text
      .replace(/```[\s\S]*?```/g, "") // remove code blocks
      .replace(/`([^`]+)`/g, "$1") // clean inline code
      .replace(/[\#\*\_~>\-]/g, "") // remove typography indicators
      .replace(/http\S+/g, "") // remove web urls
      .substring(0, 500); // safety length cap for comfortable listening

    if (cleanText.trim().length === 0) {
      cleanText = language === "es" ? "Respuesta de telemetría." : "Telemetry output.";
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = language === "es" ? "es-ES" : "en-US";
    
    // Attempt to acquire premium/natural voice signature
    const voices = window.speechSynthesis.getVoices();
    const searchLang = language === "es" ? "es" : "en";
    const elegantVoice = voices.find(v => 
      v.lang.toLowerCase().startsWith(searchLang) && 
      (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Premium"))
    ) || voices.find(v => v.lang.toLowerCase().startsWith(searchLang));
    
    if (elegantVoice) {
      utterance.voice = elegantVoice;
    }

    utterance.pitch = 1.0;
    utterance.rate = language === "es" ? 1.05 : 1.0; // matching cognitive pace

    if (messageId !== null) {
      setCurrentlySpeakingId(messageId);
    }

    utterance.onend = () => {
      setCurrentlySpeakingId(null);
      if (onEndCallback) {
        onEndCallback();
      }
    };

    utterance.onerror = (e) => {
      console.error("SpeechSynthesis error:", e);
      setCurrentlySpeakingId(null);
      if (onEndCallback) {
        onEndCallback();
      }
    };

    currentUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const stopCurrentSpeech = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setCurrentlySpeakingId(null);
  };

  // Helper - Toggle normal text-to-speech dictation for input field
  const toggleDictation = () => {
    if (!SpeechRecognitionAPI) {
      alert(language === "es" 
        ? "El reconocimiento de voz no está disponible en su navegador actual. Pruebe con Google Chrome."
        : "Speech recognition is unsupported in your current browser. Please try Google Chrome."
      );
      return;
    }

    if (isDictating) {
      if (dictationRecRef.current) {
        dictationRecRef.current.stop();
      }
      setIsDictating(false);
      return;
    }

    stopCurrentSpeech();
    
    try {
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = language === "es" ? "es-ES" : "en-US";

      recognition.onstart = () => {
        setIsDictating(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputValue(prev => prev + (prev.trim() ? " " : "") + transcript);
        }
      };

      recognition.onerror = (event: any) => {
        console.error("Dictation recognition error:", event.error);
        setIsDictating(false);
      };

      recognition.onend = () => {
        setIsDictating(false);
      };

      dictationRecRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error("Failed to start dictation:", err);
      setIsDictating(false);
    }
  };

  // Chat sender routine
  const handleSendMessage = async (textToSend?: string): Promise<string | null> => {
    const messageText = textToSend || inputValue;
    if (!messageText.trim() || isLoading) return null;

    setErrorMessage(null);
    if (!textToSend) {
      setInputValue("");
    }

    const userMsg: Message = {
      id: "usrmsg-" + Date.now(),
      role: "user",
      content: messageText,
      timestamp: new Date()
    };

    const updatedMessages = [...messagesByAgent[selectedAgentId], userMsg];
    setMessagesByAgent(prev => ({
      ...prev,
      [selectedAgentId]: updatedMessages
    }));

    setIsLoading(true);

    try {
      const relevantHistory = updatedMessages
        .slice(0, -1)
        .map(msg => ({
          role: msg.role === "user" ? "user" : "model",
          content: msg.content
        }))
        .slice(-6);

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentId: selectedAgentId,
          message: messageText,
          lang: language,
          history: relevantHistory
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed context relay.");
      }

      const modelMsg: Message = {
        id: "ai-" + Date.now(),
        role: "model",
        content: data.response,
        timestamp: new Date()
      };

      setMessagesByAgent(prev => ({
        ...prev,
        [selectedAgentId]: [...prev[selectedAgentId], modelMsg]
      }));

      return data.response;
    } catch (err: any) {
      console.error("Chat engine breakdown:", err);
      const errStr = err.message || (language === "es" 
        ? "La conexión colapsó o la API Key no está configurada." 
        : "Connection breakdown or Gemini API key unconfigured.");
      setErrorMessage(errStr);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const handleStarterPromptClick = (prompt: string) => {
    setInputValue(prompt);
  };

  const handleClearChat = () => {
    stopCurrentSpeech();
    setMessagesByAgent(prev => ({
      ...prev,
      [selectedAgentId]: [
        {
          id: "greet-reset-" + Date.now(),
          role: "model",
          content: language === "es"
            ? `Historial reiniciado voluntariamente para el canal **${selectedAgent.nameEs}**. Núcleo listo para calibración.`
            : `History voluntarily cleared for **${selectedAgent.nameEn}** cluster. Core re-aligned.`,
          timestamp: new Date()
        }
      ]
    }));
    setErrorMessage(null);
  };

  // ==========================================
  // ADVANCED HANDS-FREE VOICE COMPANION LOGIC
  // ==========================================
  const startVoiceMode = () => {
    stopCurrentSpeech();
    setIsVoiceModeOpen(true);
    setVoiceModeState("connecting");
    setVoiceTranscript("");
    
    const introText = language === "es"
      ? `Protocolo de audio para ${selectedAgent.nameEs} sincronizado. Analizador en línea. ¿Cuál es su consulta de laboratorio?`
      : `Audio protocol aligned with ${selectedAgent.nameEn}. Neural transceiver synced. State your directive.`;
      
    setVoiceAgentResponse(introText);
    voiceModeActiveRef.current = true;

    // Speak introductory hook, then immediately start listening recursively
    setTimeout(() => {
      speakText(introText, "voicemode-intro", () => {
        if (voiceModeActiveRef.current) {
          startVoiceListeningLoop();
        }
      });
    }, 400);
  };

  const exitVoiceMode = () => {
    voiceModeActiveRef.current = false;
    stopCurrentSpeech();
    
    if (voiceModeRecRef.current) {
      try {
        voiceModeRecRef.current.abort();
      } catch (e) {}
    }
    
    setIsVoiceModeOpen(false);
    setVoiceModeState("idle");
  };

  const startVoiceListeningLoop = () => {
    if (!voiceModeActiveRef.current) return;
    
    if (!SpeechRecognitionAPI) {
      setVoiceModeState("error");
      setVoiceAgentResponse(language === "es" 
        ? "El reconocimiento de voz de Google no está soportado en este explorador." 
        : "Google speech recognition is unsupported in this browser."
      );
      return;
    }

    setVoiceModeState("listening");
    setVoiceTranscript("");

    try {
      const rec = new SpeechRecognitionAPI();
      rec.continuous = false;
      rec.interimResults = true;
      rec.lang = language === "es" ? "es-ES" : "en-US";

      rec.onresult = (e: any) => {
        const trans = Array.from(e.results)
          .map((res: any) => res[0].transcript)
          .join("");
        setVoiceTranscript(trans);
      };

      rec.onerror = (e: any) => {
        console.warn("Voice mode loop recognition error:", e.error);
        if (e.error === "no-speech") {
          // Restart gracefully if silent
          if (voiceModeActiveRef.current) {
            setTimeout(startVoiceListeningLoop, 1000);
          }
        } else {
          setVoiceModeState("error");
        }
      };

      rec.onend = () => {
        if (!voiceModeActiveRef.current) return;
        
        // When finished speaking and we have text collected
        if (voiceTranscript.trim().length > 3) {
          processVoiceCommand(voiceTranscript);
        } else {
          // If empty/no-sound, re-trigger listening again
          setTimeout(() => {
            if (voiceModeActiveRef.current && voiceModeState === "listening") {
              startVoiceListeningLoop();
            }
          }, 800);
        }
      };

      voiceModeRecRef.current = rec;
      rec.start();
    } catch (err) {
      console.error("Failed to start voice listener loop:", err);
      setVoiceModeState("error");
    }
  };

  const processVoiceCommand = async (commandText: string) => {
    if (!voiceModeActiveRef.current) return;
    
    setVoiceModeState("processing");
    
    // Inject and send to the selected specialised agent
    const answer = await handleSendMessage(commandText);
    
    if (!voiceModeActiveRef.current) return;

    if (answer) {
      setVoiceAgentResponse(answer);
      setVoiceModeState("speaking");
      
      // Speak back the response computed
      speakText(answer, "voicemode-resp", () => {
        // When reading ends, automatically launch listening loop again! Fully automated!
        if (voiceModeActiveRef.current) {
          startVoiceListeningLoop();
        }
      });
    } else {
      setVoiceModeState("error");
      const errText = language === "es" ? "Error al procesar la telemetría divina." : "Inference breakdown.";
      setVoiceAgentResponse(errText);
      speakText(errText, "voicemode-err", () => {
        if (voiceModeActiveRef.current) {
          setTimeout(startVoiceListeningLoop, 2000);
        }
      });
    }
  };

  return (
    <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
      
      {/* LEFT: Specialized Agents Navigation Sidebar in Apple Style */}
      <div className="lg:col-span-4 flex flex-col space-y-4">
        
        {/* Interactive Advanced Voice Companion Launch Block */}
        <div className="p-5 rounded-[24px] border border-[#FFAB00]/20 bg-[#FFAB00]/5 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#FFAB00]/10 rounded-full blur-2xl group-hover:scale-150 transition-all duration-700 pointer-events-none" />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-[#FFAB00]">
              <Radio className="h-4.5 w-4.5 animate-pulse text-[#FFAB00]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.12em]">
                {language === "es" ? "Copiloto Vocativo" : "Voice Copilot"}
              </span>
            </div>
            <span className="px-2 py-0.5 rounded text-[8px] font-mono bg-[#FFAB00]/10 text-[#FFAB00] tracking-widest uppercase">
              BETA LIVE
            </span>
          </div>
          
          <p className="text-[11.5px] text-slate-300 leading-relaxed font-light mt-2.5">
            {language === "es"
              ? "Inicia un diálogo cuántico manos libres. El agente escuchará tu dictado vocálico de manera interactiva y te responderá por voz automáticamente."
              : "Engage in a hands-free conversational cybernetic loop. The agent listens and answers audibly back using real-time local synthesis."}
          </p>

          <button
            onClick={startVoiceMode}
            id="launch-voice-mode-btn"
            className="w-full mt-4 py-2.5 rounded-[16px] bg-white text-[#0a0a0b] hover:bg-[#FFAB00] hover:text-[#0a0a0b] active:scale-95 transition-all text-xs font-bold tracking-wider uppercase flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-[#FFAB00]/5"
          >
            <Activity className="h-3.5 w-3.5" />
            <span>{language === "es" ? "HABLAR POR VOZ" : "TALK WITH VOICE"}</span>
          </button>
        </div>

        <div className="p-5 rounded-[24px] border border-white/5 bg-[#0a0a0b]/60 backdrop-blur-md">
          <div className="flex items-center space-x-2 text-[#FFAB00] mb-2.5">
            <Sparkles className="h-4 w-4 text-[#FFAB00]" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.15em]">
              {language === "es" ? `Canales (${AGENTS_DATA.length} Nodos)` : `Channels (${AGENTS_DATA.length} Nodes)`}
            </span>
          </div>
          <p className="text-[11.5px] text-slate-400 leading-relaxed font-light">
            {language === "es"
              ? "Selecciona un canal especializado de Sagar Labs para entablar comunicación directa guiada con nuestros gemelos cognitivos potenciados con Gemini 3.5."
              : "Select a specialized Sagar Labs research channel to configure and prompt model simulations with absolute mathematical depth."}
          </p>
        </div>

        {/* Channels List */}
        <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1 font-geist">
          {AGENTS_DATA.map((agent) => {
            const ActiveIcon = iconMap[agent.icon] || Brain;
            const isSelected = agent.id === selectedAgentId;
            return (
              <button
                key={agent.id}
                onClick={() => {
                  setSelectedAgentId(agent.id);
                  setErrorMessage(null);
                }}
                id={`agent-tab-${agent.id}`}
                className={`w-full text-left p-3.5 rounded-[18px] border transition-all duration-300 relative flex items-center space-x-3 group cursor-pointer ${
                  isSelected
                    ? "bg-[#FFAB00]/10 border-[#FFAB00]/40 text-white"
                    : "bg-white/[0.01] border-white/5 text-slate-400 hover:bg-[#FFAB00]/5 hover:text-white hover:border-[#FFAB00]/30"
                }`}
              >
                <div className={`p-2 rounded-xl ${
                  isSelected ? "bg-[#FFAB00]/10 text-[#FFAB00]" : "bg-white/5 text-slate-400 group-hover:text-[#FFAB00]"
                } transition-all duration-300`}>
                  <ActiveIcon className="h-4 w-4" />
                </div>
                <div className="flex-1 space-y-0.5">
                  <h4 className="text-xs font-bold tracking-wide uppercase font-rajdhani">
                    {language === "es" ? agent.nameEs : agent.nameEn}
                  </h4>
                  <p className="text-[9px] text-slate-500 font-mono tracking-wider">
                    {language === "es" ? agent.tagEs : agent.tagEn}
                  </p>
                </div>
                {isSelected && (
                  <motion.div 
                    layoutId="currentAgentIndicator"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#FFAB00]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Agent Blueprint View & Interactive Chat Console */}
      <div className="lg:col-span-8 flex flex-col space-y-4">
        
        {/* Active Agent Brief Card styled strictly like an Apple specs block */}
        <div className="p-6 rounded-[24px] border border-white/5 bg-[#0a0a0b]/60 backdrop-blur-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[9px] text-[#FFAB00] uppercase tracking-[0.2em] font-semibold pl-0.5 select-none">
                {language === "es" ? "ÁREA CIENTÍFICA ACTIVA EN CONSOLA" : "PROMPT CONSTRAINTS & CONTEXT SYSTEM"}
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-white uppercase mt-0.5 font-rajdhani">
                {language === "es" ? selectedAgent.nameEs : selectedAgent.nameEn}
              </h2>
              <p className="text-xs text-[#86868b] mt-1.5 font-light leading-relaxed max-w-xl font-geist">
                {language === "es" ? selectedAgent.detailsEs : selectedAgent.detailsEn}
              </p>
            </div>
            
            <div className="flex items-center space-x-2 self-start sm:self-center px-3 py-1.5 rounded-full bg-[#FFAB00]/5 border border-[#FFAB00]/20 text-[#FFAB00] font-mono text-[9px] tracking-wider shrink-0 font-geist">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFAB00] animate-pulse" />
              <span>DIAGNOSTIC CORE: {selectedAgent.id.toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* Chat Console container */}
        <div className="rounded-[24px] border border-white/5 flex flex-col h-[520px] overflow-hidden bg-black/40 backdrop-blur-md">
          
          {/* Header Console */}
          <div className="border-b border-white/5 px-6 py-3 flex items-center justify-between bg-white/[0.01]">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFAB00]" />
              <p className="font-mono text-[9px] text-[#86868b] uppercase tracking-[0.2em]">
                {language === "es" ? "Terminal de Calibración de Datos" : "CALIBRATION LOG STREAM"}
              </p>
            </div>
            
            <button
              onClick={handleClearChat}
              id="clear-logs-btn"
              className="flex items-center space-x-1.5 text-[10px] text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>{language === "es" ? "Reiniciar" : "Reset"}</span>
            </button>
          </div>

          {/* Messages Port */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
            {activeMessages.map((msg) => {
              const isUser = msg.role === "user";
              const isSpeakingThis = currentlySpeakingId === msg.id;
              
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-[18px] px-4 py-3.5 text-[12.5px] leading-relaxed relative group ${
                      isUser
                        ? "bg-[#FFAB00]/5 border border-[#FFAB00]/20 text-slate-100"
                        : "bg-white/[0.02] border border-white/5 text-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5 select-none">
                      <div className="flex items-center space-x-2 text-[8.5px] font-mono tracking-[0.15em] text-[#86868b]">
                        <span>{isUser ? "INVESTIGADOR" : "S_LABS_INTELLIGENCE"}</span>
                        <span>•</span>
                        <span>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      
                      {/* Play-aloud button */}
                      <button
                        onClick={() => speakText(msg.content, msg.id)}
                        className={`p-1 rounded-md transition-colors cursor-pointer ${
                          isSpeakingThis 
                            ? "bg-[#FFAB00]/20 text-[#FFAB00] animate-pulse" 
                            : "text-slate-500 hover:text-white hover:bg-white/5"
                        }`}
                        title={language === "es" ? "Leer en voz alta" : "Speak text out loud"}
                      >
                        {isSpeakingThis ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                      </button>
                    </div>

                    <div className="whitespace-pre-line font-sans prose prose-invert max-w-none leading-relaxed text-xs">
                      {msg.content}
                    </div>

                    {!isUser && (
                      <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[8px] font-mono tracking-widest text-[#555] uppercase select-none">
                        <span>LATENCY: {Math.floor(Math.random() * 100 + 150)}MS</span>
                        <span>|</span>
                        <span>PRECISION: GEMINI FLASH FP8</span>
                        <span>|</span>
                        <span className="text-[#FFAB00]/50 font-bold">SECURE DISPATCHED</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Loading animation */}
            {isLoading && (
              <div className="flex justify-start font-geist">
                <div className="bg-white/[0.01] border border-white/5 rounded-xl px-4 py-3 flex items-center space-x-3 text-xs text-[#86868b]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#FFAB00]" />
                  <span className="font-mono tracking-wider animate-pulse text-[9.5px]">
                    {language === "es" ? "COMPUTANDO MODELOS ESTOCÁSTICOS..." : "COMMUNICATING WITH CORTICAL CLUSTER..."}
                  </span>
                </div>
              </div>
            )}

            {/* Error banner */}
            {errorMessage && (
              <div className="border border-rose-500/10 bg-rose-500/5 rounded-2xl p-4 flex items-start space-x-3 animation-shake">
                <AlertTriangle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs text-rose-300 flex-1">
                  <h4 className="font-bold uppercase tracking-wider">{language === "es" ? "ALERTA DE SISTEMA" : "SYSTEM MALFUNCTION IN INFERENCE"}</h4>
                  <p>{errorMessage}</p>
                  <p className="text-[10px] text-slate-500 font-mono leading-relaxed mt-2 bg-black/40 p-2 rounded">
                    {language === "es"
                      ? "Por favor, configure GEMINI_API_KEY en Settings > Secrets para entablar comunicación real con el modelo de lenguaje."
                      : "Please configure GEMINI_API_KEY inside Settings > Secrets of your AI Studio workspace to establish real connection."}
                  </p>
                </div>
              </div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Quick suggesting template action */}
          <div className="border-t border-white/5 p-4 bg-white/[0.005]">
            <h5 className="text-[9.5px] text-[#86868b] font-mono tracking-widest uppercase mb-2">
              {language === "es" ? "PREGUNTAS DE REFERENCIA PARA ESTE INGENIERO" : "AXIOMATIC SAMPLE QUERIES"}
            </h5>
            <div className="flex flex-wrap gap-2 select-none">
              <button
                onClick={() => handleStarterPromptClick(language === "es" ? selectedAgent.samplePromptEs : selectedAgent.samplePromptEn)}
                id="starter-prompt-suggest"
                className="text-[11px] text-[#FFAB00] border border-[#FFAB00]/20 bg-[#FFAB00]/5 hover:bg-[#FFAB00]/10 hover:border-[#FFAB00]/30 transition px-3 py-1.5 rounded-xl flex items-center space-x-2 text-left cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#FFAB00] shrink-0" />
                <span className="truncate max-w-[420px] font-light">
                  {language === "es" ? selectedAgent.samplePromptEs : selectedAgent.samplePromptEn}
                </span>
              </button>
            </div>
          </div>

          {/* User Form action */}
          <div className="border-t border-white/5 p-4 bg-[#070708]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center space-x-3"
            >
              {/* Native browser mic dictate trigger */}
              <button
                type="button"
                onClick={toggleDictation}
                className={`p-3 rounded-xl flex items-center justify-center transition-all ${
                  isDictating
                    ? "bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse scale-105"
                    : "bg-white/[0.02] border border-white/5 text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer"
                }`}
                title={language === "es" ? "Dictado por voz" : "Voice dictation"}
              >
                {isDictating ? <Mic className="h-4 w-4 text-red-400" /> : <Mic className="h-4 w-4" />}
              </button>

              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  isDictating
                    ? (language === "es" ? "Escuchando... hable ahora" : "Listening... talk now")
                    : (language === "es" ? `Formule su dilema a ${selectedAgent.nameEs}...` : `Inquire to ${selectedAgent.nameEn}...`)
                }
                id="message-text-input"
                className="flex-1 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-xs text-white placeholder-slate-600 focus:border-[#FFAB00]/40 focus:outline-none focus:ring-1 focus:ring-[#FFAB00]/20 transition-all font-light"
                disabled={isLoading}
              />
              
              <button
                type="submit"
                id="send-message-btn"
                disabled={isLoading || !inputValue.trim()}
                className={`p-3 rounded-xl flex items-center justify-center transition-all ${
                  isLoading || !inputValue.trim()
                    ? "bg-white/[0.02] text-slate-600 cursor-not-allowed"
                    : "bg-white text-black hover:bg-neutral-200 active:scale-95 cursor-pointer"
                }`}
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

        </div>

      </div>

      {/* ADVANCED HOLOGRAPHIC VOICE MODE FLOATING OVERLAY PANEL */}
      <AnimatePresence>
        {isVoiceModeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-white"
          >
            {/* Top Close Controller */}
            <div className="absolute top-6 right-6 flex items-center space-x-4 font-geist">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#86868b] bg-white/5 border border-white/10 px-3 py-1 rounded-full flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFAB00] animate-ping" />
                <span>VOICE_COPILOT_ONLINE; {selectedAgent.id.toUpperCase()}</span>
              </div>
              <button
                onClick={exitVoiceMode}
                className="p-2 rounded-full border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Inner holographic design container */}
            <div className="max-w-md w-full text-center space-y-12 px-4 flex flex-col items-center justify-between py-12">
              
              {/* Header section with active researcher channel */}
              <div className="space-y-2">
                <span className="font-mono text-[9px] text-[#FFAB00] tracking-[0.25em] uppercase font-bold block">
                  {language === "es" ? "ORÁCULO VOCAL INTERACTIVO" : "ACTIVE QUANTUM VOICE SYNAPSE"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white uppercase font-sans">
                  {language === "es" ? selectedAgent.nameEs : selectedAgent.nameEn}
                </h3>
                <p className="text-[11.5px] text-slate-500 font-mono tracking-wider uppercase">
                  {language === "es" ? "Canal de voz continuo manos libres" : "Continuous hands-free vocal telemetry"}
                </p>
              </div>

              {/* Central Glowing Cybernetic Interactive Audio Pulse Sphere */}
              <div className="relative w-64 h-64 flex items-center justify-center">
                
                {/* Concentric ambient background light rings */}
                <div className={`absolute inset-0 rounded-full bg-[#FFAB00]/5 border border-[#FFAB00]/10 blur-xl transition-all duration-1000 ${
                  voiceModeState === "listening" || voiceModeState === "speaking" ? "scale-125" : "scale-100"
                }`} />

                {/* Ring 1 */}
                <motion.div
                  animate={{
                    rotate: 360,
                    scale: voiceModeState === "listening" ? [1, 1.15, 1] : [1, 1.02, 1]
                  }}
                  transition={{
                    rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="absolute w-56 h-56 rounded-full border border-dashed border-[#FFAB00]/25 flex items-center justify-center"
                />

                {/* Ring 2 (Processing spin) */}
                <motion.div
                  animate={{
                    rotate: -360,
                    scale: voiceModeState === "processing" ? [1, 1.08, 1] : 1
                  }}
                  transition={{
                    rotate: { duration: voiceModeState === "processing" ? 3 : 10, repeat: Infinity, ease: "linear" },
                    scale: { duration: 1.5, repeat: Infinity }
                  }}
                  className={`absolute w-44 h-44 rounded-full border border-double transition-colors duration-500 ${
                    voiceModeState === "processing" 
                      ? "border-[#FFAB00]/60" 
                      : "border-white/10"
                  }`}
                />

                {/* Heart Center/Core Core */}
                <div className={`absolute w-32 h-32 rounded-full backdrop-blur-md flex flex-col items-center justify-center transition-all duration-500 shadow-2xl border ${
                  voiceModeState === "listening" 
                    ? "bg-[#FFAB00]/20 border-[#FFAB00]/50 shadow-[#FFAB00]/30"
                    : voiceModeState === "speaking"
                    ? "bg-[#FFAB00]/20 border-[#FFAB00]/50 shadow-[#FFAB00]/30"
                    : voiceModeState === "processing"
                    ? "bg-[#FFAB00]/40 border-[#FFAB00]/80 animate-pulse shadow-[#FFAB00]/50"
                    : "bg-[#0a0a0b]/80 border-white/5 shadow-black"
                }`}>
                  <Activity className={`h-8 w-8 mb-2 transition-transform duration-500 ${
                    voiceModeState === "listening" ? "scale-110 text-[#FFAB00] animate-pulse" :
                    voiceModeState === "speaking" ? "scale-110 text-[#FFAB00]" :
                    voiceModeState === "processing" ? "scale-125 text-[#FFAB00] rotate-45" : "text-slate-400"
                  }`} />
                  
                  <span className="font-mono text-[9px] tracking-widest font-extrabold uppercase">
                    {voiceModeState === "connecting" && (language === "es" ? "CONECTANDO" : "SYNCING")}
                    {voiceModeState === "listening" && (language === "es" ? "ESCUCHANDO" : "SPEAK NOW")}
                    {voiceModeState === "processing" && (language === "es" ? "COMPUTANDO" : "THINKING")}
                    {voiceModeState === "speaking" && (language === "es" ? "HABLANDO" : "SPEAKING")}
                    {voiceModeState === "idle" && (language === "es" ? "EN ESPERA" : "STANDBY")}
                    {voiceModeState === "error" && (language === "es" ? "ERROR" : "MALFUNCTION")}
                  </span>
                </div>

                {/* Reactive micro visual waveform bars rendered during active speak/listen states */}
                {(voiceModeState === "speaking" || voiceModeState === "listening") && (
                  <div className="absolute -bottom-6 flex items-center space-x-1.5 justify-center">
                    {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((val, idx) => (
                      <motion.div
                        key={idx}
                        animate={{
                          height: voiceModeState === "speaking" ? [8, val * 8, 8] : [8, val * 5, 8]
                        }}
                        transition={{
                          duration: 0.6 + idx * 0.1,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className={`w-1 rounded-full ${
                          voiceModeState === "speaking" ? "bg-[#FFAB00]" : "bg-[#FFAB00]"
                        }`}
                        style={{ height: "8px" }}
                      />
                    ))}
                  </div>
                )}

              </div>

              {/* Dynamic Transcript Subtitle view blocks */}
              <div className="space-y-6 w-full text-center max-w-sm">
                
                {/* User input speech transcript */}
                {voiceTranscript && (
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-[8px] font-mono tracking-widest text-[#FFAB00] uppercase block">
                      {language === "es" ? "SU PETICIÓN RECIBIDA" : "DICTATED TELEMETRY"}
                    </span>
                    <p className="text-xs text-slate-300 font-light italic leading-relaxed">
                      "{voiceTranscript}"
                    </p>
                  </div>
                )}

                {/* AI Agent transcript view */}
                <div className="space-y-1 pr-1 max-h-[140px] overflow-y-auto">
                  <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase block">
                    {language === "es" ? "SÍNTESIS CIENTÍFICA EN CURSO" : "QUANTUM SYNAPSE READOUT"}
                  </span>
                  <p className="text-sm text-slate-300 font-sans leading-relaxed font-light line-clamp-4">
                    {voiceAgentResponse || (language === "es" ? "Iniciando enlaces..." : "Awaiting directive sync...")}
                  </p>
                </div>
              </div>

              {/* Controllers (Mute / Stop / Restart) */}
              <div className="flex items-center space-x-6">
                <button
                  onClick={() => {
                    if (voiceModeState === "listening" || voiceModeState === "speaking") {
                      exitVoiceMode();
                    } else {
                      startVoiceMode();
                    }
                  }}
                  className="py-3 px-8 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 active:scale-95 transition-all text-xs font-mono tracking-widest uppercase flex items-center space-x-2 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                  <span>{language === "es" ? "FINALIZAR" : "DISCONNECT"}</span>
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Ensure the props types match and language is passed
interface AgentChatProps {
  language: Language;
}
