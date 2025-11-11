"use client"

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { initialLeaderboardDrivers, LeaderboardDriver } from '@/data/leaderboard';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { ChevronUp, ChevronDown, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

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
    const isMobile = useIsMobile();
    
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

export default function LiveLeaderboard({ drivers, setDrivers }: { drivers: LeaderboardDriver[], setDrivers: React.Dispatch<React.SetStateAction<LeaderboardDriver[]>>}) {

    useEffect(() => {
        setDrivers(initialLeaderboardDrivers);
    }, [setDrivers]);

    useEffect(() => {
        if (drivers.length === 0) return;

        const simulationInterval = setInterval(() => {
            setDrivers(prevDrivers => {
                let newDrivers = [...prevDrivers];
                let leaderTime = 0;

                // Reset changes
                newDrivers.forEach(d => d.change = 'none');

                // Simulate overtakes
                if (Math.random() > 0.6) { // 40% chance of an overtake
                    const i = Math.floor(Math.random() * (newDrivers.length - 1));
                    const j = i + 1;
                    if (newDrivers[i] && newDrivers[j]) {
                        // Swap drivers
                        [newDrivers[i], newDrivers[j]] = [newDrivers[j], newDrivers[i]];
                        newDrivers[i].change = 'down';
                        newDrivers[j].change = 'up';
                    }
                }
                
                // Update positions and gaps
                newDrivers = newDrivers.map((driver, index) => {
                    const newPos = index + 1;
                    let newGap = "+0.000";
                    if (index > 0) {
                        leaderTime += Math.random() * 1.5 + 0.2;
                        newGap = `+${leaderTime.toFixed(3)}`;
                    } else {
                        leaderTime = 0;
                    }
                    return { ...driver, pos: newPos, gap: newGap };
                });
                
                return newDrivers;
            });
        }, 2000);

        return () => clearInterval(simulationInterval);
    }, [drivers, setDrivers]);


    return (
        <Card className="bg-card/50 border-border/30">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex justify-between items-center">
                    <span>Live Standings</span>
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-muted-foreground">LAP 52/71</span>
                        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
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
                           <LeaderboardRow key={driver.shortName} driver={driver} />
                        ))}
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
}
