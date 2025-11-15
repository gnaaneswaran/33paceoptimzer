
"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { LeaderboardDriver } from '@/data/leaderboard';
import { useSimulation } from '@/context/simulation-context';
import { motion } from 'framer-motion';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from '../ui/button';

const msToStr = (ms: number) => {
    if (ms === 0) return "-:--.---";
    const totalSeconds = ms / 1000;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    const milliseconds = Math.floor(ms % 1000);
    return `${minutes.toString().padStart(1, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
}

const tyreWearLimits = {
    'S': { base: 18, window: 4 },
    'M': { base: 28, window: 6 },
    'H': { base: 40, window: 8 },
};


const CotaDashboard = () => {
    const { 
        drivers, 
        setDrivers, 
        isRunning, 
        isPaused, 
        simulationSpeed, 
        currentLap, 
        setCurrentLap, 
        requestPitStop, 
        simulationConfig,
        safetyCar,
        setSafetyCar,
        flagStatus,
        setFlagStatus,
        clearWreck
    } = useSimulation();
    
    const [isMounted, setIsMounted] = useState(false);
    
    const pathRef = useRef<SVGPathElement>(null);
    const lastUpdate = useRef<number>();
    const animationFrameIdRef = useRef<number>();

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const renderLoop = useCallback((now: number) => {
        if (lastUpdate.current === undefined) {
            lastUpdate.current = now;
        }
        const dtMs = now - lastUpdate.current;
        const dt = dtMs / 1000;
        lastUpdate.current = now;

        const pathLen = pathRef.current?.getTotalLength();
        if (!pathLen) {
            animationFrameIdRef.current = requestAnimationFrame(renderLoop);
            return;
        };

        if (flagStatus !== 'Red Flag') {
            setDrivers(prevDrivers => {
                let racePaceMultiplier = 1;
                if (flagStatus === 'Safety Car' || flagStatus === 'Double Yellow') {
                    racePaceMultiplier = 0.5;
                } else if (flagStatus === 'Yellow Flag') {
                    racePaceMultiplier = 0.8;
                }

                if (safetyCar) {
                     let { lapProgress, lap } = safetyCar;
                     const base = 0.015 * 0.5; // SC speed
                     lapProgress += base * dt * simulationSpeed;
                     if (lapProgress >= 1) {
                         lapProgress -= 1;
                         lap += 1;
                     }
                     setSafetyCar({ ...safetyCar, lap, lapProgress });
                     const scElement = document.getElementById(`car-SC`);
                     if (scElement && pathRef.current) {
                        const p = pathRef.current.getPointAtLength(((lapProgress % 1 + 1) % 1) * pathLen);
                        scElement.setAttribute('transform', `translate(${p.x},${p.y})`);
                     }
                }

                const updatedDrivers = prevDrivers.map((d, idx) => {
                   let { lapProgress, lap, time, tyreAge, pitStatus, pitStopTimer, speedBoost, tyre, targetPitLap, pitStopsMade, pitStops, status } = d as any;
                    
                    // Telemetry simulation
                    const speedFluctuation = (Math.sin(performance.now() / 500 + idx * 5) * 40) + (Math.random() * 20);
                    const speed = Math.max(80, Math.min(330, 250 + speedFluctuation * racePaceMultiplier));
                    const throttle = speed > 300 ? 100 : 80 + Math.random() * 20;
                    const brake = speed < 120 ? 100 : Math.random() * 10;
                    const gear = Math.min(8, Math.floor(speed/40) + 1);
                    const rpm = 8000 + (speed/330) * 4000 + Math.random() * 500;
                    const drsOpen = speed > 300 && racePaceMultiplier > 0.9;
                    const tyreTemps = {
                        FL: 95 + (speed/330 * 10) + Math.random() * 5,
                        FR: 96 + (speed/330 * 10) + Math.random() * 5,
                        RL: 100 + (speed/330 * 15) + Math.random() * 5,
                        RR: 101 + (speed/330 * 15) + Math.random() * 5,
                    };

                    if (status === 'crashed') {
                        const p = pathRef.current?.getPointAtLength(((lapProgress % 1 + 1) % 1) * pathLen);
                        const g = document.getElementById(`car-${d.shortName}`);
                         if (g && p) {
                            g.setAttribute('transform', `translate(${p.x},${p.y})`);
                        }
                        return {...d, speed: 0, rpm: 0, throttle: 0, brake: 100};
                    }

                    const basePitTime = 20000;
                    const dynamicPitTime = basePitTime / simulationSpeed;

                    if (pitStatus === 'pitting') {
                        pitStopTimer -= dtMs;
                        if (pitStopTimer <= 0) {
                            pitStatus = 'exiting';
                            tyreAge = 0;
                            speedBoost = 1.2;
                            tyre = 'H';
                            pitStopsMade = (pitStopsMade || 0) + 1;
                            pitStops.push({ lap: lap, pitTime: dynamicPitTime });

                            const nextTyreLimits = tyreWearLimits[tyre as keyof typeof tyreWearLimits];
                            targetPitLap = lap + nextTyreLimits.base + Math.floor(Math.random() * nextTyreLimits.window) - (nextTyreLimits.window / 2);
                        }
                    } else if (pitStatus === 'exiting') {
                        speedBoost -= dt / 5;
                        if (speedBoost <= 1) {
                            speedBoost = 1;
                            pitStatus = 'none';
                        }
                    }
                    
                    if (pitStatus !== 'pitting') {
                        const tyreWearFactor = 1 - Math.min(0.2, (tyreAge || 0) * 0.005);
                        const base = (0.015 + Math.sin((performance.now() / 2000) + idx * 2) * 0.002) * (speedBoost || 1) * tyreWearFactor;
                        
                        lapProgress += base * dt * simulationSpeed * racePaceMultiplier;

                        if (lapProgress >= 1) {
                            lapProgress -= 1;
                            lap = (lap || 1) + 1;
                            time = 95000 + (Math.random() * 5000);
                            tyreAge = (tyreAge || 0) + 1;

                            if ((lap >= targetPitLap || flagStatus === 'Safety Car') && pitStatus === 'none' && (lap < simulationConfig.totalLaps - 5)) {
                                if(Math.random() > (flagStatus === 'Safety Car' ? 0.3 : 0.8)) {
                                    pitStatus = 'requested';
                                }
                            }

                            if (pitStatus === 'requested') {
                                pitStatus = 'pitting';
                                pitStopTimer = dynamicPitTime;
                                lapProgress = 0.001; 
                            }
                        }
                    }
                    
                    const p = pathRef.current?.getPointAtLength(((lapProgress % 1 + 1) % 1) * pathLen);
                    const g = document.getElementById(`car-${d.shortName}`);
                    if (g && p) {
                        g.setAttribute('transform', `translate(${p.x},${p.y})`);
                    }

                    return { ...d, lapProgress, lap, time, tyreAge, pitStatus, pitStopTimer, speedBoost, tyre, targetPitLap, pitStopsMade, pitStops, speed, rpm, throttle, brake, gear, drsOpen, tyreTemps };
                });
                
                const sortedForRank = [...updatedDrivers].filter(d => d.status !== 'crashed').sort((a:any,b:any) => ((b.lap - 1) + b.lapProgress) - ((a.lap - 1) + a.lapProgress));

                const finalDrivers = updatedDrivers.map((driver: any, index: number) => {
                     if (driver.status === 'crashed') return { ...driver, rank: 99, gap: -1 };

                    const rank = sortedForRank.findIndex(d => d.shortName === driver.shortName);
                    const leader = sortedForRank[0];

                    let gap = 0;
                    if (rank > 0) {
                        const leaderTotalProgress = (leader.lap - 1) + leader.lapProgress;
                        const currentTotalProgress = (driver.lap - 1) + driver.lapProgress;
                        gap = (leaderTotalProgress - currentTotalProgress) * 95;
                    }

                    return {
                        ...driver,
                        rank: rank + 1,
                        gain: (driver.initialPos || index + 1) - (rank + 1),
                        gap: gap,
                    };
                });
                
                const maxLap = Math.max(0, ...finalDrivers.filter(d => d.status !== 'crashed').map((d:any) => d.lap || 0));
                if (maxLap > currentLap) {
                    Promise.resolve().then(() => setCurrentLap(maxLap));
                }
                
                return finalDrivers;
            });
        } else {
             // If paused, still update car positions on SVG without changing data
             drivers.forEach(d => {
                const p = pathRef.current?.getPointAtLength(((d.lapProgress! % 1 + 1) % 1) * pathLen);
                const g = document.getElementById(`car-${d.shortName}`);
                if (g && p) {
                    g.setAttribute('transform', `translate(${p.x},${p.y})`);
                }
             });
        }
       
       animationFrameIdRef.current = requestAnimationFrame(renderLoop);
    }, [setDrivers, simulationSpeed, flagStatus, safetyCar, setSafetyCar, simulationConfig.totalLaps, currentLap, setCurrentLap, drivers]);

    useEffect(() => {
        if (isRunning && !isPaused) {
            lastUpdate.current = performance.now();
            animationFrameIdRef.current = requestAnimationFrame(renderLoop);
        } else {
            if (animationFrameIdRef.current) {
                cancelAnimationFrame(animationFrameIdRef.current);
            }
        }
        return () => {
            if (animationFrameIdRef.current) {
                cancelAnimationFrame(animationFrameIdRef.current);
            }
        };
    }, [isRunning, isPaused, renderLoop]);

    const sortedDrivers = isMounted ? [...drivers].sort((a:any,b:any) => a.rank - b.rank) : [];
    const hasCrashedCars = drivers.some(d => d.status === 'crashed');

    return (
        <div className="w-full h-full flex gap-4">
            <div className="sim-leaderboard no-scrollbar">
                <div className="sim-lb-header">
                    <div className="pos">POS</div>
                    <div className="gain">+/-</div>
                    <div className="driver">DRIVER</div>
                    <div className="tyre-col">TYRE</div>
                    <div className="gap">GAP</div>
                    <div className="lap-time">LAST LAP</div>
                    <div className="pit-col">PIT</div>
                </div>
                {sortedDrivers.map((d: any, i) => (
                     <motion.div layoutId={d.shortName} className="sim-lb-row" key={d.shortName}>
                        <div className="team-bar" style={{background: d.teamColor}}></div>
                        <div className="pos">{d.status === 'crashed' ? 'DNF' : d.rank}</div>
                        <div className={`gain ${d.gain > 0 ? 'text-green-400' : d.gain < 0 ? 'text-red-400' : ''}`}>
                             {d.status === 'crashed' ? '' : d.gain > 0 ? `+${d.gain}` : d.gain < 0 ? d.gain : '-'}
                        </div>
                        <div className="driver">{d.shortName}</div>
                        <div className="tyre-col">{d.tyre}</div>
                        <div className="gap">{d.status === 'crashed' ? 'CRASH' : (d.gap > 0 ? `+${d.gap.toFixed(3)}` : 'Leader')}</div>
                        <div className="lap-time">{d.status === 'crashed' ? '' : msToStr(d.time || 0)}</div>
                        <div className="pit-col">
                           <button 
                             onClick={() => requestPitStop(d.shortName)}
                             disabled={d.pitStatus !== 'none' || d.status === 'crashed'}
                             className={`btn-pit ${d.pitStatus === 'pitting' ? 'pit-status-pitting' : ''}`}
                           >
                            {d.pitStatus === 'pitting' ? `${Math.ceil(d.pitStopTimer / 1000)}s` : d.pitStatus === 'requested' ? 'IN LAP' : 'PIT'}
                           </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="dashboard-track-area dashboard-panel flex-1">
                 <div className="track-map-header items-start">
                    <div className="flex-1">
                        <div className="track-name">Circuit of The Americas</div>
                        <div className="dashboard-muted">Austin, USA</div>
                    </div>
                     <div className="flex flex-col items-end gap-2">
                        <div className="lap-counter">
                            Lap <span className="current-lap">{currentLap}</span> / {simulationConfig.totalLaps}
                        </div>
                         <Select onValueChange={(value) => setFlagStatus(value as any)} value={flagStatus}>
                            <SelectTrigger className="w-[180px] h-8 text-xs">
                                <SelectValue placeholder="Safety Options" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="None">Race Control: Clear</SelectItem>
                                <SelectItem value="Yellow Flag">Yellow Flag</SelectItem>
                                <SelectItem value="Double Yellow">Double Yellow</SelectItem>
                                <SelectItem value="Safety Car">Safety Car</SelectItem>
                                <SelectItem value="Red Flag">Red Flag</SelectItem>
                            </SelectContent>
                        </Select>
                         {hasCrashedCars && <Button onClick={clearWreck} size="sm" variant="destructive">Clear Wreck</Button>}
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
                            {isMounted && drivers.map((d: any) => (
                                <g key={d.shortName} id={`car-${d.shortName}`}>
                                    <circle className="driver-dot" r="8" fill={d.teamColor}></circle>
                                    <text className="driver-label" x="0" y="-14">{d.shortName}</text>
                                </g>
                            ))}
                             {safetyCar && (
                                 <g id="car-SC">
                                    <circle className="driver-dot" r="8" fill="#FFC800"></circle>
                                    <text className="driver-label" x="0" y="-14">SC</text>
                                </g>
                            )}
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
    );
}


export const CotaCircuit: React.FC<{ drivers: LeaderboardDriver[] }> = () => {
    return <CotaDashboard />;
};

    