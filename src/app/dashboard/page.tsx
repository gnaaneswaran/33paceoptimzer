
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const initialDrivers = [
  { id: 'ALO', color: '#b07cff', pos: 0.15, lap: 1, speed: 0, time: 0 },
  { id: 'NOR', color: '#ff8a00', pos: 0, lap: 1, speed: 0, time: 0 },
  { id: 'VER', color: '#3da1ff', pos: 0.05, lap: 1, speed: 0, time: 0 },
  { id: 'HAM', color: '#4ae05a', pos: 0.1, lap: 1, speed: 0, time: 0 },
  { id: 'LEC', color: '#00d1ff', pos: 0.2, lap: 1, speed: 0, time: 0 },
  { id: 'SAI', color: '#ffd166', pos: 0.25, lap: 1, speed: 0, time: 0 }
];

const msToStr = (ms: number) => {
    const totalSeconds = ms / 1000;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    const milliseconds = Math.floor(ms % 1000);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
}

export default function DashboardPage() {
    const [drivers, setDrivers] = useState(initialDrivers);
    const [running, setRunning] = useState(true);
    const [speedFactor, setSpeedFactor] = useState(1);
    
    const pathRef = useRef<SVGPathElement>(null);
    const carsLayerRef = useRef<SVGGElement>(null);
    const requestRef = useRef<number>();
    const lastUpdate = useRef<number>(performance.now());
    const lastPositions = useRef(drivers.map(d => d.pos));

    useEffect(() => {
        const pathLen = pathRef.current?.getTotalLength();
        if (!pathLen) return;

        const render = (now: number) => {
            const dtMs = now - lastUpdate.current;
            const dt = dtMs / 1000;
            lastUpdate.current = now;

            setDrivers(prevDrivers => {
                if (!running) return prevDrivers;

                const newDrivers = prevDrivers.map((d, idx) => {
                    const base = 0.015 + Math.sin((performance.now() / 1000) + idx) * 0.002;
                    let newPos = d.pos + base * dt * speedFactor;
                    let newLap = d.lap;
                    if (newPos >= 1) {
                        newPos = newPos - 1;
                        newLap += 1;
                    }
                    const time = Math.max(90000 * (1 - 0.25 * Math.cos(newPos * Math.PI * 2)), 85000) * (1 + (Math.random() - 0.5) * 0.01);
                    return { ...d, pos: newPos, lap: newLap, time };
                });
                
                newDrivers.sort((a,b) => (b.lap + b.pos) - (a.lap + a.pos));

                // Update car elements on track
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

    const sortedDrivers = [...drivers].sort((a,b) => (b.lap + b.pos) - (a.lap + a.pos));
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
                        {sortedDrivers.map((d, i) => (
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
                                    d="M180,120 C240,40 480,20 620,90 C740,150 920,120 980,200 C1050,300 940,420 800,420 C690,420 540,520 420,480 C300,440 200,520 160,420 C120,320 140,240 180,200 C220,160 180,120 180,120 Z" />
                                <path d="M180,120 C240,40 480,20 620,90 C740,150 920,120 980,200 C1050,300 940,420 800,420 C690,420 540,520 420,480 C300,440 200,520 160,420 C120,320 140,240 180,200 C220,160 180,120 180,120 Z"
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

    