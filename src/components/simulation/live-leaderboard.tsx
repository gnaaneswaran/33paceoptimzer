"use client"

import { useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LeaderboardDriver } from '@/data/leaderboard';
import { FELaderboardDriver } from '@/data/fe-leaderboard';
import { cn } from '@/lib/utils';
import { ChevronUp, ChevronDown, Minus, BatteryCharging, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useSimulation } from '@/context/simulation-context';

const getPositionClass = (pos: number) => {
    if (pos === 1) return 'bg-yellow-500/5 text-yellow-400';
    if (pos === 2) return 'bg-gray-400/5 text-gray-300';
    if (pos === 3) return 'bg-orange-600/5 text-orange-400';
    return '';
};

const ChangeIcon = ({ change }: { change: 'up' | 'down' | 'none' }) => {
    if (change === 'up') return <ChevronUp className="h-4 w-4 text-green-400" />;
    if (change === 'down') return <ChevronDown className="h-4 w-4 text-red-400" />;
    return <Minus className="h-4 w-4 text-muted-foreground/50" />;
};

const TyreBadge = ({ type }: { type: 'H' | 'M' | 'S' | 'I' }) => {
    const baseClasses = 'w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold shadow-sm';
    const typeClasses = {
        H: 'bg-white text-black',
        M: 'bg-yellow-400 text-black',
        S: 'bg-red-500 text-white',
        I: 'bg-green-500 text-white',
    };
    return <div className={cn(baseClasses, typeClasses[type])}>{type}</div>;
};

const F1LeaderboardRow = ({ driver }: { driver: LeaderboardDriver }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20}}
            transition={{ duration: 0.3 }}
            className={cn(
                "relative flex items-center bg-card/60 rounded-md transition-all duration-200 group hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10",
                getPositionClass(driver.pos)
            )}
            style={{ '--team-color': driver.teamColor } as React.CSSProperties}
        >
            <div className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[var(--team-color)] opacity-75 group-hover:opacity-100 transition-opacity duration-300 rounded-l-md" />
            <div className="flex items-center w-full p-3 text-sm">
                <div className="w-8 text-center font-bold">{driver.pos}</div>
                <div className="w-8 text-center"><ChangeIcon change={driver.change} /></div>
                <div className="flex-1 font-bold">
                    <Tooltip>
                        <TooltipTrigger>{driver.shortName}</TooltipTrigger>
                        <TooltipContent>{driver.name}</TooltipContent>
                    </Tooltip>
                </div>
                <div className="w-24 text-right font-mono text-muted-foreground">{driver.gap}</div>
                <div className="w-12 flex justify-center"><TyreBadge type={driver.tyre} /></div>
                <div className="w-12 text-right font-mono text-muted-foreground">{driver.tyreAge.toFixed(0)}%</div>
            </div>
        </motion.div>
    );
};

const FELeaderboardRow = ({ driver }: { driver: FELaderboardDriver }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20}}
            transition={{ duration: 0.3 }}
            className={cn(
                "relative flex items-center bg-card/60 rounded-md transition-all duration-200 group hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#00aeef]/10",
                getPositionClass(driver.pos)
            )}
            style={{ '--team-color': driver.teamColor } as React.CSSProperties}
        >
            <div className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[var(--team-color)] opacity-75 group-hover:opacity-100 transition-opacity duration-300 rounded-l-md" />
            <div className="flex items-center w-full p-3 text-sm">
                <div className="w-8 text-center font-bold">{driver.pos}</div>
                <div className="w-8 text-center"><ChangeIcon change={driver.change} /></div>
                <div className="flex-1 font-bold">
                    <Tooltip>
                        <TooltipTrigger>{driver.shortName}</TooltipTrigger>
                        <TooltipContent>{driver.name}</TooltipContent>
                    </Tooltip>
                </div>
                <div className="w-24 text-right font-mono text-muted-foreground">{driver.gap}</div>
                <div className="w-16 flex justify-center items-center gap-1 font-mono text-cyan-400" title="Battery SoC">
                  <BatteryCharging className="h-4 w-4" /> {driver.batterySoC.toFixed(0)}%
                </div>
                <div className="w-16 flex justify-center items-center gap-1 font-mono text-green-400" title="Attack Mode">
                  <Zap className="h-4 w-4" /> {driver.powerMode}
                </div>
            </div>
        </motion.div>
    );
};

export default function LiveLeaderboard() {
    const { drivers, setDrivers, isRunning, isPaused, simulationSpeed, selectedCircuit, currentLap, setCurrentLap, selectedSeries } = useSimulation();
    const animationFrameId = useRef<number>();
    const lastUpdateTime = useRef<number>(0);
    const lapProgress = useRef<number>(0);

    const simulationLoop = (timestamp: number) => {
        if (!isRunning || isPaused) {
            cancelAnimationFrame(animationFrameId.current!);
            return;
        }

        const elapsed = timestamp - lastUpdateTime.current;
        const updateInterval = 1000 / simulationSpeed;
        
        const lapDurationInMs = 90000 / simulationSpeed;
        lapProgress.current += elapsed;

        if (lapProgress.current >= lapDurationInMs) {
            lapProgress.current = 0;
            setCurrentLap(lap => Math.min(lap + 1, selectedCircuit.totalLaps));
        }

        if (elapsed > updateInterval) {
            lastUpdateTime.current = timestamp;

            setDrivers(prevDrivers => {
                let newDrivers = [...prevDrivers];
                let previousDriverLapProgress = 0;
                let leaderLapProgress = 0;
                
                if (currentLap >= selectedCircuit.totalLaps) {
                    return newDrivers;
                }

                newDrivers.forEach(d => {
                  const baseSpeed = 0.01; // Base progress per second
                  const randomness = (Math.random() - 0.5) * 0.005; // Small random variation
                  d.lapProgress = (d.lapProgress || 0) + (baseSpeed + randomness) * (elapsed / 1000) * simulationSpeed;
                  if (d.lapProgress >= 1) {
                      d.lapProgress -= 1;
                  }
                });

                // Sort by progress
                newDrivers.sort((a, b) => b.lapProgress - a.lapProgress);
                leaderLapProgress = newDrivers[0]?.lapProgress || 0;

                newDrivers = newDrivers.map((driver, index) => {
                    const oldPos = driver.pos;
                    const newPos = index + 1;
                    
                    let change: 'up' | 'down' | 'none' = 'none';
                    if (oldPos > 0 && oldPos !== newPos) {
                        change = newPos < oldPos ? 'up' : 'down';
                    }

                    let newGap = "+0.000";
                    if (index > 0) {
                        const gapToCarInFront = (newDrivers[index-1].lapProgress - driver.lapProgress) * 90; // 90s lap time
                        newGap = `+${Math.abs(gapToCarInFront).toFixed(3)}`;
                    } else {
                        newGap = "+0.000";
                    }
                    
                    const commonUpdates = { pos: newPos, gap: newGap, change };

                    if (selectedSeries === 'F1') {
                      const f1Driver = driver as LeaderboardDriver;
                      const newTyreAge = Math.max(0, f1Driver.tyreAge - (Math.random() * 0.1 * simulationSpeed));
                      return { ...f1Driver, ...commonUpdates, tyreAge: newTyreAge };
                    } else {
                      const feDriver = driver as FELaderboardDriver;
                      const newBatterySoC = Math.max(0, feDriver.batterySoC - (Math.random() * 0.2 * simulationSpeed));
                      const powerMode = feDriver.batterySoC > 10 ? (Math.random() > 0.9 ? 'ATTACK' : 'RACE') : 'LOW';
                      return { ...feDriver, ...commonUpdates, batterySoC: newBatterySoC, powerMode };
                    }
                });
                
                return newDrivers;
            });
        }

        animationFrameId.current = requestAnimationFrame(simulationLoop);
    };

    useEffect(() => {
        if (isRunning && !isPaused) {
            lastUpdateTime.current = performance.now();
            animationFrameId.current = requestAnimationFrame(simulationLoop);
        } else {
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
        }

        return () => {
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
        };
    }, [isRunning, isPaused, simulationSpeed, setDrivers, selectedCircuit, setCurrentLap, selectedSeries]);


    return (
        <Card className="bg-card/50 border-border/30">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex justify-between items-center">
                    <span>Live Standings</span>
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-muted-foreground">
                            LAP {currentLap} / {selectedCircuit.totalLaps}
                        </span>
                        <div className={cn("h-2 w-2 rounded-full", isRunning && !isPaused ? (selectedSeries === 'FE' ? "bg-[#00aeef] animate-pulse" : "bg-primary animate-pulse") : "bg-muted-foreground")} />
                    </div>
                </CardTitle>
                <div className="text-xs font-mono text-muted-foreground pt-1">
                    Leader: <span className="text-foreground font-semibold">{drivers[0]?.shortName || '...'}</span> | Interval: <span className="text-foreground font-semibold">{drivers[1]?.gap || '+0.000'}</span>
                </div>
            </CardHeader>
            <CardContent className="p-2 h-[420px] overflow-y-auto">
                 <div className="space-y-1">
                    <AnimatePresence>
                        {drivers.map((driver) => (
                           selectedSeries === 'F1'
                           ? <F1LeaderboardRow key={`${selectedCircuit.id}-${driver.shortName}`} driver={driver as LeaderboardDriver} />
                           : <FELeaderboardRow key={`${selectedCircuit.id}-${driver.shortName}`} driver={driver as FELaderboardDriver} />
                        ))}
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
}
