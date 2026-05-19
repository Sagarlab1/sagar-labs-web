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
import { Language } from "./types";
import { SERVICES_DATA, RESEARCH_PAPERS } from "./data";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  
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
            <p className="mt-8 text-sm md:text-base text-white/50 max-w-2xl mx-auto font-body uppercase tracking-[0.2em]">
              {language === "es" ? "Diseño físico y conexión computacional." : "Physical boundary engineering."}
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

        <section className="py-32 px-6">
          <div className="max-w-[800px] mx-auto text-center space-y-8">
            <div className="section-tag justify-center">
              <Terminal className="h-4 w-4" />
              <span>{language === "es" ? "Axioma Tecnológico" : "Axiomatic Core Directive"}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-medium leading-tight">
              {language === "es" 
                ? "Eliminar la fricción molecular y resolver contradicciones a niveles límite." 
                : "Dissolve structural physical contradictions at fundamental scale-factor limits."
              }
            </h2>
            <p className="text-white/50 font-body text-sm leading-relaxed max-w-2xl mx-auto">
              {language === "es"
                ? "No participamos de ajustes iterativos cosméticos. Sagar Labs utiliza marcos lógicos rigurosos sobre termodinámica química y conectividad neuronal."
                : "We do not deal in step-by-step optimization increments. Sagar Labs leverages rigorous chemical thermodynamics and systems logic."}
            </p>
          </div>
        </section>

        <section id="services" className="py-24 px-6">
          <div className="max-w-[1200px] mx-auto">
            <div className="section-tag"><span>{language === "es" ? "Campos de Operación" : "Sagar Specialties"}</span></div>
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-12">
              <span className="heading-reveal"><span className="heading-reveal__inner block">Blueprint Milestones</span></span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 cap__grid">
              {SERVICES_DATA.map((srv, idx) => (
                <div key={idx} className="cap-card">
                  <h3 className="text-2xl font-display font-bold uppercase mb-4 text-white">
                    {language === "es" ? srv.titleEs : srv.titleEn}
                  </h3>
                  <p className="text-sm text-white/50 font-body mb-6">
                    {language === "es" ? srv.descEs : srv.descEn}
                  </p>
                  <ul className="space-y-3 mt-4">
                    {(language === "es" ? srv.featuresEs : srv.featuresEn).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center text-xs text-white/70 font-mono">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff00] mr-3" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="research" className="py-24 px-6 bg-black/50">
          <div className="max-w-[1200px] mx-auto">
            <div className="section-tag"><span>{language === "es" ? "Investigación Activa" : "Active Research"}</span></div>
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
    </div>
  );
}
