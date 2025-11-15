
"use client";

import React, { useState, useEffect, useRef } from 'react';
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


const BarcelonaCatalunyaDashboard = () => {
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

               const updatedDrivers = prevDrivers.map((d, idx) => {
                   let { lapProgress, lap, time, tyreAge, pitStatus, pitStopTimer, speedBoost, tyre, targetPitLap, pitStopsMade, pitStops, status, ...rest } = d as any;
                   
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
                           time = 85000 + (Math.random() * 5000);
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

               const sortedForRank = [...updatedDrivers].filter(d => d.status !== 'crashed').sort((a: any, b: any) => ((b.lap - 1) + b.lapProgress) - ((a.lap - 1) + a.lapProgress));

               const finalDrivers = updatedDrivers.map((driver:any, index: number) => {
                   if (driver.status === 'crashed') return { ...driver, rank: 99, gap: -1 };
                   
                   const rank = sortedForRank.findIndex(d => d.shortName === driver.shortName);
                   const leader = sortedForRank[0];
                   
                   let gap = 0;
                   if (rank > 0) {
                       const leaderTotalProgress = (leader.lap - 1) + leader.lapProgress;
                       const currentTotalProgress = (driver.lap - 1) + driver.lapProgress;
                       gap = (leaderTotalProgress - currentTotalProgress) * 90;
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
                        <div className="track-name">Circuit de Barcelona-Catalunya</div>
                        <div className="dashboard-muted">Montmeló, Spain</div>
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
                            {drivers.map(d => (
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
            </div>
        </div>
    );
}


export const BarcelonaCatalunyaCircuit: React.FC<{ drivers: LeaderboardDriver[] }> = () => {
    return <BarcelonaCatalunyaDashboard />;
};

    