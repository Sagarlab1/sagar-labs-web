import React, { useState } from "react";
import { 
  ArrowRight, 
  Terminal, 
  Settings, 
  Layers, 
  Activity, 
  Check, 
  ExternalLink, 
  Star, 
  Database, 
  MapPin, 
  Calendar, 
  User, 
  Sparkles, 
  Laptop, 
  Globe, 
  ChevronRight,
  TrendingUp,
  Cpu,
  Shield,
  Zap,
  Code
} from "lucide-react";

interface TemplateProps {
  theme: string;
  animationSpeed: number;
  useCustomCursor: boolean;
  useNoiseOverlay: boolean;
  typographyStyle: string;
  hasCta: boolean;
}

// ----------------------------------------------------
// 1. LANDING PAGE PRESET (Linear / Stripe style)
// ----------------------------------------------------
export function LandingPagePreset({ theme, animationSpeed, typographyStyle, hasCta }: TemplateProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const getFontClass = () => {
    if (typographyStyle === "editorial-serif") return "font-serif";
    if (typographyStyle === "mono-developer") return "font-mono";
    return "font-sans";
  };

  const getThemeBg = () => {
    if (theme === "cyber-dark") return "bg-[#050508] text-white";
    if (theme === "glassmorphic") return "bg-[#090b11] text-slate-100";
    return "bg-slate-50 text-slate-900";
  };

  return (
    <div className={`w-full min-h-[500px] p-6 rounded-2xl relative overflow-hidden transition-all duration-500 border ${theme === "light" ? "border-slate-200" : "border-white/5"} ${getThemeBg()}`}>
      {/* Background radial glows */}
      {theme !== "light" && (
        <>
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#c8ff00]/5 blur-[100px] pointer-events-none" />
        </>
      )}

      {/* Header mock */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-[#c8ff00] to-purple-600 flex items-center justify-center font-bold text-xs text-black">S</div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider">Sagar OS</span>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-mono opacity-65">
          <span>Features</span>
          <span>Security</span>
          <span>API Docs</span>
        </div>
      </div>

      {/* Main hero grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-4">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8ff00] animate-pulse"></span>
            <span>V2.8 release: Multi-agent execution pipelines</span>
          </div>
          
          <h1 className={`text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] ${getFontClass()}`}>
            The next generation of <span className="bg-gradient-to-r from-[#c8ff00] to-purple-400 bg-clip-text text-transparent">AI Infrastructure</span>
          </h1>
          
          <p className="text-sm opacity-70 leading-relaxed max-w-md">
            Deploy scalable, hyper-secure autonomous agents directly to the edge. Fully integrated with payment infrastructure, multi-modal LLM routers, and direct databases.
          </p>

          {hasCta && (
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button className="px-5 py-2.5 rounded-full bg-[#c8ff00] text-black font-mono text-xs font-bold flex items-center gap-2 hover:scale-[1.02] transition-transform">
                Get Started Free <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 font-mono text-xs font-bold hover:bg-white/10 transition-colors">
                Book API Demo
              </button>
            </div>
          )}
        </div>

        {/* Mock interactive screen */}
        <div className={`p-4 rounded-xl border ${theme === "light" ? "bg-white border-slate-200" : "bg-black/40 border-white/10"} backdrop-blur-md relative`}>
          <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
            </div>
            <span className="text-[10px] font-mono opacity-50">router.ts</span>
          </div>
          <pre className="font-mono text-[10px] leading-relaxed opacity-80 overflow-x-auto">
{`import { RouterAgent } from "@sagar/core";

const agent = new RouterAgent({
  identity: "Sagar Brain V2",
  capabilities: ["payment-processing", "database-sync"],
  securityLevel: "extreme"
});

await agent.deployToEdge();
console.log("⚡ Agent active on 14 edge zones.");`}
          </pre>
          <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[9px] font-mono text-[#c8ff00] bg-[#c8ff00]/10 px-2 py-0.5 rounded border border-[#c8ff00]/25">
            <Zap className="w-2.5 h-2.5" /> Active
          </div>
        </div>
      </div>

      {/* Bento-like feature segment */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/5">
        {[
          { icon: <Cpu className="w-4 h-4 text-purple-400" />, title: "Distributed Compute", desc: "Agents operate concurrently across optimized edge models." },
          { icon: <Shield className="w-4 h-4 text-[#c8ff00]" />, title: "Zero Trust Protocol", desc: "Sandbox environment preventing database mutations." },
          { icon: <TrendingUp className="w-4 h-4 text-blue-400" />, title: "High Conversions", desc: "Pre-integrated sales funnel optimized with analytics." }
        ].map((item, idx) => (
          <div 
            key={idx} 
            className={`p-4 rounded-xl border transition-all duration-300 ${theme === "light" ? "bg-white border-slate-100 hover:shadow-lg" : "bg-white/5 border-white/5 hover:bg-white/10"} cursor-pointer`}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            style={{ transform: hoveredIndex === idx ? "translateY(-4px)" : "none" }}
          >
            <div className="mb-3">{item.icon}</div>
            <h3 className="text-xs font-bold uppercase tracking-wider mb-1 font-mono">{item.title}</h3>
            <p className="text-[11px] opacity-60 leading-normal">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 2. SAAS DASHBOARD PRESET (Modern SaaS Metrics)
// ----------------------------------------------------
export function SaasDashboardPreset({ theme, typographyStyle }: TemplateProps) {
  const getThemeBg = () => {
    if (theme === "cyber-dark") return "bg-[#09090e] text-slate-100";
    if (theme === "glassmorphic") return "bg-[#0f111a] text-slate-100";
    return "bg-slate-100 text-slate-900";
  };

  const getCardStyle = () => {
    if (theme === "light") return "bg-white border-slate-200 shadow-sm";
    if (theme === "glassmorphic") return "bg-white/5 border-white/10 backdrop-blur-md";
    return "bg-[#12121a] border-white/5";
  };

  return (
    <div className={`w-full min-h-[500px] p-6 rounded-2xl border ${theme === "light" ? "border-slate-200" : "border-white/5"} ${getThemeBg()}`}>
      {/* Top dashboard nav */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4 mb-6">
        <div>
          <h2 className="text-lg font-bold font-mono tracking-tight">Revenue OS Console</h2>
          <p className="text-[11px] opacity-50">Sagar Agent deployment statistics</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono bg-white/5 px-2.5 py-1 rounded border border-white/10 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[#c8ff00] rounded-full animate-pulse"></span> live-agent-prod
          </span>
          <button className="px-3 py-1 rounded bg-[#c8ff00] text-black font-mono text-[10px] font-bold">Deploy Agent</button>
        </div>
      </div>

      {/* Analytics cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[
          { label: "Active Revenue Generated", value: "$48,921.80", growth: "+18.2%", icon: <TrendingUp className="w-4 h-4 text-green-400" /> },
          { label: "Agent Success Rate", value: "99.96%", growth: "+0.04%", icon: <Shield className="w-4 h-4 text-blue-400" /> },
          { label: "Task Processing Power", value: "12,932 msps", growth: "-1.2%", icon: <Cpu className="w-4 h-4 text-purple-400" /> }
        ].map((stat, idx) => (
          <div key={idx} className={`p-4 rounded-xl border ${getCardStyle()}`}>
            <div className="flex items-center justify-between opacity-60 text-[10px] mb-2 font-mono uppercase tracking-wider">
              <span>{stat.label}</span>
              {stat.icon}
            </div>
            <div className="text-2xl font-bold tracking-tight mb-1">{stat.value}</div>
            <div className="text-[10px] font-mono flex items-center gap-1">
              <span className={stat.growth.startsWith("+") ? "text-green-400" : "text-red-400"}>{stat.growth}</span>
              <span className="opacity-45">since last cycle</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main visualization & table split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className={`p-4 rounded-xl border lg:col-span-2 ${getCardStyle()}`}>
          <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
            <span className="text-xs font-bold font-mono">Agent Performance Graph</span>
            <span className="text-[10px] font-mono opacity-50">Interval: 1m</span>
          </div>
          {/* Mock visual bar charts */}
          <div className="h-32 flex items-end gap-2.5 pt-4">
            {[45, 60, 50, 75, 90, 80, 95, 110, 85, 120, 130, 95, 115, 140].map((h, i) => (
              <div key={i} className="flex-1 group relative flex flex-col items-center">
                <div 
                  className="w-full bg-gradient-to-t from-purple-600 to-[#c8ff00] rounded-sm group-hover:opacity-80 transition-opacity" 
                  style={{ height: `${(h / 140) * 100}%` }}
                />
                <div className="absolute bottom-[-18px] text-[8px] font-mono opacity-30 group-hover:opacity-100">
                  {i + 1}h
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`p-4 rounded-xl border ${getCardStyle()}`}>
          <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
            <span className="text-xs font-bold font-mono">System Events</span>
            <span className="text-[10px] font-mono text-[#c8ff00]">Live feed</span>
          </div>
          <div className="space-y-3">
            {[
              { time: "10:56:12", msg: "Agent lead-validator-01 spawned", status: "success" },
              { time: "10:54:01", msg: "Stripe connection re-routed", status: "info" },
              { time: "10:51:59", msg: "Database sync complete (32ms)", status: "success" },
              { time: "10:48:32", msg: "Webhook threshold test critical", status: "warn" }
            ].map((evt, i) => (
              <div key={i} className="text-[10px] font-mono flex items-start gap-2">
                <span className="opacity-40">{evt.time}</span>
                <span className="opacity-80 flex-1 truncate">{evt.msg}</span>
                <span className={`w-1.5 h-1.5 rounded-full mt-1.5 ${evt.status === "success" ? "bg-green-400" : evt.status === "warn" ? "bg-yellow-500" : "bg-blue-400"}`}></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 3. SAAS APP CONSOLE PRESET (Settings & DB Console)
// ----------------------------------------------------
export function SaasAppPreset({ theme }: TemplateProps) {
  const [dbStatus, setDbStatus] = useState("Connected");
  const [agentsCount, setAgentsCount] = useState(4);

  const getThemeBg = () => {
    if (theme === "cyber-dark") return "bg-[#0b0c10] text-[#c5c6c7]";
    if (theme === "glassmorphic") return "bg-[#0a0f1d] text-slate-100";
    return "bg-slate-50 text-slate-900";
  };

  return (
    <div className={`w-full min-h-[500px] p-6 rounded-2xl border ${theme === "light" ? "border-slate-200" : "border-white/5"} ${getThemeBg()}`}>
      <div className="flex items-center gap-3 mb-6">
        <Database className="w-5 h-5 text-[#c8ff00]" />
        <div>
          <h2 className="text-base font-bold uppercase tracking-wider font-mono text-white">Database Control Room</h2>
          <p className="text-[10px] opacity-50">Direct data mutations & Agent settings</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left config column */}
        <div className="space-y-4 md:col-span-1 border-r border-white/5 pr-6">
          <h3 className="text-xs font-bold uppercase tracking-widest font-mono text-white">Engine Parameters</h3>
          
          <div className="space-y-2">
            <label className="text-[10px] font-mono block opacity-60">LLM System Model</label>
            <select className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-1.5 text-xs font-mono text-white">
              <option value="gemini-3.5-flash">Gemini 3.5 Flash</option>
              <option value="claude-3-5-sonnet">Claude 3.5 Sonnet</option>
              <option value="gpt-4o">GPT-4o Pro</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono block opacity-60">Agent Sandbox Mode</label>
            <div className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded border-white/10 accent-[#c8ff00]" />
              <span className="text-[11px] font-mono text-white">Isolation Mode (Protected)</span>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <label className="text-[10px] font-mono block opacity-60">Parallel Subagents Count: {agentsCount}</label>
            <input 
              type="range" 
              min="1" 
              max="12" 
              value={agentsCount} 
              onChange={(e) => setAgentsCount(Number(e.target.value))} 
              className="w-full accent-[#c8ff00]" 
            />
          </div>

          <button 
            onClick={() => setDbStatus(dbStatus === "Connected" ? "Disconnected" : "Connected")}
            className="w-full py-2 bg-white/5 border border-white/10 rounded text-xs font-mono font-bold text-white hover:bg-white/10 transition-colors"
          >
            Toggle DB Connection
          </button>
        </div>

        {/* Database records mock */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center justify-between bg-white/5 rounded-lg p-3 border border-white/5">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${dbStatus === "Connected" ? "bg-green-400" : "bg-red-500"}`}></span>
              <span className="text-xs font-mono font-bold">{dbStatus === "Connected" ? "PostgreSQL Pool Active" : "Pool Disconnected"}</span>
            </div>
            <span className="text-[9px] font-mono bg-white/10 px-2 py-0.5 rounded">AWS us-east-1</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-[10px]">
              <thead>
                <tr className="border-b border-white/10 opacity-55">
                  <th className="pb-2">Lead ID</th>
                  <th className="pb-2">Company Name</th>
                  <th className="pb-2">Valuation</th>
                  <th className="pb-2">Score</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { id: "L-902", name: "Sagar Corp LLC", val: "$12.4M", score: "96", state: "Paid" },
                  { id: "L-884", name: "Latino Logistics INC", val: "$4.1M", score: "89", state: "Warm" },
                  { id: "L-710", name: "El Ranchito Market", val: "$890K", score: "78", state: "Contacted" },
                  { id: "L-603", name: "Alfonso Builders", val: "$5.6M", score: "92", state: "Proposal" }
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5">
                    <td className="py-2.5 text-[#c8ff00] font-bold">{row.id}</td>
                    <td className="py-2.5 text-white">{row.name}</td>
                    <td className="py-2.5">{row.val}</td>
                    <td className="py-2.5 font-bold">{row.score}/100</td>
                    <td className="py-2.5">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${row.state === "Paid" ? "bg-green-500/20 text-green-400" : row.state === "Warm" ? "bg-yellow-500/20 text-yellow-400" : "bg-blue-500/20 text-blue-400"}`}>
                        {row.state}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 4. STARTUP PITCH PAGE PRESET (Bold Typography)
// ----------------------------------------------------
export function StartupPitchPreset({ theme }: TemplateProps) {
  const getThemeBg = () => {
    if (theme === "cyber-dark") return "bg-[#060606] text-white";
    if (theme === "glassmorphic") return "bg-[#08080c] text-slate-100";
    return "bg-white text-slate-900";
  };

  return (
    <div className={`w-full min-h-[500px] p-6 rounded-2xl border ${theme === "light" ? "border-slate-200" : "border-white/5"} ${getThemeBg()}`}>
      <div className="max-w-2xl mx-auto space-y-12 py-6">
        {/* Startup Pitch Hero */}
        <div className="space-y-4 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c8ff00]/10 border border-[#c8ff00]/20 text-[#c8ff00] text-[10px] font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-3 h-3" /> Pre-Seed Pitch Deck
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-none">
            DEEP TECH FOR THE <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-[#c8ff00] bg-clip-text text-transparent">AI FIRST ERA</span>
          </h2>
          <p className="text-xs sm:text-sm opacity-60 leading-relaxed max-w-lg mx-auto">
            Autonomous material simulation, biochemical mapping, and automated labs controlled entirely via Sagar Agentic OS.
          </p>
        </div>

        {/* Big metrics slider mock */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-white/10 py-6 text-center">
          <div>
            <div className="text-3xl font-black text-[#c8ff00]">$2.4M</div>
            <div className="text-[10px] font-mono uppercase opacity-50">Target Raise Amount</div>
          </div>
          <div>
            <div className="text-3xl font-black text-white">40%</div>
            <div className="text-[10px] font-mono uppercase opacity-50">Soft Committed</div>
          </div>
          <div>
            <div className="text-3xl font-black text-purple-400">12x</div>
            <div className="text-[10px] font-mono uppercase opacity-50">Sim Speed Multiplier</div>
          </div>
        </div>

        {/* Startup Pitch Narrative blocks */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest font-mono text-white text-center">The Problem & Our Paradigm</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[11px] leading-relaxed opacity-70">
            <p>
              Traditional materials science testing takes between 3 to 5 years. Lab technicians spend up to 75% of their working hours manually recording data, loading coordinates, and configuring hardware parameters.
            </p>
            <p>
              Our system runs autonomous simulation models concurrently in cloud sandboxes. We use lightweight deep-tech agents to automate code-generation pipelines, shortening research phases down to weeks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 5. LOCAL BUSINESS PRESET (Premium Services)
// ----------------------------------------------------
export function LocalBusinessPreset({ theme }: TemplateProps) {
  const [selectedService, setSelectedService] = useState("AI Integration Audit");
  const [submitted, setSubmitted] = useState(false);

  const getThemeBg = () => {
    if (theme === "cyber-dark") return "bg-[#0b0f19] text-white";
    if (theme === "glassmorphic") return "bg-[#0d1321] text-slate-100";
    return "bg-slate-50 text-slate-900";
  };

  return (
    <div className={`w-full min-h-[500px] p-6 rounded-2xl border ${theme === "light" ? "border-slate-200" : "border-white/5"} ${getThemeBg()}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Business Catalog */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="text-[#c8ff00] text-[10px] font-mono uppercase tracking-widest mb-1">Local Headquarters: Austin, TX</div>
            <h2 className="text-2xl font-black uppercase text-white tracking-tight">Sagar Premium Consulting</h2>
            <p className="text-xs opacity-60 mt-1 leading-normal">
              High-end visual development, performance tuning, and AI agent deployment for growth-focused Texas enterprises.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { name: "AI Integration Audit", price: "$1,500", duration: "1 day session", desc: "Complete code architecture review and AI action plan." },
              { name: "High-Performance Re-design", price: "$4,500", duration: "3 weeks execution", desc: "Refactoring layout using GSAP and edge server rendering." },
              { name: "Agent Sales Pipeline Setup", price: "$8,000", duration: "4 weeks deployment", desc: "Automate outbound messaging and lead capturing." }
            ].map((srv, idx) => (
              <div 
                key={idx} 
                onClick={() => setSelectedService(srv.name)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all ${selectedService === srv.name ? "bg-[#c8ff00]/10 border-[#c8ff00]" : "bg-white/5 border-white/5 hover:bg-white/10"}`}
              >
                <div className="flex items-center justify-between font-bold mb-1 text-xs">
                  <span className="text-white">{srv.name}</span>
                  <span className="text-[#c8ff00] font-mono">{srv.price}</span>
                </div>
                <p className="text-[10px] opacity-50 mb-2">{srv.desc}</p>
                <span className="text-[9px] font-mono bg-white/10 px-2 py-0.5 rounded">{srv.duration}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Local Booking Widget */}
        <div className="lg:col-span-5 bg-black/40 border border-white/10 rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-3">
            <Calendar className="w-4 h-4 text-[#c8ff00]" />
            <span className="text-xs font-bold font-mono text-white">Reserve Session</span>
          </div>

          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <Check className="w-8 h-8 text-[#c8ff00] mx-auto bg-[#c8ff00]/10 p-1.5 rounded-full" />
              <p className="text-xs font-bold text-white">Session Requested Successfully</p>
              <p className="text-[10px] opacity-60">We will reach out to schedule your session within 2 hours.</p>
              <button onClick={() => setSubmitted(false)} className="text-[9px] font-mono text-[#c8ff00] underline">Reset form</button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-3.5 text-[11px]">
              <div className="space-y-1">
                <label className="opacity-60 font-mono block">Selected Service</label>
                <input type="text" readOnly value={selectedService} className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white" />
              </div>
              <div className="space-y-1">
                <label className="opacity-60 font-mono block">Full Name</label>
                <input type="text" required placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:border-[#c8ff00] outline-none" />
              </div>
              <div className="space-y-1">
                <label className="opacity-60 font-mono block">Business Email</label>
                <input type="email" required placeholder="john@company.com" className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:border-[#c8ff00] outline-none" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-[#c8ff00] text-black font-mono font-bold text-xs uppercase tracking-wider rounded-lg transition-transform hover:scale-[1.02]">
                Book Consult Session
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 6. CINEMATIC PORTFOLIO PRESET (Horizontal Showcase)
// ----------------------------------------------------
export function CinematicPortfolioPreset({ theme }: TemplateProps) {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    { title: "Quantum Nexus", category: "WebGL / Three.js", year: "2026", desc: "A fully immersive 3D molecule structural visualizer for research centers.", color: "from-blue-600 to-indigo-800" },
    { title: "Lithium Flow", category: "GSAP / Video Sync", year: "2025", desc: "Scroll-linked battery cell degradation animations mapping structural changes.", color: "from-amber-500 to-orange-700" },
    { title: "Silicon Core", category: "Tailwind / Shaders", year: "2026", desc: "Interactive dark-mode developer pipeline builder for microchip startups.", color: "from-purple-600 to-pink-700" }
  ];

  const getThemeBg = () => {
    if (theme === "cyber-dark") return "bg-black text-white";
    if (theme === "glassmorphic") return "bg-[#040508] text-slate-100";
    return "bg-slate-900 text-white"; // default cinematic always dark
  };

  return (
    <div className={`w-full min-h-[500px] p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between ${getThemeBg()}`}>
      {/* Dynamic graphic backing */}
      <div className={`absolute inset-0 bg-gradient-to-tr ${projects[activeProject].color} opacity-15 blur-[120px] transition-all duration-700 pointer-events-none`} />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 z-10">
        <span className="font-mono text-xs font-black uppercase tracking-widest text-[#c8ff00]">Sagar Studio Portfolio</span>
        <span className="text-[10px] font-mono opacity-50">Jury Choice Awards 26</span>
      </div>

      {/* Interactive slider content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-8 z-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#c8ff00]">
            <span>{projects[activeProject].category}</span>
            <span>•</span>
            <span>{projects[activeProject].year}</span>
          </div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-white">
            {projects[activeProject].title}
          </h2>
          <p className="text-xs opacity-70 leading-relaxed max-w-sm">
            {projects[activeProject].desc}
          </p>
          <div className="pt-2">
            <button className="px-4 py-2 bg-white text-black font-mono text-[10px] font-bold uppercase rounded-full flex items-center gap-1.5 hover:bg-[#c8ff00] transition-colors">
              Explore Case Study <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Visual blocks */}
        <div className="flex flex-col gap-4">
          {projects.map((proj, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveProject(idx)}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 ${activeProject === idx ? "bg-white/15 border-[#c8ff00]/40 pl-6" : "bg-white/5 border-white/5 opacity-60 hover:opacity-100"}`}
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-white">{proj.title}</span>
                <span>0{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer statistics */}
      <div className="flex items-center justify-between border-t border-white/10 pt-4 z-10">
        <div className="flex items-center gap-4 text-[9px] font-mono opacity-50">
          <span>Scroll down to navigate</span>
          <span>•</span>
          <span>© 2026 Sagar Studio</span>
        </div>
        <div className="flex items-center gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className={`w-1.5 h-1.5 rounded-full ${activeProject === i ? "bg-[#c8ff00]" : "bg-white/20"}`}></span>
          ))}
        </div>
      </div>
    </div>
  );
}
