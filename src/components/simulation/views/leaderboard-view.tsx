"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { driverStandings, constructorStandings, DriverStanding, ConstructorStanding } from '@/data/standings';
import { cn } from '@/lib/utils';

type StandingView = 'drivers' | 'constructors';

const getPositionClass = (pos: number) => {
    if (pos === 1) return 'gold-text';
    if (pos === 2) return 'silver-text';
    if (pos === 3) return 'bronze-text';
    return '';
};

const DriversTable = ({ standings }: { standings: DriverStanding[] }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
    >
        <h2 className="text-2xl font-bold tracking-tight mb-6">2025 DRIVERS' STANDINGS</h2>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border/20">
                <thead className="bg-transparent">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Pos</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Driver</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">Nationality</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Team</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Points</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border/10">
                    {standings.map((driver) => (
                        <tr key={driver.pos} className="hover:bg-primary/5 transition-colors">
                            <td className={`px-6 py-4 whitespace-nowrap font-bold ${getPositionClass(driver.pos)}`}>{driver.pos}</td>
                            <td className={`px-6 py-4 whitespace-nowrap font-semibold ${getPositionClass(driver.pos)}`}>{driver.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-muted-foreground hidden md:table-cell">{driver.nationality}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">{driver.team}</td>
                            <td className={`px-6 py-4 whitespace-nowrap text-right font-bold ${getPositionClass(driver.pos)}`}>{driver.points}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </motion.div>
);

const ConstructorsTable = ({ standings }: { standings: ConstructorStanding[] }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
    >
        <h2 className="text-2xl font-bold tracking-tight mb-6 uppercase">2025 TEAMS' STANDINGS</h2>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border/20">
                <thead className="bg-transparent">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Pos</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Team</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Points</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border/10">
                    {standings.map((team) => (
                        <tr key={team.pos} className={cn(
                            "transition-colors",
                            team.pos === 1 ? "champion-row" : "hover:bg-primary/5"
                        )}>
                            <td className="px-6 py-4 whitespace-nowrap font-bold">{team.pos}</td>
                            <td className="px-6 py-4 whitespace-nowrap font-semibold">{team.team}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-right font-bold">{team.points}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </motion.div>
);


export default function LeaderboardView() {
    const [view, setView] = useState<StandingView>('drivers');

    return (
        <div className="p-4 md:p-6 leaderboard-bg">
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
                    inset: 0;
                    border: 1px solid #FFD700;
                    border-radius: 0.5rem; /* Match table row radius if any */
                    animation: champion-glow 2s infinite alternate;
                    pointer-events: none;
                }
                @keyframes champion-glow {
                    from {
                        box-shadow: 0 0 2px #FFD700, 0 0 4px #FFD700, 0 0 6px #FF8C00;
                    }
                    to {
                        box-shadow: 0 0 4px #FFD700, 0 0 8px #FFD700, 0 0 12px #FF8C00;
                    }
                }
            `}</style>
            <div className="mb-6 flex gap-2">
                <Button variant={view === 'drivers' ? 'default' : 'outline'} onClick={() => setView('drivers')}>Drivers' Standings</Button>
                <Button variant={view === 'constructors' ? 'default' : 'outline'} onClick={() => setView('constructors')}>Constructors' Standings</Button>
            </div>
            <AnimatePresence mode="wait">
                {view === 'drivers' && <DriversTable key="drivers" standings={driverStandings} />}
                {view === 'constructors' && <ConstructorsTable key="constructors" standings={constructorStandings} />}
            </AnimatePresence>
        </div>
    );
}
