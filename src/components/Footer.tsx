import { Language } from "../types";
import { ShieldCheck, HelpCircle, ArrowRight } from "lucide-react";
import SagarLogo from "./SagarLogo";

interface FooterProps {
  language: Language;
}

export default function Footer({ language }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/5 bg-[#060606] py-16 px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img src="/logo.png" alt="Sagar Labs" className="w-10 h-auto object-contain mix-blend-screen rounded-lg" />
              <span className="font-display text-lg font-bold tracking-[0.1em] text-white uppercase">Sagar Labs</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs font-body">
              {language === "es" 
                ? "Sistemas a escala exponencial, modelaje neurocomputacional, electroquímica molecular del litio y cimientos estructurales para el siglo XXI." 
                : "Exponential systems, neurocomputational modeling, electro-molecular battery physics, and next-generation planetary infrastructure planning."
              }
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest text-white mb-4 font-mono uppercase">
              {language === "es" ? "Explorar" : "Explore"}
            </h4>
            <ul className="space-y-3 text-sm font-body">
              <li>
                <a href="#home" className="text-white/60 hover:text-[#c8ff00] transition duration-200">
                  {language === "es" ? "Inicio e Ingeniería" : "Home & Engineering"}
                </a>
              </li>
              <li>
                <a href="#services" className="text-white/60 hover:text-[#c8ff00] transition duration-200">
                  {language === "es" ? "Líneas de Servicios" : "Service Fields"}
                </a>
              </li>
              <li>
                <a href="#research" className="text-white/60 hover:text-[#c8ff00] transition duration-200">
                  {language === "es" ? "Publicaciones Científicas" : "Scientific Preprints"}
                </a>
              </li>
              <li className="pt-2">
                <a href="mailto:sagarlabsss@gmail.com?subject=Access%20Request%3A%20Pre-Seed%20Data%20Room" className="text-[#c8ff00] hover:text-white transition duration-200 font-mono text-[11px] border-b border-[#c8ff00]/30 hover:border-white flex items-center gap-1 w-max">
                  {language === "es" ? "Portal Inversores (Data Room) 🔒" : "Investors Portal (Data Room) 🔒"}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest text-white mb-4 font-mono uppercase">
              {language === "es" ? "Laboratorio" : "Simulation"}
            </h4>
            <ul className="space-y-3 text-sm font-body">
              <li>
                <a href="#simulator" className="text-white/60 hover:text-[#c8ff00] transition duration-200">
                  {language === "es" ? "Simulador Molecular" : "Molecular Simulator"}
                </a>
              </li>
              <li>
                <a href="#simulator" className="text-white/60 hover:text-[#c8ff00] transition duration-200">
                  {language === "es" ? "Cristalografía" : "Crystallography"}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-semibold tracking-widest text-white mb-4 font-mono uppercase">
              {language === "es" ? "Estado" : "Status"}
            </h4>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-2 font-mono text-[10px]">
              <div className="flex items-center justify-between">
                <span className="text-white/50">INFRA:</span>
                <span className="text-[#c8ff00] font-medium">GOOGLE CLOUD</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/50">COGNITION:</span>
                <span className="text-white">Gemini 3.5</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/50">CLUSTER:</span>
                <span className="text-[#c8ff00] font-medium">ONLINE</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/50 gap-4 font-body">
          <p>© {currentYear} Sagar Labs Co. Todos los derechos reservados. Diseñado bajo estándares de ingeniería exponencial.</p>
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-[#c8ff00]">
              <ShieldCheck className="h-4 w-4 mr-1.5" />
              {language === "es" ? "Sagar Secure Environment" : "Sagar Vault Verification"}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
