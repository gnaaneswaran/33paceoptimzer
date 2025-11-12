"use client"

import { useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LeaderboardDriver } from '@/data/leaderboard';
import { cn } from '@/lib/utils';
import { ChevronUp, ChevronDown, Minus } from 'lucide-react';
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

const LeaderboardRow = ({ driver }: { driver: LeaderboardDriver }) => {
    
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
                <div className="w-12 text-right font-mono text-muted-foreground">{driver.tyreAge}%</div>
            </div>
        </motion.div>
    );
};

export default function LiveLeaderboard() {
    const { drivers, setDrivers, isRunning, isPaused, simulationSpeed, selectedCircuit, currentLap, setCurrentLap } = useSimulation();
    const animationFrameId = useRef<number>();
    const lastUpdateTime = useRef<number>(0);
    const lapProgress = useRef<number>(0);

    const simulationLoop = (timestamp: number) => {
        if (!isRunning || isPaused) {
            cancelAnimationFrame(animationFrameId.current!);
            return;
        }

        const elapsed = timestamp - lastUpdateTime.current;
        const updateInterval = 2000 / simulationSpeed;
        
        // Lap timing logic
        const lapDurationInMs = 30000 / simulationSpeed; // e.g. 30 seconds per lap at 1x speed
        lapProgress.current += elapsed;

        if (lapProgress.current >= lapDurationInMs) {
            lapProgress.current = 0;
            setCurrentLap(lap => Math.min(lap + 1, selectedCircuit.totalLaps));
        }

        if (elapsed > updateInterval) {
            lastUpdateTime.current = timestamp;

            setDrivers(prevDrivers => {
                let newDrivers = [...prevDrivers];
                let leaderTime = 0;

                if (currentLap >= selectedCircuit.totalLaps) {
                    return newDrivers; // End of race
                }

                // Reset changes
                newDrivers.forEach(d => d.change = 'none');

                // Simulate overtakes
                if (Math.random() > 0.6) { // 40% chance of an overtake
                    const i = Math.floor(Math.random() * (newDrivers.length - 1));
                    const j = i + 1;
                    if (newDrivers[i] && newDrivers[j]) {
                        [newDrivers[i], newDrivers[j]] = [newDrivers[j], newDrivers[i]];
                        newDrivers[i].change = 'down';
                        newDrivers[j].change = 'up';
                    }
                }
                
                newDrivers = newDrivers.map((driver, index) => {
                    const newPos = index + 1;
                    let newGap = "+0.000";
                    if (index > 0) {
                        leaderTime += Math.random() * 1.5 + 0.2;
                        newGap = `+${leaderTime.toFixed(3)}`;
                    } else {
                        leaderTime = 0;
                    }
                    const newTyreAge = Math.max(0, driver.tyreAge - (Math.random() * 0.1 * simulationSpeed));
                    
                    return { ...driver, pos: newPos, gap: newGap, tyreAge: parseFloat(newTyreAge.toFixed(1)) };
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
    }, [isRunning, isPaused, simulationSpeed, setDrivers, selectedCircuit, setCurrentLap]);


    return (
        <Card className="bg-card/50 border-border/30">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex justify-between items-center">
                    <span>Live Standings</span>
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-muted-foreground">
                            LAP {currentLap} / {selectedCircuit.totalLaps}
                        </span>
                        <div className={cn("h-2 w-2 rounded-full", isRunning && !isPaused ? "bg-primary animate-pulse" : "bg-muted-foreground")} />
                    </div>
                </CardTitle>
                <div className="text-xs font-mono text-muted-foreground pt-1">
                    Leader: <span className="text-foreground font-semibold">{drivers[0]?.shortName || '...'} +0.000</span> | Avg Gap: <span className="text-foreground font-semibold">4.23s</span>
                </div>
            </CardHeader>
            <CardContent className="p-2 h-[420px] overflow-y-auto">
                 <div className="space-y-1">
                    <AnimatePresence>
                        {drivers.map((driver) => (
                           <LeaderboardRow key={`${selectedCircuit.id}-${driver.shortName}`} driver={driver} />
                        ))}
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
}
