import React, { useEffect, useRef, useState } from 'react';
import { Zap, ShieldCheck, Activity } from 'lucide-react';
import { Language } from '../types';

interface DigitalLithiumDemoProps {
  language: Language;
}

export default function DigitalLithiumDemo({ language }: DigitalLithiumDemoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mitigationActive, setMitigationActive] = useState(false);
  const [efficiency, setEfficiency] = useState(42);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let dendrites: { x: number, y: number, vx: number, vy: number, life: number }[] = [];
    
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const initDendrites = () => {
      dendrites = [];
      for(let i=0; i< (mitigationActive ? 20 : 100); i++) {
        dendrites.push({
          x: Math.random() * canvas.width,
          y: canvas.height,
          vx: (Math.random() - 0.5) * (mitigationActive ? 0.5 : 2),
          vy: -Math.random() * (mitigationActive ? 1 : 4) - 1,
          life: Math.random() * 150 + 50
        });
      }
    };

    initDendrites();

    const draw = () => {
      ctx.fillStyle = 'rgba(6, 6, 6, 0.15)'; // Trail fade effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      dendrites.forEach(d => {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        
        // Brownian motion / dendrite branching logic
        d.x += d.vx + (Math.random() - 0.5) * (mitigationActive ? 0.2 : 6);
        d.y += d.vy + (Math.random() - 0.2) * (mitigationActive ? 0.5 : 2);
        
        ctx.lineTo(d.x, d.y);
        ctx.strokeStyle = mitigationActive ? 'rgba(200, 255, 0, 0.8)' : 'rgba(255, 51, 51, 0.9)';
        ctx.lineWidth = mitigationActive ? 1.5 : 2.5;
        // Add a glow effect
        ctx.shadowBlur = mitigationActive ? 5 : 10;
        ctx.shadowColor = mitigationActive ? '#c8ff00' : '#ff3333';
        ctx.stroke();
        
        // Reset shadow
        ctx.shadowBlur = 0;

        d.life--;
        if (d.y < 0 || d.life <= 0) {
          d.x = Math.random() * canvas.width;
          d.y = canvas.height;
          d.life = Math.random() * 150 + 50;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mitigationActive]);

  useEffect(() => {
    // Animate efficiency number smoothly
    const target = mitigationActive ? 98 : 42;
    const interval = setInterval(() => {
      setEfficiency(prev => {
        if (prev < target) return prev + 1;
        if (prev > target) return prev - 1;
        return prev;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [mitigationActive]);

  return (
    <div className="w-full bg-[#0a0a0a] border border-[#c8ff00]/20 rounded-[24px] overflow-hidden shadow-2xl shadow-[#c8ff00]/5 relative">
      <div className="p-6 border-b border-white/10 bg-[#060606] flex flex-col sm:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-xl md:text-2xl font-display font-bold text-white flex items-center gap-3 tracking-wide">
            <Activity className="text-[#c8ff00]" /> 
            {language === 'es' ? 'Gemelo Digital de Litio' : 'Digital Lithium Twin'}
          </h3>
          <p className="text-xs md:text-sm text-white/50 font-mono mt-2">
            {language === 'es' ? 'Simulación electroquímica: Ecuaciones de Butler-Volmer discretas a nanoescala.' : 'Electrochemical simulation: Discrete Butler-Volmer equations at nanoscale.'}
          </p>
        </div>
        
        <div className="flex gap-2 bg-black rounded-lg p-1.5 border border-white/10">
          <button 
            onClick={() => setMitigationActive(false)}
            className={`px-5 py-2.5 text-xs font-mono uppercase tracking-wider rounded-md transition-all duration-300 ${!mitigationActive ? 'bg-red-500/20 text-red-500 border border-red-500/50 shadow-[0_0_15px_rgba(255,51,51,0.2)]' : 'text-white/50 hover:text-white'}`}
          >
            {language === 'es' ? 'Celda Estándar' : 'Standard Cell'}
          </button>
          <button 
            onClick={() => setMitigationActive(true)}
            className={`px-5 py-2.5 text-xs font-mono uppercase tracking-wider rounded-md transition-all duration-300 ${mitigationActive ? 'bg-[#c8ff00]/20 text-[#c8ff00] border border-[#c8ff00]/50 shadow-[0_0_15px_rgba(200,255,0,0.2)]' : 'text-white/50 hover:text-white'}`}
          >
            {language === 'es' ? 'Modo Sagar Labs' : 'Sagar Labs Mode'}
          </button>
        </div>
      </div>

      <div className="relative h-[450px] w-full bg-[#030303]">
        {/* Canvas for dendrite simulation */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        
        {/* Overlay UI */}
        <div className="absolute top-6 left-6 right-6 flex flex-col sm:flex-row justify-between gap-4 pointer-events-none">
          <div className="bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-xl">
            <div className="text-[10px] text-white/50 font-mono uppercase tracking-widest mb-2">
              {language === 'es' ? 'Estado de Dendritas Anódicas' : 'Anodic Dendrite Status'}
            </div>
            <div className={`text-xl md:text-2xl font-bold font-mono ${mitigationActive ? 'text-[#c8ff00]' : 'text-red-500'}`}>
              {mitigationActive ? (language === 'es' ? 'SUPRIMIDAS' : 'SUPPRESSED') : (language === 'es' ? 'CRÍTICO / ESCAPE TÉRMICO' : 'CRITICAL / THERMAL RUNAWAY')}
            </div>
          </div>
          
          <div className="bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-xl text-left sm:text-right">
            <div className="text-[10px] text-white/50 font-mono uppercase tracking-widest mb-2">
              {language === 'es' ? 'Retención de Densidad (Ciclo 500)' : 'Density Retention (Cycle 500)'}
            </div>
            <div className="text-4xl font-display font-bold text-white flex items-end sm:justify-end gap-1">
              {efficiency}<span className="text-xl text-[#c8ff00] pb-1">%</span>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-8 text-xs font-mono text-white/30 uppercase tracking-[0.2em] pointer-events-none text-center">
          <div>{language === 'es' ? 'Superficie de Litio Metálico (Li)' : 'Metallic Lithium Surface (Li)'}</div>
        </div>
      </div>
    </div>
  );
}
