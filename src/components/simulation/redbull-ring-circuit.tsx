
"use client";

import React, { useState, useEffect, useRef } from 'react';

const initialDrivers = [
  { id: 'ALO', color: '#006F3A', pos: 0.15, lap: 1, speed: 0, time: 0 },
  { id: 'NOR', color: '#FF7F11', pos: 0, lap: 1, speed: 0, time: 0 },
  { id: 'VER', color: '#0600EF', pos: 0.05, lap: 1, speed: 0, time: 0 },
  { id: 'HAM', color: '#DC0000', pos: 0.1, lap: 1, speed: 0, time: 0 },
  { id: 'LEC', color: '#DC0000', pos: 0.2, lap: 1, speed: 0, time: 0 },
  { id: 'SAI', color: '#005AFF', pos: 0.25, lap: 1, speed: 0, time: 0 }
];

const msToStr = (ms: number) => {
    if (ms === 0) return "-:--.---";
    const totalSeconds = ms / 1000;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    const milliseconds = Math.floor(ms % 1000);
    return `${minutes.toString().padStart(1, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
}

// Note: This component is being used to replace the Red Bull Ring circuit.
// It contains a full dashboard layout.
export function RedBullRingCircuit() {
    const [drivers, setDrivers] = useState(initialDrivers);
    const [running, setRunning] = useState(true);
    const [speedFactor, setSpeedFactor] = useState(1);
    
    const pathRef = useRef<SVGPathElement>(null);
    const requestRef = useRef<number>();
    const lastUpdate = useRef<number>(performance.now());
    const lastPositions = useRef(drivers.map(d => ({ id: d.id, pos: d.pos })));

    useEffect(() => {
        const pathLen = pathRef.current?.getTotalLength();
        if (!pathLen) return;

        const render = (now: number) => {
            const dtMs = now - lastUpdate.current;
            const dt = dtMs / 1000;
            lastUpdate.current = now;

            setDrivers(prevDrivers => {
                if (!running) return prevDrivers;

                let newDrivers = prevDrivers.map((d, idx) => {
                    const base = 0.015 + Math.sin((performance.now() / 2000) + idx * 2) * 0.002;
                    let newPos = d.pos + base * dt * speedFactor;
                    let newLap = d.lap;
                    let time = d.time;

                    if (newPos >= 1) {
                        newPos = newPos - 1;
                        newLap += 1;
                        // Simulate a realistic lap time around 90 seconds with some variance
                        time = 85000 + (Math.random() * 5000);
                    }
                    return { ...d, pos: newPos, lap: newLap, time };
                });
                
                newDrivers.sort((a,b) => (b.lap + b.pos) - (a.lap + a.pos));

                newDrivers.forEach((d, i) => {
                    const currentPos = d.pos;
                    const prev = lastPositions.current.find(lp => lp.id === d.id)?.pos || currentPos;
                    const t = Math.min(1, 0.15 * (dt * 60));
                    
                    let displayPos;
                    if (currentPos < prev && prev > 0.9 && currentPos < 0.1) {
                        const dist = (1 - prev) + currentPos;
                        displayPos = prev + dist * t;
                        if(displayPos >= 1) displayPos -= 1;
                    } else {
                        displayPos = prev + (currentPos - prev) * t;
                    }
                    
                    const p = pathRef.current?.getPointAtLength(((displayPos % 1 + 1) % 1) * pathLen);
                    // The g element might not exist if the driver is not in initialDrivers, so we need to check for its existence.
                    const g = document.querySelector<SVGGElement>(`#car-${d.id}`);
                    if (g && p) {
                        g.setAttribute('transform', `translate(${p.x},${p.y})`);
                    }

                    const lp = lastPositions.current.find(lp => lp.id === d.id);
                    if(lp) lp.pos = displayPos;
                });

                return newDrivers;
            });

            requestRef.current = requestAnimationFrame(render);
        };

        lastPositions.current = drivers.map(d => ({id: d.id, pos: d.pos}));
        requestRef.current = requestAnimationFrame(render);
        return () => {
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [running, speedFactor]);

    const currentLap = Math.max(...drivers.map(d => d.lap));

    // This component now renders its own full dashboard layout,
    // which is different from the other circuit components.
    return (
        <div className="dashboard-app" style={{height: '100%', padding: 0, gap: '12px'}}>
            <div className="dashboard-content" style={{flex: 1}}>
                <div className="dashboard-main">
                    <div className="dashboard-track-area dashboard-panel">
                        <div className="track-map-main">
                           <svg id="trackSVG" viewBox="0 0 600 450" preserveAspectRatio="xMidYMid meet">
                                <defs>
                                    <filter id="glow"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                                </defs>
                                <path ref={pathRef} id="trackPath" fill="none" stroke="#ffffff" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round"
                                    d="M 520,39 L 517,37 L 508,39 L 449,86 L 402,119 L 345,154 L 283,187 L 271,196 L 271,202 L 282,210 L 282,214 L 275,219 L 269,218 L 258,221 L 254,229 L 259,236 L 288,258 L 293,264 L 295,271 L 294,281 L 280,297 L 268,301 L 257,300 L 219,277 L 210,273 L 205,273 L 196,279 L 161,314 L 153,324 L 154,332 L 168,339 L 294,376 L 331,385 L 345,385 L 349,380 L 349,376 L 321,341 L 318,335 L 318,326 L 350,276 L 351,256 L 361,245 L 365,237 L 363,212 L 366,204 L 378,194 L 411,195 L 418,187 L 431,161 L 436,159 L 440,150 L 520,39 Z" />
                                <path d="M 520,39 L 517,37 L 508,39 L 449,86 L 402,119 L 345,154 L 283,187 L 271,196 L 271,202 L 282,210 L 282,214 L 275,219 L 269,218 L 258,221 L 254,229 L 259,236 L 288,258 L 293,264 L 295,271 L 294,281 L 280,297 L 268,301 L 257,300 L 219,277 L 210,273 L 205,273 L 196,279 L 161,314 L 153,324 L 154,332 L 168,339 L 294,376 L 331,385 L 345,385 L 349,380 L 349,376 L 321,341 L 318,335 L 318,326 L 350,276 L 351,256 L 361,245 L 365,237 L 363,212 L 366,204 L 378,194 L 411,195 L 418,187 L 431,161 L 436,159 L 440,150 L 520,39 Z"
                                    fill="none" stroke="#0f1720" strokeWidth="8" />
                                <g>
                                    {initialDrivers.map(d => (
                                        <g key={d.id} id={`car-${d.id}`}>
                                            <circle className="driver-dot" r="8" fill={d.color}></circle>
                                            <text className="driver-label" x="0" y="-14">{d.id}</text>
                                        </g>
                                    ))}
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Since the original circuit component is being replaced by a full dashboard,
// we need to export it correctly for the simulation page to use it.
// The props (`drivers`) are now unused as this component manages its own state.
const RedBullRingCircuitWrapper: React.FC<{ drivers: any[] }> = () => {
    return <RedBullRingCircuit />;
};

export { RedBullRingCircuitWrapper as RedBullRingCircuit };
