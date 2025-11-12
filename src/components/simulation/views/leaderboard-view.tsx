"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { driverStandings as f1DriverStandings, constructorStandings as f1ConstructorStandings, feDriverStandings, feConstructorStandings, DriverStanding, ConstructorStanding } from '@/data/standings';
import { constructors, feConstructors } from '@/data/constructors';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useSimulation } from '@/context/simulation-context';

type StandingView = 'drivers' | 'constructors';

const getTeamColor = (teamName: string, series: 'F1' | 'FE' | 'MotoGP' | null) => {
    const allConstructors = series === 'FE' ? feConstructors : constructors;
    return allConstructors.find(c => c.name === teamName)?.teamColor || 'hsl(var(--primary))';
};

const getPositionClass = (pos: number) => {
    if (pos === 1) return 'gold-text';
    if (pos === 2) return 'silver-text';
    if (pos === 3) return 'bronze-text';
    return '';
};

const DriversTable = ({ standings, series }: { standings: DriverStanding[], series: 'F1' | 'FE' | 'MotoGP' | null }) => {
    const isMobile = useIsMobile();
    
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex-1 overflow-hidden"
        >
            <h2 className={cn("text-2xl font-bold tracking-tight mb-6", series === 'FE' ? 'text-[#00AEEF]' : '')}>
                {series === 'FE' ? "FE 2025 DRIVERS' STANDINGS" : "2025 DRIVERS' STANDINGS"}
            </h2>
            <ScrollArea className="h-full pr-4">
                <div className="overflow-x-auto">
                    <table className="min-w-full border-separate" style={{ borderSpacing: '0' }}>
                         <thead className="bg-transparent sticky top-0">
                            <tr className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                <th className="p-4 pos-col">Pos</th>
                                <th className="p-4">Driver</th>
                                <th className="p-4 hidden md:table-cell">Nationality</th>
                                <th className="p-4">Team</th>
                                <th className="p-4 text-right pts-col">Points</th>
                            </tr>
                        </thead>
                        <tbody>
                            {standings.map((driver) => {
                                const teamColor = getTeamColor(driver.team, series);
                                return (
                                    <tr 
                                        key={driver.pos} 
                                        className="group relative bg-card/40 hover:bg-primary/5 transition-colors"
                                        style={{ '--team-color': teamColor } as React.CSSProperties}
                                    >
                                        <td 
                                            className="p-0"
                                            colSpan={5}
                                        >
                                            <div className={cn(
                                                "relative flex items-center w-full",
                                                 driver.pos === 1 && "champion-row"
                                            )}>
                                                {!isMobile && (
                                                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--team-color)] opacity-70 group-hover:opacity-95 transition-all duration-300 group-hover:shadow-[0_0_8px_0_var(--team-color)]" />
                                                )}
                                                <div className={`p-4 font-bold pos-col ${getPositionClass(driver.pos)}`}>{driver.pos}</div>
                                                <div className={`p-4 font-semibold flex items-center gap-3 flex-1 ${getPositionClass(driver.pos)}`}>
                                                    {isMobile && (
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--team-color)] shrink-0"></div>
                                                    )}
                                                    {driver.name}
                                                </div>
                                                <div className="p-4 text-muted-foreground hidden md:table-cell flex-1">{driver.nationality}</div>
                                                <div className="p-4 text-muted-foreground flex-1">{driver.team}</div>
                                                <div className={`p-4 font-bold text-right pts-col ${getPositionClass(driver.pos)}`}>{driver.points}</div>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </ScrollArea>
        </motion.div>
    );
};

const ConstructorsTable = ({ standings, series }: { standings: ConstructorStanding[], series: 'F1' | 'FE' | 'MotoGP' | null }) => {
    const isMobile = useIsMobile();
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex-1 overflow-hidden"
        >
            <h2 className={cn("text-2xl font-bold tracking-tight mb-6 uppercase", series === 'FE' ? 'text-[#00AEEF]' : '')}>
                 {series === 'FE' ? "FE 2025 TEAMS' STANDINGS" : "2025 TEAMS' STANDINGS"}
            </h2>
            <ScrollArea className="h-full pr-4">
                <div className="overflow-x-auto">
                    <table className="min-w-full border-separate" style={{ borderSpacing: '0' }}>
                        <thead className="bg-transparent sticky top-0">
                            <tr className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                <th className="p-4 pos-col">Pos</th>
                                <th className="p-4">Team</th>
                                <th className="p-4 text-right pts-col">Points</th>
                            </tr>
                        </thead>
                        <tbody>
                            {standings.map((team) => {
                                const teamColor = getTeamColor(team.team, series);
                                return (
                                   <tr 
                                        key={team.pos} 
                                        className="group relative bg-card/40 hover:bg-primary/5 transition-colors"
                                        style={{ '--team-color': teamColor } as React.CSSProperties}
                                    >
                                        <td 
                                            className="p-0"
                                            colSpan={3}
                                        >
                                            <div className={cn(
                                                "relative flex items-center w-full",
                                                 team.pos === 1 && "champion-row"
                                            )}>
                                                {!isMobile && (
                                                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--team-color)] opacity-70 group-hover:opacity-95 transition-all duration-300 group-hover:shadow-[0_0_8px_0_var(--team-color)]" />
                                                )}
                                                <div className={`p-4 font-bold pos-col ${getPositionClass(team.pos)}`}>{team.pos}</div>
                                                <div className={`p-4 font-semibold flex items-center gap-3 flex-1 ${getPositionClass(team.pos)}`}>
                                                    {isMobile && (
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--team-color)] shrink-0"></div>
                                                    )}
                                                    {team.team}
                                                </div>
                                                <div className={`p-4 font-bold text-right pts-col ${getPositionClass(team.pos)}`}>{team.points}</div>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </ScrollArea>
        </motion.div>
    );
};


export default function LeaderboardView() {
    const [view, setView] = useState<StandingView>('drivers');
    const { selectedSeries } = useSimulation();

    const driverData = selectedSeries === 'FE' ? feDriverStandings : f1DriverStandings;
    const constructorData = selectedSeries === 'FE' ? feConstructorStandings : f1ConstructorStandings;

    return (
        <div className="p-4 md:p-6 leaderboard-bg flex flex-col h-full overflow-hidden">
             <style jsx>{`
                .leaderboard-bg {
                    background: linear-gradient(180deg, #121212 0%, #000000 100%);
                }
                .gold-text {
                    color: #FFD700;
                    text-shadow: 0 0 8px rgba(255, 215, 0, 0.5);
                }
                .silver-text {
                    color: #C0C0C0;
                    text-shadow: 0 0 8px rgba(192, 192, 192, 0.5);
                }
                .bronze-text {
                    color: #CD7F32;
                    text-shadow: 0 0 8px rgba(205, 127, 50, 0.5);
                }
                .champion-row {
                    position: relative;
                    background-color: rgba(255, 215, 0, 0.05);
                }
                .champion-row::before {
                    content: '';
                    position: absolute;
                    inset: -1px;
                    border: 1px solid transparent;
                    border-radius: 0; 
                    background: linear-gradient(to right, #FFD700, #FF8C00, #FFD700) border-box;
                    -webkit-mask:
                        linear-gradient(#fff 0 0) padding-box, 
                        linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    animation: champion-glow 3s infinite alternate;
                    pointer-events: none;
                }
                @keyframes champion-glow {
                    from {
                        opacity: 0.4;
                        box-shadow: 0 0 4px #FFD700, 0 0 8px #FFD700, 0 0 12px #FF8C00;
                    }
                    to {
                        opacity: 0.8;
                        box-shadow: 0 0 8px #FFD700, 0 0 16px #FFD700, 0 0 24px #FF8C00;
                    }
                }
            `}</style>
            <div className="mb-6 flex gap-2">
                <Button variant={view === 'drivers' ? 'default' : 'outline'} onClick={() => setView('drivers')}>Drivers' Standings</Button>
                <Button variant={view === 'constructors' ? 'default' : 'outline'} onClick={() => setView('constructors')}>Constructors' Standings</Button>
            </div>
            <AnimatePresence mode="wait">
                <div className="flex-1 overflow-hidden">
                    {view === 'drivers' && <DriversTable key="drivers" standings={driverData} series={selectedSeries} />}
                    {view === 'constructors' && <ConstructorsTable key="constructors" standings={constructorData} series={selectedSeries} />}
                </div>
            </AnimatePresence>
        </div>
    );
}
