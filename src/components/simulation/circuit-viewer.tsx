"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSimulation } from "@/context/simulation-context";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { circuits } from "@/data/circuits";
import { AnimatePresence, motion } from "framer-motion";

export default function CircuitViewer() {
    const { selectedSeries, selectedCircuit, setSelectedCircuit, currentView } = useSimulation();

    const handleCircuitChange = (circuitId: string) => {
        const newCircuit = circuits.find(c => c.id === circuitId);
        if (newCircuit) {
            setSelectedCircuit(newCircuit);
        }
    };

    const CircuitComponent = selectedCircuit.component;

    return (
        <Card className="h-[400px] lg:h-full bg-card border-border/50">
            <CardHeader>
                <CardTitle className="text-lg flex justify-between items-center">
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={selectedCircuit.id}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {selectedCircuit.name}
                        </motion.span>
                    </AnimatePresence>
                    <div className="flex items-center gap-4">
                        <span className="text-xs font-mono text-muted-foreground">{selectedSeries}</span>
                        {currentView === 'simulate' && (
                            <Select onValueChange={handleCircuitChange} defaultValue={selectedCircuit.id}>
                                <SelectTrigger className="w-[200px] text-xs h-8">
                                    <SelectValue placeholder="Select circuit..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {circuits.map(circuit => (
                                        <SelectItem key={circuit.id} value={circuit.id}>{circuit.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent className="h-full pb-6">
                 <div className="w-full h-full rounded-md bg-zinc-900/50 p-4">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedCircuit.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="w-full h-full"
                        >
                            <CircuitComponent />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
}
