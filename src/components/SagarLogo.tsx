/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

export default function SagarLogo({ 
  className = "w-10 h-10", 
  glowing = true, 
  showText = false,
  language = "es",
  orangeTheme = true
}: { 
  className?: string; 
  glowing?: boolean; 
  showText?: boolean;
  language?: "es" | "en";
  orangeTheme?: boolean;
}) {
  const activeColor = orangeTheme ? "#FFAB00" : "#00d2ff";
  const activeTextColor = orangeTheme ? "#FFAB00" : "#00f2ff";
  const activeGradient = orangeTheme ? "url(#gradient-orange)" : "url(#gradient-blue)";
  const activeFilter = orangeTheme 
    ? (glowing ? "url(#orange-glow)" : undefined)
    : (glowing ? "url(#cyan-glow)" : undefined);

  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 400 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <filter id="cyan-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="orange-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="deep-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="0" stdDeviation="15" floodColor={activeColor} floodOpacity="0.8" />
          </filter>
          <linearGradient id="gradient-orange" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFAB00" />
            <stop offset="50%" stopColor="#FF6D00" />
            <stop offset="100%" stopColor="#E65100" />
          </linearGradient>
          <linearGradient id="gradient-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f2ff" />
            <stop offset="50%" stopColor="#0077ff" />
            <stop offset="100%" stopColor="#0044ff" />
          </linearGradient>
        </defs>

        {/* Back glow layers for high-tech premium feel */}
        {glowing && (
          <circle cx="200" cy="140" r="80" fill={activeColor} opacity="0.08" filter="blur(40px)" />
        )}

        {/* Circuit tracks and nodes extending from the left */}
        <g stroke={activeColor} strokeWidth="2" opacity="0.85">
          {/* Horizontal top-left trace */}
          <path d="M 120 100 H 150 L 170 120" />
          <circle cx="120" cy="100" r="3" fill={activeColor} />

          {/* Long diagonal bottom-left trace */}
          <path d="M 90 200 L 140 200 L 180 160" />
          <circle cx="90" cy="200" r="4.5" fill={activeColor} filter={activeFilter || undefined} />

          {/* S-shaped circuit helper */}
          <path d="M 110 230 L 160 230 L 190 200" />
          <circle cx="110" cy="230" r="3" fill={activeColor} />

          {/* Side vertical connector */}
          <path d="M 152 140 V 180 H 132" />
          <circle cx="132" cy="180" r="3" fill={activeColor} />
        </g>

        {/* Circuit tracks and nodes extending from the right */}
        <g stroke={activeColor} strokeWidth="2" opacity="0.85">
          {/* Top-right horizontal key track */}
          <path d="M 280 80 H 230 L 210 100" />
          <circle cx="280" cy="80" r="4.5" fill={activeColor} filter={activeFilter || undefined} />

          {/* Middle horizontal track */}
          <path d="M 290 130 H 260 L 245 145" />
          <circle cx="290" cy="130" r="3" fill={activeColor} />

          {/* Bottom-right diagonal trace */}
          <path d="M 310 170 H 260 L 220 210" />
          <circle cx="310" cy="170" r="4.5" fill={activeColor} filter={activeFilter || undefined} />

          {/* Internal right feeder node */}
          <path d="M 270 210 H 240 L 225 195" strokeDasharray="3 3" />
          <circle cx="270" cy="210" r="3" fill={activeColor} />
        </g>

        {/* Outer glowing pointed Hexagon border */}
        <polygon
          points="200,35 285,85 285,185 200,235 115,185 115,85"
          stroke={activeGradient}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={activeFilter || undefined}
          fill="rgba(5, 10, 20, 0.5)"
        />

        {/* Thick, double-track stylized "S" in the center representing SAGAR */}
        <g filter={activeFilter || undefined}>
          {/* Internal S Track 1 */}
          <path
            d="M 245 85 L 175 125 A 3 3 0 0 0 175 130 L 225 160 L 155 200"
            stroke="#ffffff"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.95"
          />
          {/* Internal S Track 2 (Parallel offset track with circuit theme) */}
          <path
            d="M 255 105 L 185 145 L 235 175 A 3 3 0 0 1 235 180 L 165 220"
            stroke={orangeTheme ? "#FF6D00" : "#00f2ff"}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Connecting pins intersecting the hexagon from the interior center */}
        <g stroke={activeColor} strokeWidth="1.5">
          <line x1="175" y1="130" x2="152" y2="140" />
          <line x1="225" y1="160" x2="245" y2="145" />
          <line x1="235" y1="175" x2="270" y2="210" />
        </g>
      </svg>

      {showText && (
        <div className="text-center mt-2">
          <h2 className="font-sans text-2xl font-bold tracking-[0.3em] text-white uppercase select-none">
            SAGAR LABS
          </h2>
          <p className={`font-mono text-[9px] tracking-[0.4em] uppercase mt-1 select-none ${orangeTheme ? "text-[#FFAB00]" : "text-[#00f2ff]"}`}>
            {language === "es" ? "INTELIGENCIA EXPONENCIAL" : "EXPONENTIAL INTELLIGENCE"}
          </p>
        </div>
      )}
    </div>
  );
}
