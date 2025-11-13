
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

export default function DashboardPage() {
    const [drivers, setDrivers] = useState(initialDrivers);
    const [running, setRunning] = useState(false);
    const [speedFactor, setSpeedFactor] = useState(1);
    const [isMounted, setIsMounted] = useState(false);
    
    const pathRef = useRef<SVGPathElement>(null);
    const requestRef = useRef<number>();
    const lastUpdate = useRef<number>();
    const lastPositions = useRef(drivers.map(d => ({ id: d.id, pos: d.pos })));

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted) return;

        const pathLen = pathRef.current?.getTotalLength();
        if (!pathLen) return;

        const render = (now: number) => {
            if (lastUpdate.current === undefined) {
                lastUpdate.current = now;
            }
            const dtMs = now - lastUpdate.current;
            const dt = dtMs / 1000;
            lastUpdate.current = now;

            if (running) {
                const newDriverStates = drivers.map((d, idx) => {
                    let lp = lastPositions.current.find(lp => lp.id === d.id)!;
                    const base = 0.015 + Math.sin((performance.now() / 2000) + idx * 2) * 0.002;
                    let newPos = lp.pos + base * dt * speedFactor;
                    let newLap = d.lap;
                    let newTime = d.time;

                    if (newPos >= 1) {
                        newPos -= 1;
                        newLap += 1;
                        newTime = 85000 + (Math.random() * 5000);
                    }
                    
                    const p = pathRef.current?.getPointAtLength(((newPos % 1 + 1) % 1) * pathLen);
                    const g = document.getElementById(`car-${d.id}`);
                    if (g && p) {
                        g.setAttribute('transform', `translate(${p.x},${p.y})`);
                    }
                    
                    lp.pos = newPos;
                    
                    return { ...d, pos: newPos, lap: newLap, time: newTime };
                });

                newDriverStates.sort((a,b) => (b.lap + a.pos) - (a.lap + a.pos));
                setDrivers(newDriverStates);
            }
            
            requestRef.current = requestAnimationFrame(render);
        };
        
        requestRef.current = requestAnimationFrame(render);
        return () => {
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [running, speedFactor, isMounted, drivers]);

    const currentLap = isMounted ? Math.max(...drivers.map(d => d.lap)) : 1;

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
                    <div className="dashboard-muted">Circuit de Barcelona-Catalunya · Race</div>
                    <div className="dashboard-controls">
                        <button onClick={() => { setRunning(true); }}>Play</button>
                        <button onClick={() => setRunning(false)} className="dashboard-btn-ghost">Pause</button>
                        <label className="dashboard-muted" style={{ marginLeft: '6px' }}>Speed</label>
                        <input type="range" min="0.25" max="4" step="0.25" value={speedFactor} onChange={(e) => setSpeedFactor(parseFloat(e.target.value))} />
                    </div>
                </div>

                <div className="dashboard-main">
                    <div className="dashboard-list dashboard-panel">
                        {isMounted && drivers.map((d, i) => (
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
                                <div className="track-name">Circuit de Barcelona-Catalunya</div>
                                <div className="dashboard-muted">Montmeló, Spain</div>
                            </div>
                            <div className="lap-counter">
                                Lap <span className="current-lap">{currentLap}</span> / 66
                            </div>
                        </div>
                        <div className="track-map-main">
                           <svg
                                id="trackSVG"
                                preserveAspectRatio="xMidYMid meet"
                                viewBox="0 0 525.094 350.093"
                            >
                                <defs>
                                    <filter id="glow"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                                </defs>
                                <g strokeWidth="2.5" strokeMiterlimit="10">
                                    <polygon
                                        stroke="#FFFFFF"
                                        points="0.047 0.047 525.05 0.047 525.05 350.05 0.047 350.05"
                                        fill="#0f1112"
                                    />
                                    <path
                                        ref={pathRef}
                                        id="trackPath"
                                        stroke="#FFFFFF"
                                        strokeWidth="8"
                                        fill="none"
                                        d="m430.35 12.247c10.4-2.2 20 4.6 26.101 12.4 8.699 11.6 13.8 25.3 19.3 38.6 2.2 4.9 3.6 10.6 7.9 14.2 4.399 1.4 8.6-1.7 12.899-0.9 2.8 0.8 5.2 2.8 6.5 5.4 3.8 7.3 6.2 15.2 7.8 23.3 0.301 4.6 0.2 9.2 0 0 13.8-1.5 9.8-6.6 19.3-14.699 25.1-5.101 4-11.101 6.7-17 9.2-109.3 50.4-218.6 100.7-327.9 151-4.7 2.1-9.2 4.699-14.2 5.801-3.9 0.1-8.2 0.6-11.7-1.4-4.3-1.9-6.9-5.9-9.5-9.6-4.4-5.701-8.9-12.201-16-14.801-4 0.1-8.5-0.9-12.2 1.1-6.1 2.801-12.4 5.6-19.2 5.9-7.4 0.5-15.2 0.5-22.1-2.6-12.4-4.6-22.2-14.6-27.7-26.5-6-12.301-8.2-26.701-4.4-40 3.3-14.4 13.6-26.5 26.1-33.9 5.4-3.199 11.2-5.5 16.8-8.199 20.1-9.701 40.3-18.901 60.3-28.701 4.8-2.2 10.4-4.2 15.6-2.3 7.9 2.1 12.3 10 14.3 17.4 3.5 14.499 0.2 30.8-9.6 42.2-4.8 5.699-11.8 8.5-18.3 11.799-11 6-22.4 11.4-33.4 17.5-2 1.301-4.2 3.301-3.8 6-0.6 3.5 2.7 6.301 5.9 6.701 7.4 1.5 15 1.9 22.5 3 3.8 1.199 7.9 0.5 11.7 1.799 5.9 0.5 11.7 1.9 17.6 1.9 16.1 2.9 33.4 1.301 47.9-6.6 6.1-2.9 12.2-5.6 18.1-8.801 2.8-1.5 5.6-4.299 4.7-7.799-1.6-5.701-4.7-10.801-6.3-16.4-1.7-7.9-0.2-15.9-0.5-23.9 1.7-8.9 0.9-18 2.6-26.799 0.5-4.4-0.4-8.8 0.7-13.1 1.4-6 0.2-12.2 1.4-18.3 0.3-7.7 3-16 9.6-20.6 6.7-5.4 15.8-6.3 24-5 6.8-0.3 13.3 1.9 20 1.4 4.3-0.3 8.5 1.5 12.9 1.4 5.7-0.3 11.3 0.9 17 1.3 4.101 0.1 8.2 0.1 12.2 1 4.6 1 9.3-0.2 13.8 0.9 6.2 1.4 12.7 0.4 18.9 1.6 5.7 1.4 11.7-0.1 17.399 1.5 4.7 1.2 9.601-0.2 14.3 0.9 7.001 1.4 14.101 0.5 21 2 4.4 0.8 9-0.2 13.4 0.8 3.9 0.9 8 1.2 12 0.8 1.6-0.8 2.7-2.3 3.7-3.8 0-2.2-1.8-4-2.8-5.9-6.301-9-12.7-17.9-19.101-26.8-4.699-6.5-13-9.5-20.8-8.6-8.8-1-17.5-5.9-21.7-13.8-7-11.9-3.8-28.9 7.7-36.7 5.8-4.2 13-5.7 19.9-6.5 8.7-2.2 17.6-3 26.3-5.1 7.4-1.303 14.8-2.303 22.1-4.303z"
                                    />
                                </g>
                                <g>
                                    {isMounted && initialDrivers.map(d => (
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
                                <div className="stat-value">16</div>
                            </div>
                             <div className="stat-item">
                                <div className="stat-label">Full Throttle</div>
                                <div className="stat-value">55%</div>
                            </div>
                             <div className="stat-item">
                                <div className="stat-label">Downforce</div>
                                <div className="stat-value">High</div>
                            </div>
                             <div className="stat-item">
                                <div className="stat-label">Tyre Wear</div>
                                <div className="stat-value">Medium</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
    

    
