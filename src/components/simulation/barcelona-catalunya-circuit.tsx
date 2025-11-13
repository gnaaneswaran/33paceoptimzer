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

const BarcelonaCatalunyaDashboard = () => {
    const { 
        drivers: contextDrivers, 
        isRunning, 
        isPaused, 
        simulationSpeed, 
        setSimulationSpeed, 
        runSimulation, 
        pauseSimulation, 
        currentLap, 
        setCurrentLap,
        simulationConfig
    } = useSimulation();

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

    if (!isMounted) {
        return <div className="w-full h-full flex items-center justify-center">Loading Circuit...</div>;
    }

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
                    <div className="dashboard-muted">Circuit de Barcelona-Catalunya · Race</div>
                    <div className="dashboard-controls">
                        <button onClick={runSimulation}>Play</button>
                        <button onClick={pauseSimulation} className="dashboard-btn-ghost">Pause</button>
                        <label className="dashboard-muted" style={{ marginLeft: '6px' }}>Speed</label>
                        <input type="range" min="0.25" max="4" step="0.25" value={simulationSpeed} onChange={(e) => setSimulationSpeed(parseFloat(e.target.value))} />
                    </div>
                </div>

                <div className="dashboard-main">
                    <div className="dashboard-list dashboard-panel">
                        {sortedDrivers.map((d: any, i) => (
                            <div className="dashboard-driver" key={d.shortName}>
                                <div className="dashboard-badge" style={{ background: d.teamColor }}>{i + 1}</div>
                                <Image src={DRIVER_IMG} alt={d.shortName} width={40} height={40} className="rounded-full" data-ai-hint="driver portrait" />
                                <div style={{ minWidth: '60px' }}>{d.shortName}</div>
                                <Speedometer speed={d.speed} />
                                <div className="dashboard-muted ml-auto">L{d.lap || 1}</div>
                                <div className="dashboard-time">{msToStr(d.time || 0)}</div>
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
                                viewBox="0 0 525 350"
                            >
                                <path
                                ref={pathRef}
                                d="M430.35 12.247 C440.75 10.047 450.35 16.847 456.451 24.647 C465.15 36.247 470.25 49.947 475.75 63.247 C477.95 68.147 479.35 73.847 483.65 77.447 C488.049 78.847 492.25 75.747 496.549 76.547 C499.35 77.347 501.75 79.347 503.05 81.947 C506.85 89.247 509.25 97.147 510.85 105.247 C511.151 109.847 511.05 114.447 510.85 119.047 C509.35 128.847 504.25 138.347 496.151 144.147 C491.05 148.147 485.05 150.847 479.15 153.347 L151.35 304.347 C146.65 306.447 142.15 309.047 137.15 310.147 C133.25 310.247 128.95 310.747 125.45 308.747 C121.15 306.847 118.55 302.947 115.95 299.247 C111.55 293.547 107.05 287.047 99.95 284.447 C95.95 284.547 91.45 283.547 87.75 285.547 C81.65 288.347 75.35 291.147 68.55 291.447 C61.15 291.947 53.35 291.947 46.45 288.847 C34.05 284.247 24.25 274.247 18.75 262.347 C12.75 250.047 10.55 235.647 14.35 222.347 C17.65 207.947 27.95 195.847 40.45 188.447 C45.85 185.247 51.65 182.947 57.25 180.247 L117.55 151.547 C122.35 149.347 127.95 147.347 133.15 149.247 C141.05 151.347 145.45 159.247 147.45 166.647 C150.95 181.147 147.65 197.447 137.85 208.847 C133.05 214.547 126.05 217.347 119.55 220.647 L86.15 238.147 C84.15 239.447 82 241.447 82.45 244.147 C81.85 247.647 85.15 250.447 88.35 250.847 C95.75 252.347 103.35 252.747 110.85 253.847 C114.65 255.047 118.75 254.347 122.55 255.647 C128.45 256.147 134.25 257.547 140.15 257.547 C156.25 260.447 173.55 258.847 188.05 250.947 L213.45 239.147 C216.25 237.647 219.05 234.847 218.15 231.347 C216.55 225.647 213.45 220.547 211.85 214.947 C210.15 207.047 211.65 199.047 211.35 191.047 C213.05 182.147 212.25 173.047 213.95 164.247 C214.45 159.847 213.55 155.447 214.65 151.147 C216.05 145.147 214.85 138.947 215.95 132.847 C216.25 125.147 219 116.847 225.65 112.247 C232.35 106.847 241.45 105.847 249.65 107.147 C256.45 106.847 263.05 109.047 269.75 108.547 C274.05 108.247 278.25 110.047 282.65 109.947 C288.35 109.647 294.05 110.947 299.75 111.347 C303.85 111.447 307.95 111.447 311.95 112.347 C316.55 113.347 321.25 112.147 325.75 113.247 C331.95 114.647 338.45 113.647 344.65 115.047 C350.35 116.447 356.35 114.847 362.05 116.347 C366.75 117.547 371.75 116.047 376.45 117.147 C383.451 118.547 390.551 117.647 397.45 119.147 C401.85 120.147 406.45 119.147 410.75 120.247 C415.65 121.647 420.45 122.147 425.25 121.847 C426.85 121.047 427.95 119.547 428.95 118.047 C428.95 115.847 427.15 114.047 426.15 112.147 L407.05 85.347 C402.35 78.847 394.05 75.847 386.25 76.747 C377.45 75.747 368.75 70.847 364.55 62.947 C357.55 51.047 360.75 34.047 372.25 26.247 C378.05 22.047 385.25 20.547 392.15 19.747 L430.35 12.247 Z"
                                stroke="#FFF"
                                strokeWidth="9"
                                fill="none"
                                strokeLinejoin="round" />
                                <g>
                                    {contextDrivers.map(d => (
                                        <g key={d.shortName} id={`car-${d.shortName}`}>
                                            <circle className="driver-dot" r="8" fill={d.teamColor}></circle>
                                            <text className="driver-label" x="0" y="-14">{d.shortName}</text>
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


export const BarcelonaCatalunyaCircuit: React.FC<{ drivers: LeaderboardDriver[] }> = () => {
    return <BarcelonaCatalunyaDashboard />;
};
    
