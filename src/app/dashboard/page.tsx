
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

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

export default function DashboardPage() {
    const [drivers, setDrivers] = useState(initialDrivers);
    const [running, setRunning] = useState(true);
    const [speedFactor, setSpeedFactor] = useState(1);
    
    const pathRef = useRef<SVGPathElement>(null);
    const carsLayerRef = useRef<SVGGElement>(null);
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
                
                // This is the critical part: sorting on every frame.
                newDrivers.sort((a,b) => (b.lap + b.pos) - (a.lap + a.pos));

                // Update car elements on track
                newDrivers.forEach((d, i) => {
                    const currentPos = d.pos;
                    const prev = lastPositions.current.find(lp => lp.id === d.id)?.pos || currentPos;
                    // Interpolate for smoother visual movement
                    const t = Math.min(1, 0.15 * (dt * 60));
                    
                    let displayPos;
                    // Handle lap crossover smoothly
                    if (currentPos < prev && prev > 0.9 && currentPos < 0.1) {
                        const dist = (1 - prev) + currentPos;
                        displayPos = prev + dist * t;
                        if(displayPos >= 1) displayPos -= 1;
                    } else {
                        displayPos = prev + (currentPos - prev) * t;
                    }
                    
                    const p = pathRef.current?.getPointAtLength(((displayPos % 1 + 1) % 1) * pathLen);
                    const g = document.getElementById('car-' + d.id);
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

    return (
        <div className="dashboard-app">
            <nav className="dashboard-nav dashboard-panel">
                <h1>Formula 1</h1>
                <div className="dashboard-link active">
                    <div className="dashboard-dot" style={{ background: '#253341' }}>1</div>
                    <div className="dashboard-lbl">Dashboard</div>
                </div>
                <div className="dashboard-link">
                    <div className="dashboard-dot" style={{ background: '#2a3946' }}></div>
                    <div className="dashboard-lbl">Track Map</div>
                </div>
                <div className="dashboard-link">
                    <div className="dashboard-dot" style={{ background: '#2a3946' }}></div>
                    <div className="dashboard-lbl">Standings</div>
                </div>
                <div className="dashboard-link">
                    <div className="dashboard-dot" style={{ background: '#2a3946' }}></div>
                    <div className="dashboard-lbl">Telemetry</div>
                </div>
            </nav>

            <div className="dashboard-content">
                <div className="dashboard-topbar">
                    <div className="dashboard-muted">São Paulo Grand Prix · Race</div>
                    <div className="dashboard-controls">
                        <button onClick={() => { setRunning(true); lastUpdate.current = performance.now(); }}>Play</button>
                        <button onClick={() => setRunning(false)} className="dashboard-btn-ghost">Pause</button>
                        <label className="dashboard-muted" style={{ marginLeft: '6px' }}>Speed</label>
                        <input type="range" min="0.25" max="4" step="0.25" value={speedFactor} onChange={(e) => setSpeedFactor(parseFloat(e.target.value))} />
                    </div>
                </div>

                <div className="dashboard-main">
                    <div className="dashboard-list dashboard-panel">
                        {drivers.map((d, i) => (
                            <div className="dashboard-driver" key={d.id}>
                                <div className="dashboard-badge" style={{ background: d.color }}>{i + 1}</div>
                                <div style={{ minWidth: '90px' }}>{d.id}</div>
                                <div className="dashboard-muted">L{d.lap}</div>
                                <div className="dashboard-time">{msToStr(d.time)}</div>
                            </div>
                        ))}
                    </div>

                    <div className="dashboard-track-area dashboard-panel">
                        <div className="track-map-header">
                            <div>
                                <div className="track-name">Red Bull Ring</div>
                                <div className="dashboard-muted">Spielberg, Austria</div>
                            </div>
                            <div className="lap-counter">
                                Lap <span className="current-lap">{currentLap}</span> / 71
                            </div>
                        </div>
                        <div className="track-map-main">
                           <svg id="trackSVG" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid meet">
                                <defs>
                                    <filter id="glow"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                                </defs>
                                <path ref={pathRef} id="trackPath" fill="none" stroke="#ffffff" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round"
                                    d="M180,200 C140,240 120,320 160,420 C200,520 300,440 420,480 C540,520 690,420 800,420 C940,420 1050,300 980,200 C920,120 740,150 620,90 C480,20 240,40 180,120 C180,120 220,160 180,200 Z" />
                                <path d="M180,200 C140,240 120,320 160,420 C200,520 300,440 420,480 C540,520 690,420 800,420 C940,420 1050,300 980,200 C920,120 740,150 620,90 C480,20 240,40 180,120 C180,120 220,160 180,200 Z"
                                    fill="none" stroke="#0f1720" strokeWidth="8" />
                                <g ref={carsLayerRef}>
                                    {initialDrivers.map(d => (
                                        <g key={d.id} id={`car-${d.id}`}>
                                            <circle className="driver-dot" r="8" fill={d.color}></circle>
                                            <text className="driver-label" x="0" y="-14">{d.id}</text>
                                        </g>
                                    ))}
                                </g>
                            </svg>
                        </div>
                        <div className="track-stats-footer">
                            <div className="stat-item">
                                <div className="stat-label">Turns</div>
                                <div className="stat-value">10</div>
                            </div>
                             <div className="stat-item">
                                <div className="stat-label">Full Throttle</div>
                                <div className="stat-value">70%</div>
                            </div>
                             <div className="stat-item">
                                <div className="stat-label">Downforce</div>
                                <div className="stat-value">Medium</div>
                            </div>
                             <div className="stat-item">
                                <div className="stat-label">Tyre Wear</div>
                                <div className="stat-value">High</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

    