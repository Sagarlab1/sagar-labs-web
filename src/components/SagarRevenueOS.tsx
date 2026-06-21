import React, { useState } from "react";
import { 
  TrendingUp, 
  MapPin, 
  Search, 
  Sparkles, 
  Mail, 
  Phone, 
  CheckCircle, 
  ArrowRight, 
  DollarSign, 
  Target, 
  Zap, 
  MessageSquare,
  Users,
  Briefcase
} from "lucide-react";

interface Lead {
  id: string;
  companyName: string;
  owner: string;
  niche: "Logistics" | "Construction" | "Food Distribution" | "Professional Services";
  state: "TX" | "CA" | "FL";
  city: string;
  estRevenue: string;
  engagementScore: number;
  outreachStatus: "Qualified" | "Outreach Generated" | "Replied";
  painPoint: string;
}

const INITIAL_LEADS: Lead[] = [
  {
    id: "LEAD-001",
    companyName: "Alianza Trucking & Logistics",
    owner: "Carlos Mendoza",
    niche: "Logistics",
    state: "TX",
    city: "Laredo",
    estRevenue: "$4.8M",
    engagementScore: 97,
    outreachStatus: "Qualified",
    painPoint: "Manual dispatch scheduling and delayed invoicing processes."
  },
  {
    id: "LEAD-002",
    companyName: "Valdez Quality Construction",
    owner: "Sofia Valdez",
    niche: "Construction",
    state: "CA",
    city: "Los Angeles",
    estRevenue: "$6.2M",
    engagementScore: 94,
    outreachStatus: "Qualified",
    painPoint: "Inefficient bid calculations and client pipeline management."
  },
  {
    id: "LEAD-003",
    companyName: "Distribuidora Del Sol",
    owner: "Alfonso Gomez",
    niche: "Food Distribution",
    state: "FL",
    city: "Miami",
    estRevenue: "$3.5M",
    engagementScore: 91,
    outreachStatus: "Qualified",
    painPoint: "Lacks automated inventory sync with sales reps on the road."
  },
  {
    id: "LEAD-004",
    companyName: "Mendoza Brothers Drywall",
    owner: "Raul Mendoza",
    niche: "Construction",
    state: "TX",
    city: "Houston",
    estRevenue: "$2.1M",
    engagementScore: 95,
    outreachStatus: "Qualified",
    painPoint: "Outbound invoicing follow-up takes 12 hours a week manually."
  },
  {
    id: "LEAD-005",
    companyName: "Sol & Luna Professional Cleaners",
    owner: "Isabella Martinez",
    niche: "Professional Services",
    state: "CA",
    city: "San Diego",
    estRevenue: "$1.2M",
    engagementScore: 92,
    outreachStatus: "Qualified",
    painPoint: "High customer churn due to manual booking notifications."
  },
  {
    id: "LEAD-006",
    companyName: "Gomez Produce Logistics",
    owner: "Mateo Gomez",
    niche: "Logistics",
    state: "FL",
    city: "Tampa",
    estRevenue: "$5.4M",
    engagementScore: 96,
    outreachStatus: "Qualified",
    painPoint: "No real-time route optimization software for fresh produce."
  }
];

export default function SagarRevenueOS({ language }: { language: "es" | "en" }) {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(INITIAL_LEADS[0]);
  const [stateFilter, setStateFilter] = useState<string>("ALL");
  const [nicheFilter, setNicheFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [simulatedPitch, setSimulatedPitch] = useState<string>("");
  const [generatingPitch, setGeneratingPitch] = useState<boolean>(false);
  const [submittedLeadForm, setSubmittedLeadForm] = useState<boolean>(false);

  // Filters calculation
  const filteredLeads = leads.filter(lead => {
    const matchesState = stateFilter === "ALL" || lead.state === stateFilter;
    const matchesNiche = nicheFilter === "ALL" || lead.niche === nicheFilter;
    const matchesSearch = lead.companyName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          lead.owner.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesNiche && matchesSearch;
  });

  const handleGenerateOutreach = (lead: Lead) => {
    setGeneratingPitch(true);
    setSimulatedPitch("");

    setTimeout(() => {
      const pitchText = language === "es" 
        ? `Asunto: Optimización de Ingresos y Automatización para ${lead.companyName} ⚡

Estimado ${lead.owner},

Analizando el sector de ${lead.niche === "Logistics" ? "Logística y Transporte" : lead.niche === "Construction" ? "Construcción" : lead.niche === "Food Distribution" ? "Distribución de Alimentos" : "Servicios Profesionales"} en ${lead.city}, identificamos que ${lead.companyName} tiene un potencial de crecimiento optimizado de hasta un 30% automatizando tareas operativas.

Específicamente para tu punto crítico de dolor: "${lead.painPoint}", con Sagar Revenue OS podemos:
1. Automatizar tus alertas y cronograma de operaciones en tiempo real.
2. Sincronizar reportes de ingresos directamente en tableros interactivos para toma de decisiones rápida.
3. Generar cotizaciones y facturas automáticas optimizadas para acelerar cobros.

¿Te interesaría una sesión de estrategia de 10 minutos para mostrarte un prototipo personalizado para ${lead.companyName}?

Saludos cordiales,
Equipo Sagar Revenue OS`
        : `Subject: Revenue Optimization & Automation for ${lead.companyName} ⚡

Dear ${lead.owner},

Analyzing the ${lead.niche} sector in ${lead.city}, we identified that ${lead.companyName} has an optimized growth potential of up to 30% by automating operational tasks.

Specifically addressing your pain point: "${lead.painPoint}", Sagar Revenue OS can:
1. Automate your dispatch alerts and real-time operations schedule.
2. Synchronize revenue metrics directly into interactive dashboards for faster decision making.
3. Generate automated estimates and invoices optimized to accelerate payouts.

Would you be open to a 10-minute strategy session to review a custom prototype built for ${lead.companyName}?

Best regards,
The Sagar Revenue OS Team`;

      setSimulatedPitch(pitchText);
      setGeneratingPitch(false);

      // Update lead status in state
      setLeads(prev => prev.map(l => l.id === lead.id ? { ...l, outreachStatus: "Outreach Generated" } : l));
      setSelectedLead(prev => prev && prev.id === lead.id ? { ...prev, outreachStatus: "Outreach Generated" } : prev);
    }, 1000);
  };

  return (
    <div className="w-full bg-[#08080c] border border-white/10 rounded-[32px] overflow-hidden relative shadow-2xl">
      {/* Background highlights */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c8ff00]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Header grid */}
      <div className="p-8 border-b border-white/5 bg-black/40 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#c8ff00] animate-pulse"></span>
            <span className="text-[10px] font-mono tracking-widest uppercase text-[#c8ff00] font-black">
              {language === "es" ? "Radar de Oportunidades" : "Lead Discovery Engine"}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-white mt-1.5 uppercase">
            Sagar Revenue OS
          </h2>
          <p className="text-xs text-white/55 mt-1 font-body">
            {language === "es"
              ? "Identificando negocios Hispanos en EE.UU. con alta probabilidad de contratación para tu primer cliente pagado."
              : "Identifying US Hispanic businesses with high qualification rates for your first paid client."}
          </p>
        </div>

        {/* Global Stats cards */}
        <div className="flex gap-4 font-mono">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-3">
            <Target className="w-5 h-5 text-[#c8ff00]" />
            <div>
              <div className="text-[9px] opacity-50 uppercase">{language === "es" ? "LEADS DETECTADOS" : "TARGET LEADS"}</div>
              <div className="text-lg font-black text-white">4,680+</div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-purple-400" />
            <div>
              <div className="text-[9px] opacity-50 uppercase">{language === "es" ? "CONVERSIÓN PROMEDIO" : "EST. CONVERSION"}</div>
              <div className="text-lg font-black text-white">32.4%</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 divide-y xl:divide-y-0 xl:divide-x divide-white/5">
        
        {/* LEFT COMPONENT: DATA LIST & SEARCH (7 Columns) */}
        <div className="xl:col-span-7 p-6 space-y-6">
          
          {/* Controls / Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-white/40" />
              <input 
                type="text" 
                placeholder={language === "es" ? "Buscar empresa u dueño..." : "Search company or owner..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/15 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder-white/30 outline-none focus:border-[#c8ff00] font-mono"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex gap-2">
              <select 
                value={stateFilter} 
                onChange={(e) => setStateFilter(e.target.value)}
                className="bg-white/5 border border-white/15 rounded-lg px-2.5 py-1.5 text-[10px] font-mono text-white"
              >
                <option value="ALL">{language === "es" ? "Todos los Estados" : "All States"}</option>
                <option value="TX">Texas (TX)</option>
                <option value="CA">California (CA)</option>
                <option value="FL">Florida (FL)</option>
              </select>

              <select 
                value={nicheFilter} 
                onChange={(e) => setNicheFilter(e.target.value)}
                className="bg-white/5 border border-white/15 rounded-lg px-2.5 py-1.5 text-[10px] font-mono text-white"
              >
                <option value="ALL">{language === "es" ? "Todos los Nichos" : "All Niches"}</option>
                <option value="Logistics">Logistics</option>
                <option value="Construction">Construction</option>
                <option value="Food Distribution">Food Dist.</option>
                <option value="Professional Services">Services</option>
              </select>
            </div>
          </div>

          {/* Leads table/grid */}
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-[10px] border-collapse">
              <thead>
                <tr className="border-b border-white/10 opacity-60 text-white/70">
                  <th className="pb-3 pr-2">ID</th>
                  <th className="pb-3 pr-2">{language === "es" ? "Empresa" : "Company"}</th>
                  <th className="pb-3 pr-2">Owner</th>
                  <th className="pb-3 pr-2">Niche</th>
                  <th className="pb-3 pr-2">State</th>
                  <th className="pb-3 pr-2">Rev</th>
                  <th className="pb-3 pr-2">{language === "es" ? "Prioridad" : "Score"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredLeads.map((lead) => (
                  <tr 
                    key={lead.id}
                    onClick={() => {
                      setSelectedLead(lead);
                      setSimulatedPitch("");
                    }}
                    className={`hover:bg-white/5 cursor-pointer transition-colors ${selectedLead?.id === lead.id ? "bg-[#c8ff00]/10" : ""}`}
                  >
                    <td className="py-3.5 pr-2 font-bold text-[#c8ff00]">{lead.id}</td>
                    <td className="py-3.5 pr-2 font-bold text-white font-sans">{lead.companyName}</td>
                    <td className="py-3.5 pr-2 font-sans">{lead.owner}</td>
                    <td className="py-3.5 pr-2"><span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">{lead.niche}</span></td>
                    <td className="py-3.5 pr-2 flex items-center gap-1"><MapPin className="w-3 h-3 text-purple-400" /> {lead.state}</td>
                    <td className="py-3.5 pr-2 text-white font-bold">{lead.estRevenue}</td>
                    <td className="py-3.5 pr-2 font-bold text-right">
                      <span className="text-[#c8ff00]">{lead.engagementScore}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT COMPONENT: AI PITCH SIMULATOR & LEAD ONBOARDING (5 Columns) */}
        <div className="xl:col-span-5 p-6 bg-black/20 flex flex-col justify-between space-y-6">
          {selectedLead ? (
            <div className="space-y-6">
              {/* Selected Lead details card */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white font-sans">{selectedLead.companyName}</h3>
                    <p className="text-[10px] opacity-60 font-mono">{selectedLead.city}, {selectedLead.state}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold ${selectedLead.outreachStatus === "Qualified" ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" : "bg-green-500/20 text-green-400 border border-green-500/30"}`}>
                    {selectedLead.outreachStatus}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 border-y border-white/5 py-3 text-[10px] font-mono">
                  <div>
                    <span className="opacity-45 block">Est. Revenue</span>
                    <span className="font-bold text-white text-xs">{selectedLead.estRevenue}</span>
                  </div>
                  <div>
                    <span className="opacity-45 block">Decision Maker</span>
                    <span className="font-bold text-white text-xs">{selectedLead.owner}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-purple-400 block font-bold uppercase tracking-wider">Niche Pain Point:</span>
                  <p className="text-[10px] text-white/80 leading-normal">
                    "{selectedLead.painPoint}"
                  </p>
                </div>

                {/* Generate Action Button */}
                <button 
                  onClick={() => handleGenerateOutreach(selectedLead)}
                  disabled={generatingPitch}
                  className="w-full py-2.5 bg-[#c8ff00] text-black font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all hover:shadow-[0_0_20px_rgba(200,255,0,0.2)] hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {generatingPitch ? (language === "es" ? "Generando Pitch..." : "Generating Pitch...") : (language === "es" ? "Simular Outreach IA" : "Simulate AI Outreach")}
                </button>
              </div>

              {/* Outreach Pitch Mock block */}
              {simulatedPitch && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-purple-400 font-bold uppercase">
                    <Mail className="w-3.5 h-3.5" /> {language === "es" ? "Campaña de Email Generada" : "Generated Email Outreach"}
                  </div>
                  <pre className="p-4 bg-black/60 rounded-2xl border border-white/10 font-sans text-[10px] leading-relaxed text-slate-300 overflow-x-auto whitespace-pre-wrap select-all max-h-[220px] custom-scrollbar">
                    {simulatedPitch}
                  </pre>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-16 opacity-40 text-xs font-mono">
              {language === "es" ? "Seleccione una empresa para iniciar" : "Select a company to initiate"}
            </div>
          )}

          {/* Outbound Strategy Capture Widget */}
          <div className="border-t border-white/5 pt-6 space-y-4">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                {language === "es" ? "Agendar Integración Directa" : "Book Custom Integration"}
              </h4>
              <p className="text-[10px] opacity-65 leading-normal mt-1">
                {language === "es"
                  ? "Programa una sesión rápida con Ruben Sagar para conectar este radar directamente a tu CRM y automatizar tus ventas."
                  : "Schedule a session with Ruben Sagar to hook this radar directly into your CRM & automate sales."}
              </p>
            </div>

            {submittedLeadForm ? (
              <div className="p-3 bg-[#c8ff00]/10 border border-[#c8ff00]/25 rounded-xl text-center space-y-1">
                <CheckCircle className="w-5 h-5 text-[#c8ff00] mx-auto" />
                <span className="text-[10px] font-mono text-white font-bold block">{language === "es" ? "¡Sesión Solicitada!" : "Session Requested!"}</span>
                <span className="text-[9px] opacity-60 block">{language === "es" ? "Te enviaremos el enlace de Calendly en breve." : "We'll send the Calendly link shortly."}</span>
              </div>
            ) : (
              <form 
                onSubmit={(e) => { e.preventDefault(); setSubmittedLeadForm(true); }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]"
              >
                <input 
                  type="email" 
                  required 
                  placeholder={language === "es" ? "Email de negocio" : "Business email"} 
                  className="bg-white/5 border border-white/10 rounded px-2.5 py-2 text-xs text-white focus:border-[#c8ff00] outline-none"
                />
                <button 
                  type="submit" 
                  className="bg-white text-black font-mono font-bold uppercase rounded px-3 py-2 hover:bg-[#c8ff00] transition-colors"
                >
                  {language === "es" ? "Agendar" : "Schedule"}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
