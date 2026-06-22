import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles, Wind, Shield, ChevronDown } from "lucide-react";

export default function CardamomExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Track active slide based on scroll progress
  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      if (latest < 0.25) setActiveSlide(0);
      else if (latest < 0.55) setActiveSlide(1);
      else if (latest < 0.85) setActiveSlide(2);
      else setActiveSlide(3);
    });
  }, [scrollYProgress]);

  // Rotations and scale transforms similar to Jeton's 3D layers
  const rotation1 = useTransform(scrollYProgress, [0, 0.3], [0, 45]);
  const rotation2 = useTransform(scrollYProgress, [0.2, 0.6], [-15, 60]);
  const rotation3 = useTransform(scrollYProgress, [0.4, 0.9], [10, -75]);
  
  const yOffset1 = useTransform(scrollYProgress, [0, 0.4], [0, -100]);
  const yOffset2 = useTransform(scrollYProgress, [0.2, 0.7], [100, -80]);
  const yOffset3 = useTransform(scrollYProgress, [0.4, 1.0], [250, -50]);

  const slides = [
    {
      title: "Cardamom",
      subtitle: "The Sacred Green Gold",
      desc: "An organic sensory catalyst representing emotional balance, nature's precision, and complex molecular scent profiles.",
      details: ["100% Organic Seed Selection", "Symmetric Pod Symmetry", "Cold-Stored Essential Oils"],
      gradient: "from-[#081C15] to-[#1B4332]"
    },
    {
      title: "Essence",
      subtitle: "Therapeutic Volatility",
      desc: "Inside every shell lies a combination of Terpinyl Acetate and Cineole, triggering immediate alpha-wave activation in the human brain.",
      details: ["Neuro-Aroma Handshake", "Epigenetic stress reduction", "Limonene balance nodes"],
      gradient: "from-[#1B4332] to-[#2D6A4F]"
    },
    {
      title: "Layers",
      subtitle: "Geometric Extraction",
      desc: "Delicately separated shells structured through mathematical ratios. Our extraction process preserves the molecular matrix intact.",
      details: ["Precision cryo-fracture", "Supercritical CO2 separation", "Zero thermal degradation"],
      gradient: "from-[#2D6A4F] to-[#40916C]"
    },
    {
      title: "Calm",
      subtitle: "Cognitive Balance",
      desc: "Sagar Labs incorporates organic sensory triggers into high-pressure industrial environments to induce high-performance calm states.",
      details: ["Flow State Optimization", "Active stress modulation", "24/7 Molecular release"],
      gradient: "from-[#40916C] to-[#081C15]"
    }
  ];

  return (
    <div 
      ref={containerRef} 
      className="relative w-full bg-[#050B08] text-white font-sans overflow-hidden"
      style={{ height: "400vh" }} // 4 screen-heights for scroll timeline
    >
      {/* Dynamic Background Gradient */}
      <div className="fixed inset-0 pointer-events-none transition-all duration-1000 z-0">
        <div className={`absolute inset-0 bg-gradient-to-tr ${slides[activeSlide].gradient} opacity-40 blur-[100px] transition-all duration-1000`} />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(116,198,157,0.08),transparent_70%)]" />
      </div>

      {/* FIXED VIEWPORT FOR HERO ACTIONS */}
      <div className="fixed inset-0 w-full h-full flex flex-col justify-between z-10 p-6 sm:p-12 pointer-events-none">
        
        {/* Top Header */}
        <header className="flex justify-between items-center w-full pointer-events-auto">
          <div className="flex items-center space-x-2">
            <span className="font-bold tracking-[0.2em] text-[#74C69D] text-sm uppercase">Sagar Sensory</span>
          </div>
          <button className="px-5 py-2 rounded-full border border-[#74C69D]/30 bg-black/40 text-xs font-mono tracking-widest text-[#74C69D] hover:bg-[#74C69D]/10 hover:border-[#74C69D] transition-all duration-300">
            DISCOVER DATA
          </button>
        </header>

        {/* Left Side Content - Animates on Active Slide change */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full pointer-events-auto my-auto">
          
          <div className="lg:col-span-6 space-y-6 max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="space-y-4"
              >
                <div className="inline-flex items-center space-x-2 text-[#74C69D] select-none font-mono">
                  <Wind className="h-3.5 w-3.5" />
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-[#081C15] border border-[#74C69D]/30 px-2 py-0.5 rounded">
                    Slide 0{activeSlide + 1}
                  </span>
                </div>
                
                <h1 className="text-6xl sm:text-7xl font-bold font-syne tracking-tight leading-none uppercase text-white">
                  {slides[activeSlide].title}<br/>
                  <span className="text-[#74C69D] font-light italic font-rajdhani text-5xl sm:text-6xl">
                    {slides[activeSlide].subtitle}
                  </span>
                </h1>
                
                <p className="text-sm text-lime-100/60 leading-relaxed font-light font-geist">
                  {slides[activeSlide].desc}
                </p>

                <div className="space-y-2 pt-2">
                  {slides[activeSlide].details.map((detail, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-lime-200/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#74C69D]" />
                      <span className="font-mono">{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
            
            <div className="pt-6 pointer-events-auto">
              <button className="flex items-center space-x-2 rounded-full bg-[#74C69D] text-black px-6 py-3.5 text-xs font-mono font-bold tracking-widest hover:brightness-110 active:scale-95 transition-all duration-300">
                <span>REQUEST EXTRACTION</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right Side: The Jeton-style Cardamom geometric seed animations */}
          <div className="lg:col-span-6 flex justify-center items-center relative h-[450px]">
            
            {/* Layer 3 (Inner seed kernel) */}
            <motion.div 
              style={{ rotate: rotation3, y: yOffset3 }}
              className="absolute w-[200px] h-[200px] bg-gradient-to-br from-[#2D6A4F] to-[#1B4332] rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] border border-[#74C69D]/40 shadow-2xl flex items-center justify-center glow-card filter blur-[0.5px]"
            >
              <div className="w-12 h-16 bg-[#D8F3DC]/20 border border-[#74C69D] rounded-[50%_50%_50%_50%_/_60%_60%_40%_40%] rotate-12 flex flex-col justify-around p-3">
                <div className="w-2 h-2 rounded-full bg-[#74C69D] self-center" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#D8F3DC] self-center flex items-center justify-center">
                  <Sparkles className="w-2.5 h-2.5 text-[#081C15]" />
                </div>
              </div>
            </motion.div>

            {/* Layer 2 (Middle shell outline) */}
            <motion.div 
              style={{ rotate: rotation2, y: yOffset2 }}
              className="absolute w-[260px] h-[260px] bg-gradient-to-tr from-[#1B4332]/80 to-[#40916C]/30 rounded-[40%_60%_30%_70%_/_60%_40%_60%_40%] border border-[#74C69D]/30 shadow-xl backdrop-blur-sm"
            >
              <div className="absolute inset-4 rounded-full border border-dashed border-[#74C69D]/15" />
            </motion.div>

            {/* Layer 1 (Outer green pod envelope) */}
            <motion.div 
              style={{ rotate: rotation1, y: yOffset1 }}
              className="absolute w-[300px] h-[300px] bg-gradient-to-r from-[#40916C]/60 to-[#52B788]/20 rounded-[50%_50%_30%_70%_/_50%_60%_40%_50%] border-2 border-[#74C69D]/50 shadow-[0_0_40px_rgba(116,198,157,0.15)] flex items-center justify-center"
            >
              <div className="absolute w-[95%] h-[95%] rounded-full bg-[radial-gradient(circle_at_center,transparent_40%,rgba(8,28,21,0.6)_100%)] pointer-events-none" />
              <Wind className="w-8 h-8 text-[#74C69D] opacity-40 animate-pulse" />
            </motion.div>
            
          </div>
          
        </div>

        {/* Bottom indicators */}
        <footer className="flex justify-between items-center w-full">
          <div className="flex space-x-2">
            {slides.map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 transition-all duration-500 rounded-full ${i === activeSlide ? "w-8 bg-[#74C69D]" : "w-2 bg-white/20"}`} 
              />
            ))}
          </div>
          <div className="flex items-center space-x-2 text-xs font-mono text-white/40">
            <span>SCROLL TO LAYER</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-[#74C69D]" />
          </div>
        </footer>

      </div>
    </div>
  );
}
