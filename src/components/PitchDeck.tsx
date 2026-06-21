import React, { useEffect } from 'react';
import DigitalLithiumDemo from './DigitalLithiumDemo';
import { ArrowDown, CheckCircle2, Zap } from 'lucide-react';
import { Language } from '../types';

interface PitchDeckProps {
  language: Language;
}

export default function PitchDeck({ language }: PitchDeckProps) {
  useEffect(() => {
    // Basic setup to ensure full screen snap scrolling works smoothly on load
    document.body.style.overflow = 'hidden'; 
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="h-screen w-full bg-[#030303] text-white overflow-y-scroll snap-y snap-mandatory scroll-smooth relative font-body hide-scrollbar">
      
      {/* Persistent Header */}
      <div className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 pointer-events-none">
        <div className="text-xl font-display font-bold uppercase tracking-widest text-[#c8ff00]">
          Sagar Labs <span className="text-white/30">| Confidential Pitch</span>
        </div>
        <div className="text-xs font-mono text-[#c8ff00] border border-[#c8ff00]/20 px-3 py-1 rounded-full bg-[#c8ff00]/10 backdrop-blur-md">
          PRE-SEED ROUND
        </div>
      </div>

      {/* Slide 1: Title */}
      <section className="h-screen w-full snap-start snap-always flex flex-col justify-center items-center p-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#c8ff00]/5 to-transparent opacity-50 pointer-events-none" />
        <div className="z-10 text-center max-w-4xl mx-auto">
          <div className="text-xs font-mono text-[#c8ff00] mb-6 tracking-[0.3em] uppercase">Exponential Engineering for Energy Storage</div>
          <h1 className="text-6xl md:text-8xl font-display font-bold uppercase leading-none tracking-tighter mb-8">
            Digital <span className="text-[#c8ff00]">Lithium</span><br />Twin
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto font-light mb-12">
            Simulating Butler-Volmer kinetics at the nanoscale to mitigate dendrite formation and unlock true solid-state battery potential.
          </p>
          <div className="animate-bounce mt-16 text-[#c8ff00]/50">
            <ArrowDown className="w-8 h-8 mx-auto" />
            <div className="text-[10px] font-mono mt-2 uppercase tracking-widest">Scroll</div>
          </div>
        </div>
      </section>

      {/* Slide 2: The Problem */}
      <section className="h-screen w-full snap-start snap-always flex flex-col justify-center p-6 md:p-24 relative bg-[#060606]">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-sm font-mono text-red-500 mb-4 tracking-widest uppercase">01. The Bottleneck</div>
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase leading-none mb-6">
              The Lithium<br />Stagnation
            </h2>
            <p className="text-lg text-white/60 mb-6">
              The global energy transition is bottlenecked by the physical limits of current lithium-ion batteries. Moving to pure lithium-metal or solid-state promises 3x density, but faces a lethal flaw: <strong className="text-red-400">Anodic Dendrites</strong>.
            </p>
            <ul className="space-y-4 font-mono text-sm text-white/50">
              <li className="flex items-start gap-3"><span className="text-red-500 mt-0.5">⨯</span> Current R&D relies on slow, physical trial-and-error.</li>
              <li className="flex items-start gap-3"><span className="text-red-500 mt-0.5">⨯</span> Costs millions of dollars per formulation iteration.</li>
              <li className="flex items-start gap-3"><span className="text-red-500 mt-0.5">⨯</span> Dendrites cause catastrophic thermal runaway (explosions).</li>
            </ul>
          </div>
          <div className="bg-red-500/5 border border-red-500/20 rounded-3xl p-12 flex items-center justify-center shadow-[0_0_50px_rgba(255,0,0,0.05)]">
            <div className="text-center">
              <Zap className="w-24 h-24 text-red-500/50 mx-auto mb-4" />
              <div className="text-2xl font-mono text-white/80">Physical Iteration Cycle:</div>
              <div className="text-6xl font-display font-bold text-red-500 mt-2">18 Months</div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 3: The Solution (Interactive Demo) */}
      <section className="h-screen w-full snap-start snap-always flex flex-col justify-center p-6 md:p-12 relative">
        <div className="max-w-[1400px] mx-auto w-full h-full flex flex-col justify-center">
          <div className="text-center mb-8">
            <div className="text-sm font-mono text-[#c8ff00] mb-2 tracking-widest uppercase">02. The Solution: Try it live</div>
            <h2 className="text-3xl md:text-5xl font-display font-bold uppercase">Software-Defined Electrochemistry</h2>
            <p className="text-white/50 text-sm mt-2 max-w-2xl mx-auto">
              Toggle <strong>"Sagar Labs Mode"</strong> below to see how our nanometric models predict and mitigate dendrite formation in real-time, completely in software.
            </p>
          </div>
          
          <div className="w-full max-w-5xl mx-auto flex-1 max-h-[600px]">
            <DigitalLithiumDemo language="en" />
          </div>
        </div>
      </section>

      {/* Slide 4: Business & TAM */}
      <section className="h-screen w-full snap-start snap-always flex flex-col justify-center p-6 md:p-24 relative bg-[#060606]">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 bg-[#c8ff00]/5 border border-[#c8ff00]/20 rounded-3xl p-12 shadow-[0_0_50px_rgba(200,255,0,0.05)]">
             <div className="space-y-8">
               <div>
                 <div className="text-[#c8ff00] font-mono text-sm mb-1 uppercase tracking-widest">Total Addressable Market (TAM)</div>
                 <div className="text-5xl md:text-6xl font-display font-bold text-white">$120B+</div>
                 <div className="text-xs text-white/30 uppercase mt-1">EV & Grid Storage R&D Software</div>
               </div>
               <div className="w-full h-px bg-white/10" />
               <div>
                 <div className="text-[#c8ff00] font-mono text-sm mb-1 uppercase tracking-widest">Business Model</div>
                 <div className="text-3xl font-display font-bold text-white mb-2">B2B SaaS / IP Licensing</div>
                 <div className="text-sm text-white/50 leading-relaxed">
                   Annual Enterprise Licenses for battery OEMs (Tesla, QuantumScape, Panasonic) to use our proprietary digital twin simulation environment.
                 </div>
               </div>
             </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="text-sm font-mono text-[#c8ff00] mb-4 tracking-widest uppercase">03. The Market</div>
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase leading-none mb-6">
              A Deep Tech<br />Monopoly
            </h2>
            <p className="text-lg text-white/60 mb-6">
              We are not building a consumer app. We are building the foundational CAD software for next-generation energy storage.
            </p>
            <ul className="space-y-4 font-mono text-sm text-white/50">
              <li className="flex items-start gap-3"><CheckCircle2 className="text-[#c8ff00] w-5 h-5 shrink-0" /> Zero variable costs to iterate cell designs in-silico.</li>
              <li className="flex items-start gap-3"><CheckCircle2 className="text-[#c8ff00] w-5 h-5 shrink-0" /> Extremely high switching costs for enterprise (Moat).</li>
              <li className="flex items-start gap-3"><CheckCircle2 className="text-[#c8ff00] w-5 h-5 shrink-0" /> Generates patentable, proprietary battery architectures.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Slide 5: Ask & Team */}
      <section className="h-screen w-full snap-start snap-always flex flex-col justify-center items-center p-6 relative">
        <div className="max-w-4xl mx-auto w-full text-center">
          <div className="text-sm font-mono text-[#c8ff00] mb-4 tracking-widest uppercase">04. The Ask</div>
          <h2 className="text-5xl md:text-7xl font-display font-bold uppercase leading-none mb-12">
            Raising $500K <span className="text-white/30 text-3xl md:text-5xl">SAFE</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 text-left">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#c8ff00]/50 transition-colors">
              <div className="text-[#c8ff00] font-mono text-2xl mb-2">60%</div>
              <div className="font-bold mb-2 uppercase tracking-wide">R&D / Engineering</div>
              <div className="text-xs text-white/50">Hire 2 senior electrochemical simulation engineers to accelerate product development.</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#c8ff00]/50 transition-colors">
              <div className="text-[#c8ff00] font-mono text-2xl mb-2">30%</div>
              <div className="font-bold mb-2 uppercase tracking-wide">Lab Validation</div>
              <div className="text-xs text-white/50">Independent third-party validation of our in-silico models with actual hardware.</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#c8ff00]/50 transition-colors">
              <div className="text-[#c8ff00] font-mono text-2xl mb-2">10%</div>
              <div className="font-bold mb-2 uppercase tracking-wide">IP & Legal</div>
              <div className="text-xs text-white/50">Aggressive patent filings, SAFE structuring, and incorporation expenses.</div>
            </div>
          </div>

          <div className="inline-flex flex-col items-center">
            <div className="text-white/50 font-mono text-sm mb-4 tracking-widest uppercase">Lead By</div>
            <div className="text-4xl font-display font-bold text-white uppercase">Ruben Sagar</div>
            <div className="text-[#c8ff00] font-mono mt-2 text-sm uppercase tracking-widest">Founder & Lead Engineer</div>
          </div>
          
          <div className="mt-16">
            <a href="/" className="inline-block px-8 py-4 bg-[#c8ff00] text-black font-bold font-mono uppercase tracking-widest hover:bg-white transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(200,255,0,0.3)]">
              Exit Pitch Deck -&gt;
            </a>
          </div>
        </div>
      </section>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
