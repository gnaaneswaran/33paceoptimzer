"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { constructors, feConstructors, Constructor } from '@/data/constructors';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useSimulation } from '@/context/simulation-context';
import { cn } from '@/lib/utils';

const ConstructorCard = ({ constructor, onClick }: { constructor: Constructor, onClick: () => void }) => (
    <motion.div
        layoutId={`constructor-card-${constructor.id}`}
        onClick={onClick}
        className="cursor-pointer bg-card border-l-4 rounded-lg p-6 hover:bg-border/20 transition-colors"
        style={{ borderLeftColor: constructor.teamColor }}
        whileHover={{ y: -5 }}
    >
        <CardHeader className="p-0 mb-4">
            <CardTitle className="text-xl font-bold">{constructor.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{constructor.base}</p>
        </CardHeader>
        <CardContent className="p-0 flex justify-between items-center text-sm">
            <div>
                <p className="font-mono text-muted-foreground">Team Principal</p>
                <p className="font-semibold">{constructor.team_principal}</p>
            </div>
            <div className="text-right">
                <p className="font-mono text-muted-foreground">Car Numbers</p>
                <p className="font-semibold">{constructor.car_numbers}</p>
            </div>
        </CardContent>
    </motion.div>
);

const ConstructorDetail = ({ constructor, onClose }: { constructor: Constructor, onClose: () => void }) => (
    <Dialog open={!!constructor} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-2xl">
            <motion.div layoutId={`constructor-card-${constructor.id}`}>
                <DialogHeader>
                    <DialogTitle className="text-3xl font-extrabold" style={{ color: constructor.teamColor }}>{constructor.name}</DialogTitle>
                    <DialogDescription className="text-base">{constructor.base}</DialogDescription>
                </DialogHeader>
            </motion.div>
            <div className="mt-6 grid grid-cols-2 gap-6 text-sm">
                <div>
                    <h3 className="font-bold text-muted-foreground mb-2">Team Details</h3>
                    <p><span className="font-semibold">Team Principal:</span> {constructor.team_principal}</p>
                    <p><span className="font-semibold">Drivers:</span> {constructor.drivers.join(', ')}</p>
                    <p><span className="font-semibold">Car Numbers:</span> {constructor.car_numbers}</p>
                </div>
                <div>
                    <h3 className="font-bold text-muted-foreground mb-2">Achievements</h3>
                    <p><span className="font-semibold">Championships:</span> {constructor.championships}</p>
                </div>
                <div className="col-span-2">
                    <h3 className="font-bold text-muted-foreground mb-2">Team History</h3>
                    <p className="text-muted-foreground">{constructor.history}</p>
                </div>
            </div>
        </DialogContent>
    </Dialog>
);


export default function ConstructorsView() {
    const [selectedConstructor, setSelectedConstructor] = useState<Constructor | null>(null);
    const { selectedSeries } = useSimulation();

    const currentConstructors = selectedSeries === 'FE' ? feConstructors : constructors;
    const title = selectedSeries === 'FE' ? "Formula E 2025 Constructors" : "F1 2025 Constructors";
    const titleColor = selectedSeries === 'FE' ? 'text-[#00AEEF]' : '';

    return (
        <ScrollArea className="h-full">
            <div className="p-4 md:p-6 h-full">
                <h2 className={cn("text-2xl font-bold tracking-tight mb-6", titleColor)}>{title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {currentConstructors.map(constructor => (
                        <ConstructorCard key={constructor.id} constructor={constructor} onClick={() => setSelectedConstructor(constructor)} />
                    ))}
                </div>

                <AnimatePresence>
                    {selectedConstructor && (
                        <ConstructorDetail constructor={selectedConstructor} onClose={() => setSelectedConstructor(null)} />
                    )}
                </AnimatePresence>
            </div>
        </ScrollArea>
    );
}
