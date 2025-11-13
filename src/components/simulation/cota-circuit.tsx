"use client";

import React, { useState, useEffect, useRef } from 'react';
import type { LeaderboardDriver } from '@/data/leaderboard';
import { useSimulation } from '@/context/simulation-context';
import Image from 'next/image';
import Speedometer from './speedometer';

const DRIVER_IMG = "https://picsum.photos/seed/driver/40/40";

const msToStr = (ms: number) => {
    if (ms === 0) return "-:--.---";
    const totalSeconds = ms / 1000;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    const milliseconds = Math.floor(ms % 1000);
    return `${minutes.toString().padStart(1, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
}

const CotaDashboard = () => {
    const { drivers: contextDrivers, isRunning, isPaused, simulationSpeed, setSimulationSpeed, runSimulation, pauseSimulation, currentLap, setCurrentLap } = useSimulation();
    
    const [drivers, setDrivers] = useState(contextDrivers.map(d => ({...d, speed: 0, time: 0, lap: 1})));
    const [isMounted, setIsMounted] = useState(false);
    
    const pathRef = useRef<SVGPathElement>(null);
    const requestRef = useRef<number>();
    const lastUpdate = useRef<number>();
    const lastPositions = useRef(contextDrivers.map(d => ({ id: d.shortName, pos: d.lapProgress || 0 })));

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        setDrivers(contextDrivers.map(d => ({...d, speed: 0, time: 0, lap: 1})));
        lastPositions.current = contextDrivers.map(d => ({ id: d.shortName, pos: d.lapProgress || 0 }));
    }, [contextDrivers]);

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

            if (isRunning && !isPaused) {
                setDrivers(prevDrivers => {
                    const newDriverStates = prevDrivers.map((d: any, idx) => {
                        let lp = lastPositions.current.find(lp => lp.id === d.shortName)!;
                        const base = 0.015 + Math.sin((performance.now() / 2000) + idx * 2) * 0.002;
                        let newPos = lp.pos + base * dt * simulationSpeed;
                        let newLap = d.lap || 1;
                        let newTime = d.time || 0;
                        let newSpeed = d.speed || 0;

                        if (newPos >= 1) {
                            newPos -= 1;
                            newLap += 1;
                            newTime = 85000 + (Math.random() * 5000);
                        }
                        
                        const p = pathRef.current?.getPointAtLength(((newPos % 1 + 1) % 1) * pathLen);
                        const g = document.getElementById(`car-${d.shortName}`);
                        if (g && p) {
                            g.setAttribute('transform', `translate(${p.x},${p.y})`);
                        }
                        
                        lp.pos = newPos;

                        const speedFluctuation = (Math.sin(performance.now() / 500 + idx * 5) * 40) + (Math.random() * 20);
                        newSpeed = Math.max(80, Math.min(240, 160 + speedFluctuation));
                        
                        return { ...d, pos: newPos, lap: newLap, time: newTime, speed: newSpeed };
                    });

                    newDriverStates.sort((a:any,b:any) => (b.lap + b.pos) - (a.lap + a.pos));

                    const maxLap = Math.max(...newDriverStates.map(d => d.lap));
                    if (maxLap > currentLap) {
                        setCurrentLap(maxLap);
                    }

                    return newDriverStates;
                });
            }
            
            requestRef.current = requestAnimationFrame(render);
        };
        
        requestRef.current = requestAnimationFrame(render);
        return () => {
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [isRunning, isPaused, simulationSpeed, isMounted, currentLap, setCurrentLap]);

    const sortedDrivers = isMounted ? [...drivers].sort((a: any, b: any) => (b.lap + b.pos) - (a.lap + a.pos)) : [];


    return (
        <div className="dashboard-app w-full h-full">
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
                    <div className="dashboard-muted">Circuit of The Americas · Race</div>
                    <div className="dashboard-controls">
                        <button onClick={runSimulation}>Play</button>
                        <button onClick={pauseSimulation} className="dashboard-btn-ghost">Pause</button>
                        <label className="dashboard-muted" style={{ marginLeft: '6px' }}>Speed</label>
                        <input type="range" min="0.25" max="4" step="0.25" value={simulationSpeed} onChange={(e) => setSimulationSpeed(parseFloat(e.target.value))} />
                    </div>
                </div>

                <div className="dashboard-main">
                    <div className="dashboard-list dashboard-panel">
                        {isMounted && sortedDrivers.map((d: any, i) => (
                            <div className="dashboard-driver" key={d.shortName}>
                                <div className="dashboard-badge" style={{ background: d.teamColor }}>{i + 1}</div>
                                <Image src={DRIVER_IMG} alt={d.shortName} width={40} height={40} className="rounded-full" data-ai-hint="driver portrait" />
                                <div style={{ minWidth: '60px' }}>{d.shortName}</div>
                                <Speedometer speed={d.speed} />
                                <div className="dashboard-muted ml-auto">L{d.lap || 1}</div>
                                <div className="dashboard-time">{msToStr(d.time)}</div>
                            </div>
                        ))}
                    </div>

                    <div className="dashboard-track-area dashboard-panel">
                        <div className="track-map-header">
                            <div>
                                <div className="track-name">Circuit of The Americas</div>
                                <div className="dashboard-muted">Austin, USA</div>
                            </div>
                            <div className="lap-counter">
                                Lap <span className="current-lap">{currentLap}</span> / 56
                            </div>
                        </div>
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
                                    {isMounted && contextDrivers.map((d: any) => (
                                        <g key={d.shortName} id={`car-${d.shortName}`}>
                                            <circle className="driver-dot" r="8" fill={d.teamColor}></circle>
                                            <text className="driver-label" x="0" y="-14">{d.shortName}</text>
                                        </g>
                                    ))}
                                </g>
                            </svg>
                        </div>
                        <div className="track-stats-footer">
                            <div className="stat-item">
                                <div className="stat-label">Turns</div>
                                <div className="stat-value">20</div>
                            </div>
                             <div className="stat-item">
                                <div className="stat-label">Full Throttle</div>
                                <div className="stat-value">65%</div>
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


export const CotaCircuit: React.FC<{ drivers: LeaderboardDriver[] }> = () => {
    return <CotaDashboard />;
};

