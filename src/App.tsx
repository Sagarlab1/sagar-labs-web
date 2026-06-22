import React, { useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { 
  ArrowRight, 
  Terminal
} from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AgentChat from "./components/AgentChat";
import ContactView from "./components/ContactView";
import VoidBackground from "./components/VoidBackground";
import DigitalLithiumDemo from "./components/DigitalLithiumDemo";
import PitchDeck from "./components/PitchDeck";
import SagarAnimationDashboard from "./components/SagarAnimationDashboard";
import PremiumEngineWorkspace from "./components/PremiumEngine";
import SagarRevenueOS from "./components/SagarRevenueOS";
import CardamomExperience from "./components/CardamomExperience";
import { Language } from "./types";
import { SERVICES_DATA, RESEARCH_PAPERS } from "./data";
import { NEWSLETTER_ARTICLES } from "./newsletterData";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [language, setLanguage] = useState<Language>("es");
  const [selectedArticleId, setSelectedArticleId] = useState<number | null>(null);
  
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });
    
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    
    gsap.to(".scroll-progress", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 0.3 }
    });

    const reveals = document.querySelectorAll(".heading-reveal__inner");
    reveals.forEach((el) => {
      gsap.to(el, {
        y: "0%",
        ease: "power4.out",
        duration: 1.5,
        scrollTrigger: { trigger: el, start: "top 90%" }
      });
    });

    // Custom mouse effect for cap-cards
    const capCards = document.querySelectorAll('.cap-card');
    const onMouseMove = (e: MouseEvent) => {
      capCards.forEach((card) => {
        const rect = (card as HTMLElement).getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        (card as HTMLElement).style.setProperty('--mx', `${x}px`);
        (card as HTMLElement).style.setProperty('--my', `${y}px`);
      });
    };
    window.addEventListener('mousemove', onMouseMove);

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#news-")) {
        const id = parseInt(hash.replace("#news-", ""), 10);
        if (!isNaN(id)) {
          setSelectedArticleId(id);
        }
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div className="relative w-full bg-[#060606] text-[#f0f0f0]">
      <VoidBackground />
      <div className="grain"></div>
      <div className="scroll-progress"></div>
      
      <Header language={language} setLanguage={setLanguage} />
      
      <main className="relative z-10">
        <section id="home" className="min-h-screen flex items-center justify-center px-6 relative pt-20">
          <div className="max-w-[1200px] w-full mx-auto text-center">
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-display font-bold leading-[0.9] uppercase tracking-tighter mix-blend-difference text-white">
              <span className="heading-reveal"><span className="heading-reveal__inner block text-[#c8ff00]">EXPONENTIAL</span></span><br/>
              <span className="heading-reveal"><span className="heading-reveal__inner block">ENGINEERING</span></span>
            </h1>
            <p className="mt-6 text-base md:text-xl text-white/70 max-w-2xl mx-auto font-body font-light">
              {language === "es" 
                ? "Construimos Agentes de IA que aceleran drásticamente la I+D en biotecnología y ciencia de materiales." 
                : "Building autonomous AI agents to dramatically accelerate R&D in biotechnology and material science."}
            </p>
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#simulator" className="hero__btn hero__btn--primary">
                {language === "es" ? "Iniciar Simulador" : "Launch Simulator"} <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#services" className="hero__btn hero__btn--ghost">
                {language === "es" ? "Métodos" : "Methods"}
              </a>
            </div>
          </div>
        </section>

        {/* SAGAR CAPITAL DIVISION */}
        <section id="capital" className="py-24 px-6 bg-black/40 border-y border-[#c8ff00]/10 relative overflow-hidden">
          {/* Background radial glows */}
          <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[60%] rounded-full bg-[#c8ff00]/5 blur-[140px] pointer-events-none" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[50%] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

          <div className="max-w-[1200px] mx-auto relative z-10">
            {/* Hero Header */}
            <div className="mb-16 text-center">
              <div className="section-tag justify-center"><span>Sagar Capital</span></div>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold uppercase mt-4 tracking-tighter leading-[0.95]">
                <span className="heading-reveal"><span className="heading-reveal__inner block text-white">Connecting Visionary</span></span>
                <span className="heading-reveal"><span className="heading-reveal__inner block text-[#c8ff00]">Projects with</span></span>
                <span className="heading-reveal"><span className="heading-reveal__inner block text-white">Strategic Capital</span></span>
              </h2>
              <p className="mt-6 text-sm md:text-base text-white/60 max-w-2xl mx-auto font-body leading-relaxed">
                {language === "es"
                  ? "Sagar Capital es una firma especializada en la identificación, estructuración y facilitación de oportunidades de inversión en sectores de alto impacto y crecimiento."
                  : "Sagar Capital is a firm specialized in identifying, structuring, and facilitating investment opportunities in high-impact, high-growth sectors."}
              </p>
            </div>

            {/* Network Partners Row */}
            <div className="mb-16 text-center">
              <p className="text-xs font-mono text-white/30 uppercase tracking-[0.3em] mb-6">
                {language === "es" ? "Trabajamos con" : "We work with"}
              </p>
              <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                {[
                  language === "es" ? "Desarrolladores" : "Developers",
                  language === "es" ? "Fondos de Inversión" : "Investment Funds",
                  "Family Offices",
                  language === "es" ? "Instituciones Financieras" : "Financial Institutions",
                  language === "es" ? "Socios Estratégicos" : "Strategic Partners",
                  language === "es" ? "Empresas" : "Enterprises"
                ].map((partner, idx) => (
                  <span key={idx} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[11px] font-mono text-white/70 hover:bg-[#c8ff00]/10 hover:border-[#c8ff00]/30 hover:text-[#c8ff00] transition-all duration-300 cursor-default">
                    {partner}
                  </span>
                ))}
              </div>
            </div>

            {/* Sector Verticals Bento Grid */}
            <div className="mb-16">
              <p className="text-xs font-mono text-white/30 uppercase tracking-[0.3em] mb-6 text-center">
                {language === "es" ? "Sectores de Alto Impacto" : "High-Impact Sectors"}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { icon: "\u{1F3D7}\u{FE0F}", label: language === "es" ? "Infraestructura" : "Infrastructure" },
                  { icon: "\u26A1", label: language === "es" ? "Energ\u00EDa y Transici\u00F3n Energ\u00E9tica" : "Energy & Transition" },
                  { icon: "\u{1F3E8}", label: "Real Estate & Hospitality" },
                  { icon: "\u{1F916}", label: language === "es" ? "Tecnolog\u00EDa e IA" : "Technology & AI" },
                  { icon: "\u2699\u{FE0F}", label: language === "es" ? "Manufactura Avanzada" : "Advanced Manufacturing" },
                  { icon: "\u{1F69B}", label: language === "es" ? "Log\u00EDstica e Industria" : "Logistics & Industry" },
                  { icon: "\u26CF\u{FE0F}", label: language === "es" ? "Miner\u00EDa y Recursos Estrat\u00E9gicos" : "Mining & Strategic Resources" },
                  { icon: "\u{1F33F}", label: language === "es" ? "Wellness y Desarrollo Sostenible" : "Wellness & Sustainability" }
                ].map((sector, idx) => (
                  <div key={idx} className="group p-5 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:bg-[#c8ff00]/5 hover:border-[#c8ff00]/20 transition-all duration-500 cursor-default">
                    <div className="text-2xl mb-3 group-hover:scale-110 transition-transform duration-300">{sector.icon}</div>
                    <div className="text-[11px] font-mono text-white/70 group-hover:text-[#c8ff00] transition-colors leading-snug">{sector.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Value Proposition Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
              <div className="p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:border-[#c8ff00]/20 transition-all duration-500 group">
                <div className="w-10 h-10 rounded-xl bg-[#c8ff00]/10 flex items-center justify-center mb-4 group-hover:bg-[#c8ff00]/20 transition-colors">
                  <span className="text-lg">{"\u{1F50D}"}</span>
                </div>
                <h3 className="text-sm font-display font-bold uppercase text-white mb-2">
                  {language === "es" ? "Inteligencia de Mercado" : "Market Intelligence"}
                </h3>
                <p className="text-[11px] text-white/50 leading-relaxed font-body">
                  {language === "es"
                    ? "Combinamos an\u00E1lisis estrat\u00E9gico, estructuraci\u00F3n financiera y acceso a una red global de inversionistas y socios corporativos."
                    : "We combine strategic analysis, financial structuring, and access to a global network of investors and corporate partners."}
                </p>
              </div>
              <div className="p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:border-purple-500/20 transition-all duration-500 group">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                  <span className="text-lg">{"\u{1F4CB}"}</span>
                </div>
                <h3 className="text-sm font-display font-bold uppercase text-white mb-2">
                  {language === "es" ? "Preparaci\u00F3n para Capital" : "Capital Readiness"}
                </h3>
                <p className="text-[11px] text-white/50 leading-relaxed font-body">
                  {language === "es"
                    ? "Ayudamos a los proyectos a prepararse para recibir capital mediante la validaci\u00F3n de oportunidades, elaboraci\u00F3n de materiales para inversionistas y generaci\u00F3n de conexiones estrat\u00E9gicas."
                    : "We help projects become investment-ready through opportunity validation, investor materials preparation, and strategic connection building."}
                </p>
              </div>
              <div className="p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:border-blue-500/20 transition-all duration-500 group">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                  <span className="text-lg">{"\u{1F310}"}</span>
                </div>
                <h3 className="text-sm font-display font-bold uppercase text-white mb-2">
                  {language === "es" ? "Ecosistema de Clase Mundial" : "World-Class Ecosystem"}
                </h3>
                <p className="text-[11px] text-white/50 leading-relaxed font-body">
                  {language === "es"
                    ? "Creemos que las grandes ideas necesitan m\u00E1s que financiamiento: necesitan el ecosistema adecuado para convertirse en empresas, activos y proyectos de clase mundial."
                    : "We believe great ideas need more than financing \u2014 they need the right ecosystem to become world-class enterprises, assets, and projects."}
                </p>
              </div>
            </div>

            {/* Mission Statement Block */}
            <div className="relative bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/[0.08] rounded-[28px] p-8 md:p-12 overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#c8ff00]/5 rounded-full blur-[80px] pointer-events-none" />
              <div className="relative z-10 max-w-3xl">
                <div className="text-[10px] font-mono text-[#c8ff00] uppercase tracking-[0.3em] mb-4">
                  {language === "es" ? "Nuestra Misi\u00F3n" : "Our Mission"}
                </div>
                <p className="text-base md:text-lg text-white/80 font-body leading-relaxed italic">
                  {language === "es"
                    ? "\"Conectar innovaci\u00F3n, capital y ejecuci\u00F3n para crear valor sostenible a largo plazo.\""
                    : "\"Connecting innovation, capital, and execution to create sustainable long-term value.\""}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href="#contact" className="hero__btn hero__btn--primary font-mono text-xs">
                    {language === "es" ? "Conectar con Nosotros" : "Connect with Us"} <ArrowRight className="h-4 w-4" />
                  </a>
                  <a href="#ventures" className="hero__btn hero__btn--ghost font-mono text-xs">
                    {language === "es" ? "Ver Oportunidades" : "View Opportunities"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SAGAR LITIO DIVISION */}
        <section id="litio" className="py-24 px-6 bg-black relative">
          <div className="max-w-[1200px] mx-auto">
            <div className="mb-12 text-center md:text-left">
              <div className="section-tag justify-center md:justify-start"><span>{language === "es" ? "Simulación Molecular" : "Sagar Litio"}</span></div>
              <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mt-4">
                <span className="heading-reveal"><span className="heading-reveal__inner block">Digital Lithium Twin</span></span>
              </h2>
            </div>
            <DigitalLithiumDemo language={language} />
          </div>
        </section>

        <section id="experiments" className="py-24 px-6 bg-black/50">
          <div className="max-w-[1200px] mx-auto">
            <div className="section-tag"><span>{language === "es" ? "Investigación y Laboratorio" : "Sagar Experiments"}</span></div>
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-12">
              <span className="heading-reveal"><span className="heading-reveal__inner block">Academic Preprints</span></span>
            </h2>
            <div className="flex flex-col gap-8 font-body">
              {RESEARCH_PAPERS.map((paper, idx) => (
                <div key={idx} className="border-t border-white/10 pt-8 grid grid-cols-1 md:grid-cols-12 gap-6 group">
                  <div className="md:col-span-3 font-mono text-xs text-white/40 space-y-1">
                    <div className="text-[#c8ff00] font-bold">{paper.tag}</div>
                    <div>{paper.date}</div>
                  </div>
                  <div className="md:col-span-9 space-y-3">
                    <h3 className="text-2xl font-display font-bold uppercase group-hover:text-[#c8ff00] transition-colors">
                      {language === "es" ? paper.titleEs : paper.titleEn}
                    </h3>
                    <p className="text-xs font-mono text-white/50 uppercase">{paper.authors}</p>
                    <p className="text-sm text-white/60 leading-relaxed mt-4">
                      {language === "es" ? paper.abstractEs : paper.abstractEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SAGAR ANIMATION DIVISION */}
        <section id="animation" className="py-24 px-6 bg-[#060606]">
          <div className="max-w-[1200px] mx-auto">
            <div className="mb-12 text-center md:text-left">
              <div className="section-tag justify-center md:justify-start">
                <span>{language === "es" ? "Estudio Cinematográfico" : "Sagar Animation"}</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mt-4">
                <span className="heading-reveal"><span className="heading-reveal__inner block text-white">Creative Engine</span></span>
              </h2>
            </div>
            <SagarAnimationDashboard language={language} />
          </div>
        </section>

        {/* SAGAR VENTURES DIVISION */}
        <section id="ventures" className="py-24 px-6 bg-black">
          <div className="max-w-[1200px] mx-auto">
            <div className="mb-12 text-center md:text-left">
              <div className="section-tag justify-center md:justify-start">
                <span>{language === "es" ? "Incubación de Negocios" : "Sagar Ventures"}</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mt-4">
                <span className="heading-reveal"><span className="heading-reveal__inner block text-[#c8ff00]">Opportunity Radar</span></span>
              </h2>
            </div>
            <SagarRevenueOS language={language} />
          </div>
        </section>

        {/* DESARROLLO WEB DIVISION */}
        <section id="desarrollo-web" className="py-24 px-6 bg-[#060606] border-y border-[#c8ff00]/10">
          <div className="max-w-[1200px] mx-auto">
            <div className="mb-12 text-center md:text-left">
              <div className="section-tag justify-center md:justify-start">
                <span>{language === "es" ? "Desarrollo Web Premium" : "Web Development"}</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mt-4">
                <span className="heading-reveal"><span className="heading-reveal__inner block text-[#c8ff00]">Premium Web Engine</span></span>
              </h2>
            </div>
            <PremiumEngineWorkspace language={language} />
          </div>
        </section>

        {/* SAGAR ANIMATION STUDIO PREVIEW */}
        <section id="cinematic-preview" className="py-24 px-6 bg-black border-y border-[#c8ff00]/10">
          <div className="max-w-[1000px] mx-auto text-center">
            <div className="section-tag justify-center">
              <span>{language === "es" ? "Estudio de Animación" : "Sagar Animation"}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold uppercase mt-4 mb-4">
              {language === "es" ? "El Oráculo Cuántico" : "The Quantum Oracle"}
            </h2>
            <p className="text-white/50 text-sm font-body max-w-xl mx-auto mb-10">
              {language === "es"
                ? "Disfruta de la producción cinematográfica de 90 segundos generada por el pipeline de directores de Sagar Animation OS. Optimizado para su reproducción en iPhone y web."
                : "Experience the 90-second cinematic production created by the Sagar Animation OS pipeline. Fully optimized for iPhone and web playback."}
            </p>
            <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black max-w-4xl mx-auto group">
              <video 
                src="/ai_god_edge.mp4" 
                controls 
                playsInline
                className="w-full h-full object-cover"
                poster="/ai_searching.png"
              />
            </div>
            <div className="mt-8 flex justify-center gap-4">
              <a 
                href="/ai_god_edge.mp4" 
                download="El_Oraculo_Cuantico.mp4"
                className="hero__btn hero__btn--primary font-mono text-xs"
              >
                {language === "es" ? "Descargar Video (iPhone / MP4)" : "Download Video (iPhone / MP4)"}
              </a>
            </div>
          </div>
        </section>

        <section id="simulator" className="py-24 px-6">
          <div className="max-w-[1200px] mx-auto">
            <div className="section-tag justify-center"><span>{language === "es" ? "Interfaz Cognitiva" : "Cognitive Interface"}</span></div>
            <h2 className="text-3xl md:text-5xl font-display font-bold uppercase text-center mb-4">
              {language === "es" ? "Simulador Multi-Agente" : "Multi-Agent Simulator"}
            </h2>
            <p className="text-center text-white/50 text-sm font-body max-w-2xl mx-auto mb-12">
              {language === "es" 
                ? "Entre en comunicación conceptual directa con nuestros canales analíticos." 
                : "Query our domain-specific brain channels simultaneously."}
            </p>
            <div className="bg-black/80 border border-white/10 rounded-[32px] p-2 backdrop-blur-md">
              <AgentChat language={language} />
            </div>
          </div>
        </section>




        {/* Cardamom Jeton-style interactive scroll showcase */}
        <section id="cardamomo" className="relative">
          <CardamomExperience />
        </section>

        <section id="contact" className="py-32 px-6">
          <div className="max-w-[1200px] mx-auto text-center flex flex-col items-center">
            <h2 className="text-5xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-none mb-8">
              <span className="heading-reveal"><span className="heading-reveal__inner block">INITIATE</span></span><br/>
              <span className="heading-reveal"><span className="heading-reveal__inner block">CONTACT</span></span>
            </h2>
            <div className="w-full max-w-3xl text-left mt-8">
              <ContactView language={language} />
            </div>
          </div>
        </section>
      </main>

      <Footer language={language} />

      {/* Modal de Lectura de Artículos */}
      {selectedArticleId !== null && (() => {
        const article = NEWSLETTER_ARTICLES.find(a => a.id === selectedArticleId);
        if (!article) return null;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="bg-[#0b0f19] border border-gray-800 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl">
              <button 
                onClick={() => {
                  setSelectedArticleId(null);
                  window.location.hash = "";
                }} 
                className="absolute top-4 right-4 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 w-8 h-8 flex items-center justify-center rounded-full transition-colors"
              >
                ✕
              </button>
              <div className="text-[10px] font-mono tracking-widest text-[#00F0FF] uppercase mb-2">
                {article.category}
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold uppercase text-white mb-4 leading-tight">
                {article.title}
              </h2>
              <div className="text-xs text-white/40 mb-6 font-mono">
                {article.badge} • Sagar Intelligence Feed
              </div>
              <div className="text-sm sm:text-base text-white/80 leading-relaxed font-body whitespace-pre-line mb-6">
                {article.fullBody}
              </div>
              <div className="bg-[#121824] border border-gray-800 rounded-xl p-4 mb-6">
                <div className="text-xs font-bold text-[#c8ff00] mb-1">
                  {language === "es" ? "Recomendación estratégica:" : "Strategic action:"}
                </div>
                <div className="text-xs text-white/75 leading-normal">
                  {article.action}
                </div>
              </div>
              <div className="flex gap-4">
                <a 
                  href={article.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-[#c8ff00] text-black text-xs font-mono font-bold px-6 py-3 rounded-full hover:bg-white transition-colors"
                >
                  {language === "es" ? "Ir al Anuncio Original" : "Visit Original Announcement"}
                </a>
                <button 
                  onClick={() => {
                    setSelectedArticleId(null);
                    window.location.hash = "";
                  }} 
                  className="bg-white/5 text-white text-xs font-mono font-bold px-6 py-3 rounded-full hover:bg-white/10 transition-colors"
                >
                  {language === "es" ? "Cerrar" : "Close"}
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
