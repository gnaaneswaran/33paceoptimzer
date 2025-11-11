// COTA (Circuit of The Americas) track SVG
// Centerline path data has been simplified and optimized for animation.

import React from 'react';

export const CotaCircuit = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1000 600"
    aria-label="Circuit of The Americas Track Map"
  >
    <defs>
      <linearGradient id="drs-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="rgba(0, 255, 0, 0.4)" />
        <stop offset="100%" stopColor="rgba(0, 255, 0, 0)" />
      </linearGradient>
    </defs>
    
    {/* Track Surface */}
    <path
      d="M 404,492 C 220,400 240,192 312,128 C 392,56 462,102 468,100 C 500,88 512,48 560,50 C 600,52 620,80 650,90 C 700,105 770,60 810,90 C 850,120 840,180 810,212 L 590,320 C 570,330 550,350 560,370 L 610,470 C 620,490 650,500 670,490 L 800,450 C 830,440 850,460 840,490 C 825,540 700,560 650,540 C 600,520 520,530 480,520 C 450,512 430,505 404,492 Z"
      fill="none"
      stroke="#333"
      strokeWidth="20"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Racing Centerline (hidden, for animation path) */}
    <path
      id="centerline"
      d="M 404,492 C 220,400 240,192 312,128 C 392,56 462,102 468,100 C 500,88 512,48 560,50 C 600,52 620,80 650,90 C 700,105 770,60 810,90 C 850,120 840,180 810,212 L 590,320 C 570,330 550,350 560,370 L 610,470 C 620,490 650,500 670,490 L 800,450 C 830,440 850,460 840,490 C 825,540 700,560 650,540 C 600,520 520,530 480,520 C 450,512 430,505 404,492 Z"
      fill="none"
      stroke="transparent"
      strokeWidth="1"
    />

    {/* Pit Lane */}
    <path
      d="M 420,498 C 500,510 600,500 650,515"
      fill="none"
      stroke="#555"
      strokeWidth="2"
      strokeDasharray="4, 4"
    />

    {/* Start/Finish Line */}
    <line x1="408" y1="482" x2="408" y2="502" stroke="white" strokeWidth="2" />
    <text x="400" y="478" fill="white" fontSize="10" textAnchor="end" fontFamily="monospace">S/F</text>

    {/* Sectors Markers - approximate positions */}
    <line x1="568" y1="360" x2="552" y2="380" stroke="rgba(255, 0, 0, 0.7)" strokeWidth="2" />
    <text x="560" y="355" fill="rgba(255, 0, 0, 0.7)" fontSize="10" fontFamily="monospace">S1</text>
    <line x1="820" y1="442" x2="790" y2="442" stroke="rgba(0, 0, 255, 0.7)" strokeWidth="2" />
    <text x="825" y="445" fill="rgba(0, 0, 255, 0.7)" fontSize="10" fontFamily="monospace">S2</text>
    
    {/* DRS Zones - approximate positions */}
    <path d="M 810,212 L 590,320" stroke="url(#drs-gradient)" strokeWidth="16" strokeLinecap="round" />
    <text x="700" y="250" fill="lime" fontSize="10" fontFamily="monospace">DRS 1</text>
    
    <path d="M 404,492 C 220,400 240,192 312,128" stroke="url(#drs-gradient)" strokeWidth="16" strokeLinecap="round" />
    <text x="280" y="300" fill="lime" fontSize="10" fontFamily="monospace">DRS 2</text>

    {/* Animated Agent (Car) */}
    <circle r="6" fill="hsl(var(--primary))">
      <animateMotion dur="60s" repeatCount="indefinite" rotate="auto">
        <mpath href="#centerline" />
      </animateMotion>
    </circle>
    <circle r="6" fill="#6CD3BF">
      <animateMotion dur="60.5s" begin="-1s" repeatCount="indefinite" rotate="auto">
        <mpath href="#centerline" />
      </animateMotion>
    </circle>
     <circle r="6" fill="#FF8000">
      <animateMotion dur="61s" begin="-2s" repeatCount="indefinite" rotate="auto">
        <mpath href="#centerline" />
      </animateMotion>
    </circle>
  </svg>
);
