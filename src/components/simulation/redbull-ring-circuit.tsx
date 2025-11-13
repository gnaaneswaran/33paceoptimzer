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

const RedBullRingDashboard = () => {
    const { drivers: contextDrivers, isRunning, isPaused, simulationSpeed, setSimulationSpeed, runSimulation, pauseSimulation, currentLap, setCurrentLap } = useSimulation();
    const [drivers, setDrivers] = useState(contextDrivers.map(d => ({...d, speed: 0, time: 0, lap: 1})));

    const pathRef = useRef<SVGPathElement>(null);
    const requestRef = useRef<number>();
    const lastUpdate = useRef<number>();
    const lastPositions = useRef(contextDrivers.map(d => ({ id: d.shortName, pos: d.lapProgress || 0, lap: 1, time: 0 })));
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        // This syncs the internal state if the context drivers change (e.g., on reset)
        const initialDriverData = contextDrivers.map(d => ({
            ...d,
            pos: d.lapProgress || 0,
            lap: 1,
            time: 0,
            speed: 0
        }));
        setDrivers(initialDriverData);
        lastPositions.current = initialDriverData.map(d => ({ id: d.shortName, pos: d.lapProgress || 0, lap: 1, time: 0}));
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
                let maxLapInFrame = currentLap;
                
                setDrivers(prevDrivers => {
                    const newDriverStates = prevDrivers.map((d, idx) => {
                        let lp = lastPositions.current.find(lp => lp.id === d.shortName)!;
                        const base = 0.015 + Math.sin((performance.now() / 2000) + idx * 2) * 0.002;
                        let newPos = lp.pos + base * dt * simulationSpeed;
                        let newLap = lp.lap;
                        let newTime = lp.time;
                        let newSpeed = (d as any).speed;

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
                        lp.lap = newLap;
                        lp.time = newTime;

                        if (newLap > maxLapInFrame) {
                            maxLapInFrame = newLap;
                        }

                        const speedFluctuation = (Math.sin(performance.now() / 500 + idx * 5) * 40) + (Math.random() * 20);
                        newSpeed = Math.max(80, Math.min(240, 160 + speedFluctuation));
                        
                        return { ...d, pos: newPos, lap: newLap, time: newTime, speed: newSpeed };
                    });

                    newDriverStates.sort((a,b) => (b.lap + (b as any).pos) - (a.lap + (a as any).pos));
                    
                    if (maxLapInFrame > currentLap) {
                        setCurrentLap(maxLapInFrame);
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

    const sortedDrivers = isMounted ? [...drivers].sort((a, b) => (b.lap + (b as any).pos) - (a.lap + (a as any).pos)) : [];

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
                                <div className="dashboard-muted ml-auto">L{d.lap}</div>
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
                           <svg id="trackSVG" viewBox="0 0 507.73479 424.50559" preserveAspectRatio="xMidYMid meet">
                                <defs>
                                    <filter id="glow"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                                </defs>
                                <path ref={pathRef} id="trackPath" fill="none" stroke="#ffffff" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round"
                                    d="m73.536 15.688c-14.435-4.0011-28.622-6.7248-45.138-9.0775-31.402-4.473-31.4-4.803-0.376 50.08 30.916 54.69 39.767 75.57 44.572 105.15 1.192 7.3369 2.9793 17.962 3.9708 23.611 0.99152 5.6492 3.404 20.068 5.3607 32.042 7.1661 43.852 21.79 92.7 47.7 159.33 4.1962 10.79 8.2623 22.823 9.0346 26.74 0.77229 3.9165 2.1988 8.6205 3.1702 10.453 2.9607 5.5862 18.116 6.0759 154.85 5.006 9.1413-0.0715 43.638 0.12422 76.66 0.43452 88.734 0.83382 117.19 0.56473 125.92-18.435 0.13444-0.27272 0.2529-0.55104 0.37031-0.83023 0.0148-0.0351 0.0304-0.07 0.0449-0.10518 0.13766-0.33428 0.27391-0.66868 0.38936-1.0113 3.0637-8.3207 3.0282-19.896 2.6904-35.957-0.93156-44.281-3.221-53.497-15.524-62.515-16.32-6.7748-39.551-12.248-57.763-16.802-29.086-7.2738-62.703-15.704-74.704-18.733-94.998-23.976-93.051-23.703-118.8-16.688-13.052 3.5564-14.936 4.5129-27.672 14.036-22.255 16.642-40.402 17.203-53.542 1.6574-7.067-8.3606-25.54-75.477-24.858-90.313 1.2252-26.642 27.751-39.966 54.426-27.337 63.772 30.194 81.594 36.096 104.25 34.529 29.688-2.0536 60.418-20.777 65.781-36.966 0.75703-1.4632 0.98851-2.9974 0.82058-4.5054 0.0442-2.0672-0.40326-4.0574-1.4076-5.9253-4.2435-7.8923-4.1076-7.8306-47.416-21.548-53.12-16.846-68.98-23.35-129.55-53.151-47.25-23.251-75.707-35.544-103.26-43.181z" />
                                <path d="m73.536 15.688c-14.435-4.0011-28.622-6.7248-45.138-9.0775-31.402-4.473-31.4-4.803-0.376 50.08 30.916 54.69 39.767 75.57 44.572 105.15 1.192 7.3369 2.9793 17.962 3.9708 23.611 0.99152 5.6492 3.404 20.068 5.3607 32.042 7.1661 43.852 21.79 92.7 47.7 159.33 4.1962 10.79 8.2623 22.823 9.0346 26.74 0.77229 3.9165 2.1988 8.6205 3.1702 10.453 2.9607 5.5862 18.116 6.0759 154.85 5.006 9.1413-0.0715 43.638 0.12422 76.66 0.43452 88.734 0.83382 117.19 0.56473 125.92-18.435 0.13444-0.27272 0.2529-0.55104 0.37031-0.83023 0.0148-0.0351 0.0304-0.07 0.0449-0.10518 0.13766-0.33428 0.27391-0.66868 0.38936-1.0113 3.0637-8.3207 3.0282-19.896 2.6904-35.957-0.93156-44.281-3.221-53.497-15.524-62.515-16.32-6.7748-39.551-12.248-57.763-16.802-29.086-7.2738-62.703-15.704-74.704-18.733-94.998-23.976-93.051-23.703-118.8-16.688-13.052 3.5564-14.936 4.5129-27.672 14.036-22.255 16.642-40.402 17.203-53.542 1.6574-7.067-8.3606-25.54-75.477-24.858-90.313 1.2252-26.642 27.751-39.966 54.426-27.337 63.772 30.194 81.594 36.096 104.25 34.529 29.688-2.0536 60.418-20.777 65.781-36.966 0.75703-1.4632 0.98851-2.9974 0.82058-4.5054 0.0442-2.0672-0.40326-4.0574-1.4076-5.9253-4.2435-7.8923-4.1076-7.8306-47.416-21.548-53.12-16.846-68.98-23.35-129.55-53.151-47.25-23.251-75.707-35.544-103.26-43.181z"
                                    fill="none" stroke="#0f1720" strokeWidth="8" />
                                <g>
                                    {isMounted && contextDrivers.map(d => (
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

const RedBullRingCircuit: React.FC<{ drivers: LeaderboardDriver[] }> = () => {
    return <RedBullRingDashboard />;
};

export { RedBullRingCircuit };
