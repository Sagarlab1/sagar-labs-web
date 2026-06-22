import React, { useState, useEffect } from "react";
import { Globe, Phone, Beaker, Layers, BrainCircuit, MessageSquare, Menu, X, Sparkles } from "lucide-react";
import { Language } from "../types";
import SagarLogo from "./SagarLogo";

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export default function Header({ language, setLanguage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tabs = [
    { id: "home", labelEs: "Inicio", labelEn: "Home", icon: Layers },
    { id: "capital", labelEs: "Sagar Capital", labelEn: "Sagar Capital", icon: Layers, badge: "VC" },
    { id: "litio", labelEs: "Sagar Litio", labelEn: "Sagar Litio", icon: Beaker, badge: "Twin" },
    { id: "animation", labelEs: "Sagar Animation", labelEn: "Sagar Animation", icon: Sparkles, badge: "Studio" },
    { id: "ventures", labelEs: "Sagar Ventures", labelEn: "Sagar Ventures", icon: BrainCircuit, badge: "Radar" },
    { id: "experiments", labelEs: "Sagar Experiments", labelEn: "Sagar Experiments", icon: BrainCircuit, badge: "Labs" },
    { id: "desarrollo-web", labelEs: "Desarrollo Web", labelEn: "Web Dev", icon: Sparkles, badge: "Engine" },
    { id: "cardamomo", labelEs: "Cardamomo", labelEn: "Cardamom", icon: Sparkles, badge: "Sensory" },
    { id: "contact", labelEs: "Contacto", labelEn: "Contact", icon: MessageSquare, badge: "Hotline" }
  ];

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-400 ${scrolled ? 'bg-black/60 backdrop-blur-md border-b border-[#c8ff00]/10 py-2' : 'bg-transparent py-4'}`}>
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6">
        
        {/* Brand Logo left */}
        <div 
          onClick={() => handleScrollTo("home")}
          className="flex cursor-pointer items-center space-x-3 select-none group"
        >
          <img src="/logo.png" alt="Sagar Labs" className="h-9 w-auto object-contain transition-transform duration-500 group-hover:scale-105 rounded-lg mix-blend-screen" />
          <div className="flex flex-col">
            <span className="text-xl font-bold text-white tracking-widest uppercase font-display hidden sm:block">Sagar Labs</span>
          </div>
        </div>

        {/* Links (Desktop) */}
        <nav className="hidden lg:flex items-center space-x-6 font-mono text-xs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleScrollTo(tab.id)}
              className="flex items-center space-x-1.5 text-white/70 hover:text-[#c8ff00] transition-colors uppercase tracking-widest cursor-pointer"
            >
              <span>{language === "es" ? tab.labelEs : tab.labelEn}</span>
              {tab.badge && (
                <span className="rounded-sm px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider bg-[#c8ff00]/10 text-[#c8ff00] border border-[#c8ff00]/20">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Action controls */}
        <div className="flex items-center space-x-3">
          
          <button
            onClick={() => setLanguage(language === "es" ? "en" : "es")}
            className="flex items-center space-x-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[10px] font-semibold text-white/80 hover:border-[#c8ff00]/30 hover:text-[#c8ff00] transition-all duration-300 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5" />
            <span className="uppercase font-mono tracking-wider">
              {language === "es" ? "EN" : "ES"}
            </span>
          </button>

          <button
            onClick={() => handleScrollTo("simulator")}
            className="hidden sm:flex items-center justify-center px-5 py-2 cursor-pointer bg-[#c8ff00] text-black rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(200,255,0,0.3)] font-mono text-[10px] tracking-widest uppercase font-bold"
          >
            {language === "es" ? "SIMULAR" : "INITIALIZE"}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md text-white/80 hover:text-[#c8ff00] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full border-t border-white/10 bg-black/95 backdrop-blur-xl">
          <div className="px-6 py-8 space-y-4">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleScrollTo(tab.id)}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl border border-white/5 bg-white/5 text-xs font-mono uppercase tracking-widest text-left text-white/80 hover:text-[#c8ff00] hover:border-[#c8ff00]/30 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <TabIcon className="h-4 w-4" />
                    <span>{language === "es" ? tab.labelEs : tab.labelEn}</span>
                  </div>
                  {tab.badge && (
                    <span className="bg-[#c8ff00]/10 text-[#c8ff00] border border-[#c8ff00]/20 rounded-md px-2 py-0.5 text-[8px] font-bold">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
