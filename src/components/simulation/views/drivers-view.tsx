"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { drivers, feDrivers, Driver } from '@/data/drivers';
import { constructors, feConstructors } from '@/data/constructors';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useSimulation } from '@/context/simulation-context';
import { cn } from '@/lib/utils';

const getTeamColor = (teamName: string, series: 'F1' | 'FE' | 'MotoGP' | null) => {
    const allConstructors = series === 'FE' ? feConstructors : constructors;
    const constructor = allConstructors.find(c => c.name === teamName);
    return constructor?.teamColor || 'hsl(var(--primary))';
};

const DriverCard = ({ driver, onClick, series }: { driver: Driver, onClick: () => void, series: 'F1' | 'FE' | 'MotoGP' | null }) => {
    const teamColor = getTeamColor(driver.team, series);
    
    return (
        <motion.div
            layoutId={`driver-card-${driver.id}`}
            onClick={onClick}
            className="cursor-pointer bg-card border-l-4 border-border/50 rounded-lg p-4 hover:bg-border/20 transition-colors relative overflow-hidden"
            style={{ borderLeftColor: teamColor }}
            whileHover={{ y: -5 }}
        >
            <CardHeader className="p-0 mb-2 relative z-10">
                <CardTitle className="text-lg font-bold">{driver.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{driver.team}</p>
            </CardHeader>
            <CardContent className="p-0 flex justify-end items-end relative z-10">
                <div 
                    className="text-5xl font-black opacity-20"
                    style={{ color: teamColor }}
                >
                    {driver.number}
                </div>
            </CardContent>
        </motion.div>
    );
};

const DriverDetail = ({ driver, onClose, series }: { driver: Driver, onClose: () => void, series: 'F1' | 'FE' | 'MotoGP' | null }) => {
    const teamColor = getTeamColor(driver.team, series);
    
    return (
        <Dialog open={!!driver} onOpenChange={(open) => !open && onClose()}>
            <DialogContent>
                <motion.div layoutId={`driver-card-${driver.id}`}>
                    <DialogHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <DialogTitle className="text-3xl font-extrabold">{driver.name}</DialogTitle>
                                <DialogDescription className="text-base">{driver.team}</DialogDescription>
                            </div>
                            <div 
                                className="text-7xl font-black opacity-20 -mt-4"
                                style={{ color: teamColor }}
                            >
                                {driver.number}
                            </div>
                        </div>
                    </DialogHeader>
                </motion.div>
                <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
                    <div><span className="font-semibold text-muted-foreground">Nationality:</span> {driver.nationality}</div>
                    <div><span className="font-semibold text-muted-foreground">Age:</span> {driver.age}</div>
                    <div><span className="font-semibold text-muted-foreground">Wins:</span> {driver.wins}</div>
                    <div><span className="font-semibold text-muted-foreground">Poles:</span> {driver.poles}</div>
                    <div><span className="font-semibold text-muted-foreground">Podiums:</span> {driver.podiums}</div>
                    <div><span className="font-semibold text-muted-foreground">Championships:</span> {driver.championships}</div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default function DriversView() {
    const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
    const { selectedSeries } = useSimulation();

    const currentDrivers = selectedSeries === 'FE' ? feDrivers : drivers;
    const title = selectedSeries === 'FE' ? 'Formula E 2025 Drivers' : 'F1 2025 Drivers';
    const titleColor = selectedSeries === 'FE' ? 'text-[#00AEEF]' : '';

    return (
        <ScrollArea className="h-full">
            <div className="p-4 md:p-6 h-full">
                <h2 className={cn("text-2xl font-bold tracking-tight mb-6", titleColor)}>{title}</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {currentDrivers.map(driver => (
                        <DriverCard key={driver.id} driver={driver} onClick={() => setSelectedDriver(driver)} series={selectedSeries} />
                    ))}
                </div>
                
                <AnimatePresence>
                    {selectedDriver && (
                        <DriverDetail driver={selectedDriver} onClose={() => setSelectedDriver(null)} series={selectedSeries} />
                    )}
                </AnimatePresence>
            </div>
        </ScrollArea>
    );
}
