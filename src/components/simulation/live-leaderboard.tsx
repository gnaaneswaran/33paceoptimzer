"use client"

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { leaderboardDrivers, LeaderboardDriver } from '@/data/leaderboard';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { ChevronUp, ChevronDown, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const getPositionClass = (pos: number) => {
    if (pos === 1) return 'bg-gold/5 text-gold';
    if (pos === 2) return 'bg-silver/5 text-silver';
    if (pos === 3) return 'bg-bronze/5 text-bronze';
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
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
    const [drivers] = useState<LeaderboardDriver[]>(leaderboardDrivers);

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
                    Leader: <span className="text-foreground font-semibold">VER +0.000</span> | Avg Gap: <span className="text-foreground font-semibold">4.23s</span>
                </div>
            </CardHeader>
            <CardContent className="p-2">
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
