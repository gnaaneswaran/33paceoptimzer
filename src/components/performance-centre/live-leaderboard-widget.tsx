"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSimulation } from "@/context/simulation-context";
import { motion, AnimatePresence } from "framer-motion";

export const LiveLeaderboardWidget = () => {
    const { drivers } = useSimulation();

    // Sort drivers by rank if it exists, otherwise use original order
    const sortedDrivers = [...drivers].sort((a: any, b: any) => (a.rank || a.pos) - (b.rank || b.pos));

    const getGap = (driver: any, leader: any) => {
        if (!leader || driver.shortName === leader.shortName) return 'Leader';
        if (typeof driver.gap === 'number') {
            // Handle race start where gap is 0 but not leader
            if (driver.gap === 0 && driver.rank > 1) return '+0.000';
            return `+${driver.gap.toFixed(3)}`;
        }
        return driver.gap || '+0.000';
    };

    const leader = sortedDrivers[0];

    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle>Live Leaderboard</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0">
                <ScrollArea className="h-full">
                    <div className="sim-leaderboard p-0 m-0 border-0 shadow-none bg-transparent h-full w-full rounded-none">
                        <div className="sim-lb-header px-4">
                            <div className="pos">Pos</div>
                            <div className="driver flex-1">Driver</div>
                            <div className="gap">Gap</div>
                        </div>
                         <AnimatePresence>
                            <motion.div layout className="space-y-1 px-2">
                                {sortedDrivers.map((driver: any) => (
                                    <motion.div 
                                        layoutId={`leaderboard-${driver.shortName}`} 
                                        key={driver.shortName}
                                        className="sim-lb-row h-10 bg-card/50"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                    >
                                        <div className="team-bar" style={{background: driver.teamColor}}></div>
                                        <div className="pos">{driver.rank || driver.pos}</div>
                                        <div className="driver flex-1">
                                            <div className="flex items-center gap-2">
                                                {driver.shortName}
                                            </div>
                                        </div>
                                        <div className="gap font-mono">{getGap(driver, leader)}</div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
};
