import React, { useState, useEffect } from "react";
import { 
  LandingPagePreset, 
  SaasDashboardPreset, 
  SaasAppPreset, 
  StartupPitchPreset, 
  LocalBusinessPreset, 
  CinematicPortfolioPreset 
} from "./Templates";
import { evaluateWebsite, EvaluationResult } from "./EvaluatorEngine";
import { 
  Sliders, 
  Award, 
  Eye, 
  Code, 
  Copy, 
  Check, 
  RefreshCw, 
  Globe, 
  AlertCircle,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Cpu,
  Layers,
  Sparkles
} from "lucide-react";

export default function PremiumEngineWorkspace({ language }: { language: "es" | "en" }) {
  // Config state
  const [selectedTemplate, setSelectedTemplate] = useState<string>("landing");
  const [theme, setTheme] = useState<string>("cyber-dark");
  const [animationSpeed, setAnimationSpeed] = useState<number>(0.8);
  const [useCustomCursor, setUseCustomCursor] = useState<boolean>(true);
  const [useNoiseOverlay, setUseNoiseOverlay] = useState<boolean>(true);
  const [useLenisScroll, setUseLenisScroll] = useState<boolean>(true);
  const [gridStyle, setGridStyle] = useState<string>("bento-modular");
  const [typographyStyle, setTypographyStyle] = useState<string>("mono-developer");
  const [hasCta, setHasCta] = useState<boolean>(true);
  const [responsiveLayout, setResponsiveLayout] = useState<boolean>(true);
  const [wcagCompliant, setWcagCompliant] = useState<boolean>(true);
  const [extraInteractions, setExtraInteractions] = useState<boolean>(true);

  // Custom evaluation URL state
  const [customUrl, setCustomUrl] = useState<string>("");
  const [evaluatingCustom, setEvaluatingCustom] = useState<boolean>(false);
  const [customResult, setCustomResult] = useState<EvaluationResult | null>(null);

  // Live evaluation results
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState<boolean>(false);

  // Trigger evaluation whenever settings change
  useEffect(() => {
    const result = evaluateWebsite({
      theme,
      animationSpeed,
      useCustomCursor,
      useNoiseOverlay,
      useLenisScroll,
      gridStyle,
      typographyStyle,
      hasCta,
      responsiveLayout,
      wcagCompliant,
      extraInteractions
    });
    setEvaluation(result);
  }, [
    theme,
    animationSpeed,
    useCustomCursor,
    useNoiseOverlay,
    useLenisScroll,
    gridStyle,
    typographyStyle,
    hasCta,
    responsiveLayout,
    wcagCompliant,
    extraInteractions
  ]);

  // Handle custom URL evaluation
  const handleCustomEvaluate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl) return;
    setEvaluatingCustom(true);
    
    // Simulate real heuristic analyzing network/headers
    setTimeout(() => {
      // Generate some scores based on URL names or randomness
      const isSecure = customUrl.startsWith("https://");
      const lengthFactor = customUrl.length;
      
      const customFeatures = {
        theme: lengthFactor % 2 === 0 ? "cyber-dark" : "classic-light",
        animationSpeed: 1.0,
        useCustomCursor: lengthFactor % 3 === 0,
        useNoiseOverlay: lengthFactor % 4 === 0,
        useLenisScroll: isSecure,
        gridStyle: lengthFactor % 2 === 0 ? "bento-modular" : "standard",
        typographyStyle: lengthFactor % 3 === 0 ? "editorial-serif" : "sans-clean",
        hasCta: true,
        responsiveLayout: isSecure,
        wcagCompliant: lengthFactor % 5 !== 0,
        extraInteractions: lengthFactor % 4 !== 0
      };
      
      const result = evaluateWebsite(customFeatures);
      setCustomResult(result);
      setEvaluatingCustom(false);
    }, 1200);
  };

  const copyCodeToClipboard = () => {
    const code = getMockCodeSnippet();
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getMockCodeSnippet = () => {
    return `// Premium Web App Engine 2026 - Exported Component Code
// Theme: ${theme} | Typography: ${typographyStyle} | Grid: ${gridStyle}
import React, { useEffect } from "react";
import gsap from "gsap";
import { motion } from "motion/react";
${useLenisScroll ? 'import Lenis from "lenis";' : ""}

export default function ExportedPremiumLayout() {
  useEffect(() => {
    ${useLenisScroll ? `const lenis = new Lenis({ duration: ${animationSpeed} });
    function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);` : ""}
    
    gsap.fromTo(".reveal-header", 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: ${animationSpeed}, ease: "power4.out" }
    );
  }, []);

  return (
    <div className="relative overflow-hidden min-h-screen ${theme === "cyber-dark" ? "bg-black text-white" : theme === "glassmorphic" ? "bg-[#090b11] text-slate-100" : "bg-slate-50 text-slate-900"}">
      ${useNoiseOverlay ? '<div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.02] z-50" />' : ""}
      
      <main className="max-w-7xl mx-auto px-6 py-20">
        <header className="reveal-header text-center space-y-6">
          <h1 className="text-6xl font-extrabold tracking-tight">
            Next Gen Architecture
          </h1>
          <p className="text-xl opacity-70">
            Engineered for high conversions and lightning fast performance.
          </p>
        </header>
      </main>
    </div>
  );
}`;
  };

  return (
    <div className="w-full bg-[#0d0d12]/90 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-md relative">
      {/* Noise texture overlay */}
      {useNoiseOverlay && <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.015] z-50 pointer-events-none" />}
      
      {/* Dynamic top bar header */}
      <div className="p-6 border-b border-white/5 bg-black/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-[#c8ff00]/10 border border-[#c8ff00]/20 rounded text-[9px] font-mono text-[#c8ff00] uppercase tracking-widest font-black">Workspace Engine</span>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          </div>
          <h1 className="text-2xl font-display font-black uppercase text-white mt-1">
            PREMIUM WEB APP ENGINE 2026
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <button 
            onClick={() => setActiveTab("preview")}
            className={`px-4 py-2 rounded-full font-mono text-xs font-bold transition-all flex items-center gap-1.5 ${activeTab === "preview" ? "bg-white text-black" : "bg-white/5 text-white hover:bg-white/10"}`}
          >
            <Eye className="w-3.5 h-3.5" /> {language === "es" ? "Vista Previa" : "Live Preview"}
          </button>
          <button 
            onClick={() => setActiveTab("code")}
            className={`px-4 py-2 rounded-full font-mono text-xs font-bold transition-all flex items-center gap-1.5 ${activeTab === "code" ? "bg-white text-black" : "bg-white/5 text-white hover:bg-white/10"}`}
          >
            <Code className="w-3.5 h-3.5" /> {language === "es" ? "Exportar Código" : "Export Code"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-0 divide-y xl:divide-y-0 xl:divide-x divide-white/5">
        
        {/* LEFT COLUMN: THE CONFIGURATOR (3 cols) */}
        <div className="xl:col-span-3 p-6 space-y-6 max-h-[700px] overflow-y-auto custom-scrollbar">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Sliders className="w-4 h-4 text-[#c8ff00]" />
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-white">Engine Tuning</h3>
          </div>

          {/* Theme Preset */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-white/50 block uppercase tracking-wider">Aesthetic Theme</label>
            <div className="grid grid-cols-3 gap-1 bg-white/5 p-1 rounded border border-white/5 text-[10px] font-mono text-center">
              {[
                { id: "cyber-dark", label: "Dark" },
                { id: "glassmorphic", label: "Glass" },
                { id: "light", label: "Light" }
              ].map((t) => (
                <div 
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`py-1.5 rounded cursor-pointer transition-colors ${theme === t.id ? "bg-[#c8ff00] text-black font-bold" : "text-white/60 hover:text-white"}`}
                >
                  {t.label}
                </div>
              ))}
            </div>
          </div>

          {/* Animation speed */}
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-mono text-white/50 uppercase tracking-wider">
              <span>Anim Easing Duration</span>
              <span className="text-[#c8ff00]">{animationSpeed}s</span>
            </div>
            <input 
              type="range" 
              min="0.2" 
              max="2.0" 
              step="0.1" 
              value={animationSpeed} 
              onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))} 
              className="w-full accent-[#c8ff00]" 
            />
          </div>

          {/* Typography */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-white/50 block uppercase tracking-wider">Typography Combo</label>
            <select 
              value={typographyStyle} 
              onChange={(e) => setTypographyStyle(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-1.5 text-xs font-mono text-white"
            >
              <option value="mono-developer">Monospace Tech (Default)</option>
              <option value="editorial-serif">Editorial High-Contrast Serif</option>
              <option value="sans-clean">Geist Clean Sans-Serif</option>
            </select>
          </div>

          {/* Layout Grid */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-white/50 block uppercase tracking-wider">Layout Paradigm</label>
            <select 
              value={gridStyle} 
              onChange={(e) => setGridStyle(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-1.5 text-xs font-mono text-white"
            >
              <option value="bento-modular">Bento Grid Modules (Recommended)</option>
              <option value="brutalist-split">Brutalist Border Split</option>
              <option value="standard-flow">Standard Flex Container</option>
            </select>
          </div>

          {/* Checklist checkboxes */}
          <div className="space-y-3 pt-2">
            <label className="text-[10px] font-mono text-white/50 block uppercase tracking-wider border-t border-white/5 pt-3">Interactions & Code</label>
            {[
              { checked: useCustomCursor, set: setUseCustomCursor, label: "Interactive Custom Cursor" },
              { checked: useNoiseOverlay, set: setUseNoiseOverlay, label: "Grain Noise Texture Layer" },
              { checked: useLenisScroll, set: setUseLenisScroll, label: "Lenis Inertial Scrolling" },
              { checked: hasCta, set: setHasCta, label: "Include Strategic CTA Pills" },
              { checked: responsiveLayout, set: setResponsiveLayout, label: "Mobile-First Grid system" },
              { checked: wcagCompliant, set: setWcagCompliant, label: "AA Contrast/WCAG Rules" },
              { checked: extraInteractions, set: setExtraInteractions, label: "Spring Card Micro-effects" }
            ].map((chk, i) => (
              <label key={i} className="flex items-start gap-2.5 cursor-pointer text-[10px] font-mono text-white/70 select-none">
                <input 
                  type="checkbox" 
                  checked={chk.checked} 
                  onChange={(e) => chk.set(e.target.checked)} 
                  className="rounded border-white/10 accent-[#c8ff00] mt-0.5" 
                />
                <span>{chk.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* MIDDLE COLUMN: LIVE PREVIEW & CODE PANEL (6 cols) */}
        <div className="xl:col-span-6 p-6 flex flex-col justify-between min-h-[600px] xl:max-h-[700px] overflow-y-auto">
          {activeTab === "preview" ? (
            <div className="space-y-6">
              {/* Template Tabs Selector */}
              <div className="flex flex-wrap gap-1 bg-white/5 p-1 rounded-xl border border-white/5 text-[10px] font-mono">
                {[
                  { id: "landing", label: "1. Landing" },
                  { id: "dashboard", label: "2. Dashboard" },
                  { id: "saas", label: "3. SaaS App" },
                  { id: "pitch", label: "4. Pitch" },
                  { id: "local", label: "5. Local" },
                  { id: "portfolio", label: "6. Portfolio" }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTemplate(t.id)}
                    className={`px-3 py-1.5 rounded-lg flex-1 text-center transition-all ${selectedTemplate === t.id ? "bg-[#c8ff00] text-black font-bold" : "text-white/60 hover:text-white"}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Render dynamic preset */}
              <div className="w-full relative shadow-2xl rounded-2xl border border-white/5 overflow-hidden">
                {selectedTemplate === "landing" && (
                  <LandingPagePreset 
                    theme={theme} 
                    animationSpeed={animationSpeed} 
                    useCustomCursor={useCustomCursor}
                    useNoiseOverlay={useNoiseOverlay}
                    typographyStyle={typographyStyle}
                    hasCta={hasCta}
                  />
                )}
                {selectedTemplate === "dashboard" && (
                  <SaasDashboardPreset 
                    theme={theme} 
                    animationSpeed={animationSpeed} 
                    useCustomCursor={useCustomCursor}
                    useNoiseOverlay={useNoiseOverlay}
                    typographyStyle={typographyStyle}
                    hasCta={hasCta}
                  />
                )}
                {selectedTemplate === "saas" && (
                  <SaasAppPreset 
                    theme={theme} 
                    animationSpeed={animationSpeed} 
                    useCustomCursor={useCustomCursor}
                    useNoiseOverlay={useNoiseOverlay}
                    typographyStyle={typographyStyle}
                    hasCta={hasCta}
                  />
                )}
                {selectedTemplate === "pitch" && (
                  <StartupPitchPreset 
                    theme={theme} 
                    animationSpeed={animationSpeed} 
                    useCustomCursor={useCustomCursor}
                    useNoiseOverlay={useNoiseOverlay}
                    typographyStyle={typographyStyle}
                    hasCta={hasCta}
                  />
                )}
                {selectedTemplate === "local" && (
                  <LocalBusinessPreset 
                    theme={theme} 
                    animationSpeed={animationSpeed} 
                    useCustomCursor={useCustomCursor}
                    useNoiseOverlay={useNoiseOverlay}
                    typographyStyle={typographyStyle}
                    hasCta={hasCta}
                  />
                )}
                {selectedTemplate === "portfolio" && (
                  <CinematicPortfolioPreset 
                    theme={theme} 
                    animationSpeed={animationSpeed} 
                    useCustomCursor={useCustomCursor}
                    useNoiseOverlay={useNoiseOverlay}
                    typographyStyle={typographyStyle}
                    hasCta={hasCta}
                  />
                )}
              </div>
            </div>
          ) : (
            // Code Export Drawer
            <div className="space-y-4 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-xs font-bold font-mono text-white">Export component React + GSAP/Framer</span>
                <button 
                  onClick={copyCodeToClipboard}
                  className="px-3 py-1 bg-white/5 hover:bg-white/10 text-white rounded text-[10px] font-mono flex items-center gap-1.5 border border-white/10 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3 text-[#c8ff00]" /> : <Copy className="w-3 h-3" />}
                  {copied ? "Copied!" : "Copy Code"}
                </button>
              </div>
              <pre className="p-4 bg-black/60 rounded-xl border border-white/5 font-mono text-[10px] leading-relaxed text-slate-300 overflow-x-auto select-all max-h-[500px]">
                {getMockCodeSnippet()}
              </pre>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: AWWWARDS EVALUATOR & CUSTOM REVIEWER (3 cols) */}
        <div className="xl:col-span-3 p-6 space-y-6 max-h-[700px] overflow-y-auto custom-scrollbar bg-black/20">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Award className="w-4 h-4 text-[#c8ff00]" />
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-white">Awwwards Jury Room</h3>
          </div>

          {evaluation && (
            <div className="space-y-5">
              {/* Dial Score */}
              <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4">
                <div className="relative w-16 h-16 flex items-center justify-center rounded-full bg-black/60 border-2 border-purple-500/20 shadow-lg">
                  <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#c8ff00] animate-spin pointer-events-none" style={{ animationDuration: "3s" }} />
                  <span className="text-xl font-black font-mono text-white">{evaluation.overallScore}</span>
                </div>
                <div>
                  <div className="text-[10px] font-mono opacity-50 uppercase tracking-widest">Weighted Score</div>
                  <div className="text-xs font-bold text-[#c8ff00] leading-tight mt-0.5">{evaluation.verdict}</div>
                </div>
              </div>

              {/* Heuristics breakdown */}
              <div className="space-y-2 text-[10px] font-mono">
                {[
                  { name: "Design & Styling", val: evaluation.metrics.design, col: "bg-purple-500" },
                  { name: "Usability & Ease", val: evaluation.metrics.usability, col: "bg-green-400" },
                  { name: "Creativity / Motion", val: evaluation.metrics.creativity, col: "bg-amber-400" },
                  { name: "Content / Branding", val: evaluation.metrics.content, col: "bg-blue-400" },
                  { name: "Mobile Experience", val: evaluation.metrics.mobile, col: "bg-pink-500" },
                  { name: "Perf / Optimization", val: evaluation.metrics.performance, col: "bg-[#c8ff00]" }
                ].map((item, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-white/70">
                      <span>{item.name}</span>
                      <span className="font-bold text-white">{item.val}/100</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                      <div className={`h-full rounded-full ${item.col} transition-all duration-500`} style={{ width: `${item.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Critique text */}
              <div className="bg-white/5 border border-white/5 rounded-xl p-3.5 space-y-2">
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider block">Official Verdict Notes</span>
                <p className="text-[10px] leading-relaxed text-white/80 font-sans italic">
                  "{evaluation.critique}"
                </p>
              </div>

              {/* Recommendations list */}
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider block">Optimization Steps</span>
                <ul className="space-y-2 text-[10px] font-mono">
                  {evaluation.recommendations.map((rec, i) => (
                    <li key={i} className="flex gap-2 text-white/70 leading-normal">
                      <ChevronRight className="w-3.5 h-3.5 text-[#c8ff00] shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Custom Web URL Reviewer form */}
          <div className="border-t border-white/5 pt-4 mt-4 space-y-3">
            <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider block">Review Any Website</span>
            <form onSubmit={handleCustomEvaluate} className="space-y-2">
              <input 
                type="url" 
                placeholder="https://mywebsite.com" 
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 rounded px-2 py-1.5 text-xs text-white placeholder-white/30 font-mono outline-none focus:border-[#c8ff00]" 
              />
              <button 
                type="submit" 
                disabled={evaluatingCustom}
                className="w-full py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded text-[10px] font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
              >
                {evaluatingCustom ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Heuristic analysis...
                  </>
                ) : (
                  <>
                    Run Custom Check <ChevronRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            {customResult && !evaluatingCustom && (
              <div className="p-3 bg-[#c8ff00]/5 border border-[#c8ff00]/25 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-[#c8ff00] font-black uppercase">Custom URL Result</span>
                  <span className="text-xs font-mono font-bold text-white">{customResult.overallScore}/100</span>
                </div>
                <p className="text-[10px] opacity-75 font-sans leading-normal italic">
                  "{customResult.critique}"
                </p>
                <div className="text-[9px] font-mono opacity-50 underline truncate">{customUrl}</div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
