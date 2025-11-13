
"use client";

import React, { useEffect, useRef } from 'react';

interface SpeedometerProps {
  speed: number;
}

const Speedometer: React.FC<SpeedometerProps> = ({ speed }) => {
  const needleRef = useRef<SVGGElement>(null);
  const speedArcRef = useRef<SVGPathElement>(null);
  const speedTextRef = useRef<HTMLDivElement>(null);
  const ticksRef = useRef<SVGGElement>(null);
  const displaySpeed = useRef(0);
  const displayRAF = useRef<number | null>(null);

  const MAX = 240;
  const radius = 60;
  const semiLen = Math.PI * radius;

  useEffect(() => {
    const ticksG = ticksRef.current;
    if (ticksG && ticksG.children.length === 0) {
      for (let i = 0; i <= 12; i++) {
        const t = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        const angle = -90 + (i * (180 / 12));
        const rad = angle * Math.PI / 180;
        const x1 = Math.cos(rad) * (radius - 4);
        const y1 = Math.sin(rad) * (radius - 4);
        const x2 = Math.cos(rad) * (radius - 9);
        const y2 = Math.sin(rad) * (radius - 9);
        t.setAttribute('x1', String(x1));
        t.setAttribute('y1', String(y1));
        t.setAttribute('x2', String(x2));
        t.setAttribute('y2', String(y2));
        t.setAttribute('stroke', '#9fb4bc');
        t.setAttribute('stroke-width', '1.5');
        ticksG.appendChild(t);
      }
    }
  }, [radius]);
  
  useEffect(() => {
    const speedToAngle = (s: number) => {
      const pct = Math.max(0, Math.min(1, s / MAX));
      return -90 + (pct * 180);
    };

    const setNeedle = (s: number) => {
      if (!needleRef.current) return;
      const ang = speedToAngle(s);
      needleRef.current.style.transition = 'transform 450ms cubic-bezier(.22,.9,.2,1)';
      needleRef.current.style.transform = `rotate(${ang}deg)`;
    };

    const setArc = (s: number) => {
      if (!speedArcRef.current) return;
      const pct = Math.max(0, Math.min(1, s / MAX));
      const draw = semiLen * pct;
      speedArcRef.current.setAttribute('stroke-dasharray', `${draw} ${semiLen - draw}`);
    };

    const animateDisplay = (target: number) => {
      if (displayRAF.current) cancelAnimationFrame(displayRAF.current);
      const start = performance.now();
      const from = displaySpeed.current;
      const to = target;
      const dur = 420;

      const step = (ts: number) => {
        const t = Math.min(1, (ts - start) / dur);
        const e = 1 - Math.pow(1 - t, 3); // ease out cubic
        displaySpeed.current = Math.round(from + (to - from) * e);
        if (speedTextRef.current) {
          speedTextRef.current.textContent = String(displaySpeed.current);
        }
        if (t < 1) {
          displayRAF.current = requestAnimationFrame(step);
        }
      };
      displayRAF.current = requestAnimationFrame(step);
    };
    
    const newSpeed = Math.max(0, Math.min(MAX, Number(speed) || 0));
    setNeedle(newSpeed);
    setArc(newSpeed);
    animateDisplay(newSpeed);

    return () => {
      if(displayRAF.current) {
        cancelAnimationFrame(displayRAF.current);
      }
    }

  }, [speed, semiLen]);

  return (
    <div className="speedometer-container">
       <div className="speed-value" ref={speedTextRef}>0</div>
       <div className="units">km/h</div>
      <svg className="gauge" viewBox="0 0 160 100">
        <defs>
          <linearGradient id="g1-small" x1="0" x2="1">
            <stop offset="0%" stopColor="#07323a" />
            <stop offset="100%" stopColor="#07202a" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="160" height="100" rx="4" fill="url(#g1-small)" />
        <g transform="translate(80,80)">
          <path d={`M-${radius},0 A${radius},${radius} 0 0,1 ${radius},0`} fill="none" stroke="#163a45" strokeWidth="9" strokeLinecap="round"/>
          <path ref={speedArcRef} d={`M-${radius},0 A${radius},${radius} 0 0,1 ${radius},0`} fill="none" strokeLinecap="round" strokeWidth="9" stroke="#00d084" strokeLinejoin="round" strokeDasharray={`0 ${semiLen}`}/>
          <g ref={ticksRef}></g>
          <g ref={needleRef} style={{ transformOrigin: '0px 0px' }}>
            <line x1="0" y1="0" x2="0" y2="-50" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            <circle cx="0" cy="0" r="3" fill="#fff" />
          </g>
          <circle cx="0" cy="0" r="18" fill="#07131a" stroke="#0c2a30" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
};

export default Speedometer;
