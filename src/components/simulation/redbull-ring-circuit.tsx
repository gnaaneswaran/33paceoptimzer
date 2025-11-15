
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


const RedBullRingDashboard = () => {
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

    const pathRef = useRef<SVGPathElement>(null);
    const lastUpdate = useRef<number>();
    const animationFrameIdRef = useRef<number>();
    const [isMounted, setIsMounted] = useState(false);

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
        }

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

                const updatedDrivers = prevDrivers.map((d: any, idx) => {
                    let { lapProgress, lap, time, tyreAge, pitStatus, pitStopTimer, speedBoost, tyre, targetPitLap, pitStopsMade, pitStops, status } = d;
                    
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
                            time = 65000 + (Math.random() * 4000);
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
                        gap = (leaderTotalProgress - currentTotalProgress) * 65;
                    }
                    
                    return {
                        ...driver,
                        rank: rank + 1,
                        gain: (driver.initialPos || index + 1) - (rank + 1),
                        gap: gap,
                    };
                });

                const maxLap = Math.max(0, ...finalDrivers.filter(d => d.status !== 'crashed').map((d: any) => d.lap || 0));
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
                        <div className="track-name">Red Bull Ring</div>
                        <div className="dashboard-muted">Spielberg, Austria</div>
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
                   <svg id="trackSVG" viewBox="0 0 507.73479 424.50559" preserveAspectRatio="xMidYMid meet">
                        <defs>
                            <filter id="glow"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                        </defs>
                        <path ref={pathRef} id="trackPath" fill="none" stroke="#ffffff" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round"
                            d="m73.536 15.688c-14.435-4.0011-28.622-6.7248-45.138-9.0775-31.402-4.473-31.4-4.803-0.376 50.08 30.916 54.69 39.767 75.57 44.572 105.15 1.192 7.3369 2.9793 17.962 3.9708 23.611 0.99152 5.6492 3.404 20.068 5.3607 32.042 7.1661 43.852 21.79 92.7 47.7 159.33 4.1962 10.79 8.2623 22.823 9.0346 26.74 0.77229 3.9165 2.1988 8.6205 3.1702 10.453 2.9607 5.5862 18.116 6.0759 154.85 5.006 9.1413-0.0715 43.638 0.12422 76.66 0.43452 88.734 0.83382 117.19 0.56473 125.92-18.435 0.13444-0.27272 0.2529-0.55104 0.37031-0.83023 0.0148-0.0351 0.0304-0.07 0.0449-0.10518 0.13766-0.33428 0.27391-0.66868 0.38936-1.0113 3.0637-8.3207 3.0282-19.896 2.6904-35.957-0.93156-44.281-3.221-53.497-15.524-62.515-16.32-6.7748-39.551-12.248-57.763-16.802-29.086-7.2738-62.703-15.704-74.704-18.733-94.998-23.976-93.051-23.703-118.8-16.688-13.052 3.5564-14.936 4.5129-27.672 14.036-22.255 16.642-40.402 17.203-53.542 1.6574-7.067-8.3606-25.54-75.477-24.858-90.313 1.2252-26.642 27.751-39.966 54.426-27.337 63.772 30.194 81.594 36.096 104.25 34.529 29.688-2.0536 60.418-20.777 65.781-36.966 0.75703-1.4632 0.98851-2.9974 0.82058-4.5054 0.0442-2.0672-0.40326-4.0574-1.4076-5.9253-4.2435-7.8923-4.1076-7.8306-47.416-21.548-53.12-16.846-68.98-23.35-129.55-53.151-47.25-23.251-75.707-35.544-103.26-43.181z" />
                        <path d="m73.536 15.688c-14.435-4.0011-28.622-6.7248-45.138-9.0775-31.402-4.473-31.4-4.803-0.376 50.08 30.916 54.69 39.767 75.57 44.572 105.15 1.192 7.3369 2.9793 17.962 3.9708 23.611 0.99152 5.6492 3.404 20.068 5.3607 32.042 7.1661 43.852 21.79 92.7 47.7 159.33 4.1962 10.79 8.2623 22.823 9.0346 26.74 0.77229 3.9165 2.1988 8.6205 3.1702 10.453 2.9607 5.5862 18.116 6.0759 154.85 5.006 9.1413-0.0715 43.638 0.12422 76.66 0.43452 88.734 0.83382 117.19 0.56473 125.92-18.435 0.13444-0.27272 0.2529-0.55104 0.37031-0.83023 0.0148-0.0351 0.0304-0.07 0.0449-0.10518 0.13766-0.33428 0.27391-0.66868 0.38936-1.0113 3.0637-8.3207 3.0282-19.896 2.6904-35.957-0.93156-44.281-3.221-53.497-15.524-62.515-16.32-6.7748-39.551-12.248-57.763-16.802-29.086-7.2738-62.703-15.704-74.704-18.733-94.998-23.976-93.051-23.703-118.8-16.688-13.052 3.5564-14.936 4.5129-27.672 14.036-22.255 16.642-40.402 17.203-53.542 1.6574-7.067-8.3606-25.54-75.477-24.858-90.313 1.2252-26.642 27.751-39.966 54.426-27.337 63.772 30.194 81.594 36.096 104.25 34.529 29.688-2.0536 60.418-20.777 65.781-36.966 0.75703-1.4632 0.98851-2.9974 0.82058-4.5054 0.0442-2.0672-0.40326-4.0574-1.4076-5.9253-4.2435-7.8923-4.1076-7.8306-47.416-21.548-53.12-16.846-68.98-23.35-129.55-53.151-47.25-23.251-75.707-35.544-103.26-43.181z"
                            fill="none" stroke="#0f1720" strokeWidth="8" />
                        <g>
                            {isMounted && drivers.map(d => (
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
    );
}

const RedBullRingCircuit: React.FC<{ drivers: LeaderboardDriver[] }> = () => {
    return <RedBullRingDashboard />;
};

export { RedBullRingCircuit };

    