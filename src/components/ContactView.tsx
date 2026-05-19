/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  Mail, 
  ShieldCheck, 
  ArrowRight, 
  Loader2, 
  CheckCircle2, 
  Sparkles, 
  Terminal, 
  Cpu, 
  Briefcase 
} from "lucide-react";
import { Language } from "../types";

interface ContactViewProps {
  language: Language;
}

export default function ContactView({ language }: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    affiliation: "",
    requestedCustomAgentType: "custom_orchestrator",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [receipt, setReceipt] = useState<{ id: string; dispatchedTo: string; timestamp: string } | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorText(language === "es" ? "Por favor completa los campos requeridos." : "Please fill out all required fields.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorText(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(language === "es" ? "Enlace de telecomunicación fallido con el servidor." : "Telecommunication link failed with the server.");
      }

      const data = await response.json();
      setReceipt({
        id: data.id,
        dispatchedTo: data.dispatchedTo,
        timestamp: new Date(data.timestamp).toLocaleString(),
      });
      setStatus("success");
    } catch (err: any) {
      setErrorText(err.message || (language === "es" ? "Fallo en el servidor de correo seguro." : "Secure mailing server error."));
      setStatus("error");
    }
  };

  return (
    <div className="space-y-12 py-4">
      
      {/* Editorial Title / Sub-header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#FFAB00]/10 pb-8 reveal active">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center space-x-2 text-[#FFAB00] select-none font-mono">
            <Cpu className="h-4 w-4 text-[#FFAB00]" />
            <span className="text-[10px] font-bold uppercase tracking-widest font-geist bg-[#2C1A04]/50 border border-[#FFAB00]/25 px-2.5 py-1 rounded">
              {language === "es" ? "CONSOLA DE ADQUISICIÓN Y CREACIÓN DE AGENTES AI" : "ENTERPRISE COMMISSION CONSOLE & CUSTOM AGENTS"}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-rajdhani tracking-tight text-white uppercase font-light">
            {language === "es" ? (
              <>
                Sistemas a <span className="italic font-rajdhani font-bold text-metallic text-4xl sm:text-5xl">la medida</span><br/>
                Para Empresas Líderes
              </>
            ) : (
              <>
                Custom AI <span className="italic font-rajdhani font-bold text-metallic text-4xl sm:text-5xl">engineering</span><br/>
                Commissioning Services
              </>
            )}
          </h1>
        </div>

        <div className="lg:col-span-4 pl-0 lg:pl-6 space-y-2 text-xs text-orange-200/60 leading-relaxed font-light font-geist">
          <p>
            {language === "es"
              ? "Además de nuestros canales especializados en fase beta, Sagar Labs diseña, afina y despliega agentes autónomos ultra-avanzados para conglomerados industriales, investigación farmacológica y optimización logística crítica."
              : "Beyond our live beta nodes, Sagar Labs architects, fine-tunes, and deploys custom ultra-advanced cognitive agents for heavy manufacturing pipelines, clinical research translation, and complex mathematical workflows."}
          </p>
        </div>
      </div>

      {/* Main split: contact details & hotlines / interactive form wrapper */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Call out of creation service & glowing hotlines */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Executive hotline panel */}
          <div className="bg-[#0F1A24]/50 border border-[#FFAB00]/20 rounded-[24px] p-6 relative overflow-hidden group glow-card">
            <div className="absolute top-0 right-0 h-24 w-24 bg-[#FF6D00]/5 rounded-full blur-xl pointer-events-none" />
            
            <h3 className="font-mono text-xs text-[#FFAB00] uppercase tracking-widest mb-4 flex items-center gap-2 font-geist">
              <Phone className="h-3 w-3 animate-pulse text-[#FF6D00]" />
              <span>{language === "es" ? "Líneas de Atención Directa" : "Direct Hotline Advising"}</span>
            </h3>

            <p className="text-xs text-orange-50/70 leading-relaxed mb-6 font-light font-geist">
              {language === "es"
                ? "Conéctese de inmediato con un arquitecto principal de Sagar Labs para cotizar e instrumentar agentes complejos dedicados. Atención preferente 24/7."
                : "Establish persistent communications directly with a lead Sagar Labs architect to scope your model. Available round-the-clock."}
            </p>

            <div className="space-y-4 font-mono text-xs font-geist">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block">
                  {language === "es" ? "MÉXICO Y GLOBAL (TELÉFONO)" : "MEXICO & GLOBAL (PHONE)"}
                </span>
                <a 
                  href="tel:+527753516028" 
                  className="text-lg font-bold text-white hover:text-[#FFAB00] transition-colors"
                >
                  +52 775 351 6028
                </a>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block">
                  {language === "es" ? "CONEXIÓN AUXILIAR (Línea Directa)" : "BACKUP CONNECTION (Direct Line)"}
                </span>
                <a 
                  href="tel:7753516028" 
                  className="text-lg font-bold text-slate-300 hover:text-[#FFAB00] transition-colors"
                >
                  7753516028
                </a>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block">
                  {language === "es" ? "INSTITUTIONAL EMAIL" : "EMAIL INSTITUCIONAL"}
                </span>
                <a 
                  href="mailto:sagarlabsss@gmail.com" 
                  className="text-sm font-medium text-[#FFAB00] hover:underline"
                >
                  sagarlabsss@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Capabilities List */}
          <div className="space-y-4 font-geist">
            <h4 className="font-mono text-[10px] uppercase text-amber-600/70 tracking-widest pl-1 font-bold">
              {language === "es" ? "CAPACIDADES A TU DISPOSICIÓN" : "AGENCY PRODUCTION SPECTRUM"}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 text-xs text-orange-50/80">
              <div className="p-4 rounded-xl border border-[#FFAB00]/15 bg-[#0F1A24]/30 flex items-start gap-3">
                <Briefcase className="h-4 w-4 text-[#FFAB00] shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-white uppercase text-[10.5px] tracking-widest font-mono">
                    {language === "es" ? "Afinación Específica" : "Symmetric Domain Tuning"}
                  </h5>
                  <p className="text-[10px] text-orange-200/50 leading-normal font-light">
                    {language === "es" ? "Afinamiento molecular de LLMs con bibliografía patentada." : "LLM fine-tuning calibrated against specialized private data corpuses."}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#FFAB00]/15 bg-[#0F1A24]/30 flex items-start gap-3">
                <Terminal className="h-4 w-4 text-[#FFAB00] shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-white uppercase text-[10.5px] tracking-widest font-mono">
                    {language === "es" ? "Gemelos Físicos" : "Physics Informed Twins"}
                  </h5>
                  <p className="text-[10px] text-orange-200/50 leading-normal font-light">
                    {language === "es" ? "Modelamos ecuaciones moleculares y fluidos de litio." : "Custom mathematical boundaries built within modern model limits."}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#FFAB00]/15 bg-[#0F1A24]/30 flex items-start gap-3">
                <ShieldCheck className="h-4 w-4 text-[#FFAB00] shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-white uppercase text-[10.5px] tracking-widest font-mono">
                    {language === "es" ? "Inferencia Segura Local" : "Self-Hosted Enterprise Nodes"}
                  </h5>
                  <p className="text-[10px] text-orange-200/50 leading-normal font-light">
                    {language === "es" ? "Sistemas de despliegue sobre hardware dedicado sin fugas de IP." : "Secure on-premise execution nodes protecting proprietary algorithms."}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Contact Form and Receipts */}
        <div className="lg:col-span-7 font-geist">
          
          <AnimatePresence mode="wait">
            
            {status !== "success" ? (
              
              <motion.div 
                key="form-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="p-8 rounded-[32px] border border-[#FFAB00]/20 bg-[#0F1A24]/40 backdrop-blur-md space-y-6"
              >
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-widest text-white font-rajdhani">
                    {language === "es" ? "Modelado de Contradicciones y Requerimientos" : "System Specification Form"}
                  </h3>
                  <p className="text-xs text-orange-200/50 mt-1 font-light font-geist select-none">
                    {language === "es" 
                      ? "Complete esta solicitud estricta. Sus datos se canalizarán directamente a sagarlabsss@gmail.com." 
                      : "Initialize contact. Your commission telemetry routes instantly to sagarlabsss@gmail.com."}
                  </p>
                </div>

                <form onSubmit={handleSubmit} id="contact-telemetry-form" className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase tracking-[0.15em] text-orange-300 block pl-1">
                        {language === "es" ? "Nombre Completo *" : "Full Name *"}
                      </label>
                      <input 
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        disabled={status === "submitting"}
                        placeholder={language === "es" ? "Alejandro Sagar" : "Lead Engineer John"}
                        id="contact-name"
                        className="w-full rounded-xl border border-[#FFAB00]/15 bg-black/60 px-4 py-3 text-xs text-white placeholder-amber-700/40 focus:border-[#FFAB00]/40 focus:outline-none focus:ring-1 focus:ring-[#FFAB00]/20 transition"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase tracking-[0.15em] text-orange-300 block pl-1">
                        {language === "es" ? "Correo Electrónico *" : "Corporate Email *"}
                      </label>
                      <input 
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        disabled={status === "submitting"}
                        placeholder="sagarlabsss@gmail.com"
                        id="contact-email"
                        className="w-full rounded-xl border border-[#FFAB00]/15 bg-black/60 px-4 py-3 text-xs text-white placeholder-amber-700/40 focus:border-[#FFAB00]/40 focus:outline-none focus:ring-1 focus:ring-[#FFAB00]/20 transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase tracking-[0.15em] text-orange-300 block pl-1">
                        {language === "es" ? "Teléfono de Contacto" : "Direct Phone digits"}
                      </label>
                      <input 
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        disabled={status === "submitting"}
                        placeholder="+52 775 351 6028"
                        id="contact-phone"
                        className="w-full rounded-xl border border-[#FFAB00]/15 bg-black/60 px-4 py-3 text-xs text-white placeholder-amber-700/40 focus:border-[#FFAB00]/40 focus:outline-none focus:ring-1 focus:ring-[#FFAB00]/20 transition"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase tracking-[0.15em] text-orange-300 block pl-1">
                        {language === "es" ? "Institución / Organización" : "Affiliation / Corporate Name"}
                      </label>
                      <input 
                        type="text"
                        value={formData.affiliation}
                        onChange={(e) => setFormData({ ...formData, affiliation: e.target.value })}
                        disabled={status === "submitting"}
                        placeholder="Sagar Labs Corp"
                        id="contact-affiliation"
                        className="w-full rounded-xl border border-[#FFAB00]/15 bg-black/60 px-4 py-3 text-xs text-white placeholder-amber-700/40 focus:border-[#FFAB00]/40 focus:outline-none focus:ring-1 focus:ring-[#FFAB00]/20 transition"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono uppercase tracking-[0.15em] text-orange-300 block pl-1">
                      {language === "es" ? "Tipo de Agente Inteligente Solicitado" : "Target Agent Architecture Requirements"}
                    </label>
                    <select
                      value={formData.requestedCustomAgentType}
                      onChange={(e) => setFormData({ ...formData, requestedCustomAgentType: e.target.value })}
                      disabled={status === "submitting"}
                      id="contact-agent-select"
                      className="w-full rounded-xl border border-[#FFAB00]/15 bg-black px-4 py-3 text-xs text-[#FFAB00] focus:border-[#FFAB00]/40 focus:outline-none focus:ring-1 focus:ring-[#FFAB00]/20 transition"
                    >
                      <option value="custom_orchestrator">{language === "es" ? "Oráculo Corporativo General Avanzado" : "Universal Corporate Oracle AI"}</option>
                      <option value="schizophrenia_simulation">{language === "es" ? "Gemelo Clínico Neuro-Médico" : "Neuro-Cognitive Simulation Engine"}</option>
                      <option value="longevity_biogenetics">{language === "es" ? "Agente de Epigenética y Longevidad Celular" : "Longevity/Sirtuin Genetic Advisor"}</option>
                      <option value="lithium_electrochemical">{language === "es" ? "Simulador de Litio Digital y Estado Sólido" : "Digital Lithium/Solid-State Physics Agent"}</option>
                      <option value="custom_engineering">{language === "es" ? "Arquitecto de Infraestructuras y TRIZ Exponencial" : "Specialist Systemic TRIZ Resolver Agent"}</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono uppercase tracking-[0.15em] text-orange-300 block pl-1">
                      {language === "es" ? "Describa detalladamente su Contradicción Técnica / Problema *" : "Provide Detailed Specifications of the Engineering Contradiction *"}
                    </label>
                    <textarea 
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      disabled={status === "submitting"}
                      placeholder={language === "es" ? "Necesito un agente optimizado para modelar el envejecimiento de electrolitos sólidos..." : "I require an AI agent capable of modeling interface stress on graphene cells..."}
                      id="contact-message"
                      className="w-full rounded-xl border border-[#FFAB00]/15 bg-black/60 px-4 py-3 text-xs text-white placeholder-amber-700/40 focus:border-[#FFAB00]/40 focus:outline-none focus:ring-1 focus:ring-[#FFAB00]/20 transition resize-none font-light"
                    />
                  </div>

                  {errorText && (
                    <div className="text-[10.5px] text-rose-400 bg-rose-500/5 border border-rose-500/20 p-3 rounded-lg font-mono">
                      ▲ ERROR: {errorText}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    id="contact-submit-btn"
                    className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#FF6D00] to-[#FFAB00] text-black py-4 text-xs font-mono font-bold tracking-widest hover:brightness-110 active:scale-95 transition-all duration-300 disabled:opacity-50 cursor-pointer"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-black" />
                        <span className="uppercase text-black">{language === "es" ? "Cifrando y transmitiendo..." : "Encrypting and transmitting..."}</span>
                      </>
                    ) : (
                      <>
                        <span className="uppercase text-black">{language === "es" ? "Transmitir Solicitud Segura" : "Transmit Secure Request"}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-black" />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
              
            ) : (
              
              <motion.div 
                key="success-panel"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#0F1A24]/60 backdrop-blur-md rounded-[32px] p-8 border border-[#FFAB00]/30 space-y-6 text-center"
              >
                <div className="flex justify-center">
                  <div className="h-14 w-14 rounded-full bg-[#FF6D00]/10 border border-[#FFAB00]/30 flex items-center justify-center text-[#FFAB00] animate-bounce">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold uppercase tracking-widest text-white font-rajdhani">
                    {language === "es" ? "Transmisión Exitosa" : "Packet Dispatched Successfully"}
                  </h3>
                  <p className="text-xs text-orange-200/50 max-w-md mx-auto font-light leading-relaxed font-geist">
                    {language === "es"
                      ? "La solicitud se ha procesado con éxito. El clúster de telecomunicaciones ha mapeado sus requerimientos para enviarlos directamente al buzón institucional sagarlabsss@gmail.com."
                      : "The request payload has successfully cleared firewalls. Core routing has established secure delivery paths to sagarlabsss@gmail.com."}
                  </p>
                </div>

                {/* Cryptographic digital receipt */}
                {receipt && (
                  <div className="bg-black/80 border border-[#FFAB00]/20 p-5 rounded-2xl text-left font-mono text-[10.5px] space-y-3 text-slate-300 max-w-sm mx-auto">
                    <div className="flex items-center space-x-2 text-[#FFAB00] border-b border-[#FFAB00]/20 pb-2">
                       <Terminal className="h-3.5 w-3.5 text-[#FF6D00]" />
                      <span className="font-bold tracking-widest">{language === "es" ? "RECIBO DIGITAL SAGAR" : "SAGAR CRYPTO RECEIPT"}</span>
                    </div>
                    
                    <div className="space-y-1.5 font-geist">
                      <p><span className="text-slate-500 font-bold font-mono text-[9px]">PACKET_ID:</span> <span className="text-[#FFAB00] font-bold font-mono">{receipt.id}</span></p>
                      <p><span className="text-slate-500 font-bold font-mono text-[9px]">FORWARDEE:</span> <span className="text-slate-200 font-bold font-mono">{receipt.dispatchedTo}</span></p>
                      <p><span className="text-slate-500 font-bold font-mono text-[9px]">DATETIME:</span> <span className="text-slate-200 font-mono">{receipt.timestamp}</span></p>
                      <p><span className="text-slate-500 font-bold font-mono text-[9px]">HANDSHAKE:</span> <span className="text-slate-400 font-light text-[9.5px] font-mono">TLS_AES_256_GCM_SHA384</span></p>
                    </div>

                    <div className="pt-2 border-t border-[#FFAB00]/10 text-[9px] text-orange-200/40 leading-relaxed text-center font-geist">
                      {language === "es"
                        ? "Un Arquitecto de Inteligencia Sagar Labs responderá antes de 95 minutos."
                        : "A senior Sagar Labs solutions advisor will reconnect with you in 95 minutes."}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => {
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      affiliation: "",
                      requestedCustomAgentType: "custom_orchestrator",
                      message: "",
                    });
                    setStatus("idle");
                  }}
                  id="reset-form-success"
                  className="bg-[#1F1404]/50 border border-[#FFAB00]/20 hover:border-[#FFAB00]/50 text-xs font-mono font-bold tracking-widest px-6 py-2.5 rounded text-orange-300 hover:text-white transition-all duration-300 cursor-pointer"
                >
                  {language === "es" ? "NUEVA TRANSMISIÓN" : "SEND ANOTHER DISPATCH"}
                </button>
              </motion.div>
              
            )}
            
          </AnimatePresence>
          
        </div>

      </div>

    </div>
  );
}
