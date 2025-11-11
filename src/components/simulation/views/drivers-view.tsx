"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { drivers, Driver } from '@/data/drivers';

const DriverCard = ({ driver, onClick }: { driver: Driver, onClick: () => void }) => (
    <motion.div
        layoutId={`driver-card-${driver.id}`}
        onClick={onClick}
        className="cursor-pointer bg-card border-border/50 rounded-lg p-4 hover:bg-border/20 transition-colors"
        whileHover={{ y: -5 }}
    >
        <CardHeader className="p-0 mb-2">
            <CardTitle className="text-lg font-bold">{driver.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{driver.team}</p>
        </CardHeader>
        <CardContent className="p-0 flex justify-end items-center">
            <div className="text-2xl font-black text-primary/50">{driver.number}</div>
        </CardContent>
    </motion.div>
);

const DriverDetail = ({ driver, onClose }: { driver: Driver, onClose: () => void }) => (
    <Dialog open={!!driver} onOpenChange={(open) => !open && onClose()}>
        <DialogContent>
            <motion.div layoutId={`driver-card-${driver.id}`}>
                <DialogHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <DialogTitle className="text-3xl font-extrabold">{driver.name}</DialogTitle>
                            <DialogDescription className="text-base">{driver.team}</DialogDescription>
                        </div>
                        <div className="text-7xl font-black text-primary/20 -mt-4">{driver.number}</div>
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

export default function DriversView() {
    const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);

    return (
        <div className="p-4 md:p-6">
            <h2 className="text-2xl font-bold tracking-tight mb-6">F1 2025 Drivers</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {drivers.map(driver => (
                    <DriverCard key={driver.id} driver={driver} onClick={() => setSelectedDriver(driver)} />
                ))}
            </div>
            
            <AnimatePresence>
                {selectedDriver && (
                    <DriverDetail driver={selectedDriver} onClose={() => setSelectedDriver(null)} />
                )}
            </AnimatePresence>
        </div>
    );
}
