
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSimulation } from "@/context/simulation-context";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { circuits } from "@/data/circuits";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "../ui/button";
import { Play, Pause, RotateCcw, FastForward } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { cn } from "@/lib/utils";
import WeatherWidget from "./weather-widget";
import RainEffect from "./rain-effect";


const CircuitControls = () => {
    const { isRunning, isPaused, runSimulation, pauseSimulation, resetSimulation, simulationSpeed, setSimulationSpeed } = useSimulation();

    const handleRunPause = () => {
        if (isRunning && !isPaused) {
            pauseSimulation();
        } else {
            runSimulation();
        }
    };

    return (
        <div className="flex items-center gap-2">
             <Button variant="ghost" size="icon" className="h-8 w-8 bg-zinc-900/80 hover:bg-border" onClick={handleRunPause}>
                {isRunning && !isPaused ? <Pause className="h-4 w-4" /> : <Play className={cn("h-4 w-4", isRunning && isPaused ? "" : "text-primary")} />}
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 bg-zinc-900/80 hover:bg-border" onClick={() => resetSimulation()}>
                <RotateCcw className="h-4 w-4" />
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 bg-zinc-900/80 hover:bg-border flex items-center gap-1 text-xs px-2">
                        <FastForward className="h-4 w-4" />
                        <span className="tabular-nums">x{simulationSpeed}</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setSimulationSpeed(0.5)}>x0.5</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSimulationSpeed(1)}>x1</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSimulationSpeed(2)}>x2</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSimulationSpeed(4)}>x4</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}

export default function CircuitViewer() {
    const { selectedSeries, selectedCircuit, setSelectedCircuit, currentView, drivers, isRunning, isPaused, simulationConfig } = useSimulation();

    const handleCircuitChange = (circuitId: string) => {
        const newCircuit = circuits.find(c => c.id === circuitId);
        if (newCircuit) {
            setSelectedCircuit(newCircuit);
        }
    };

    const CircuitComponent = selectedCircuit.component;

    return (
        <Card className="h-full bg-card border-border/50 flex flex-col relative">
             <CardHeader>
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">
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
                    </CardTitle>
                    <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-mono text-muted-foreground">{selectedSeries}</span>
                            {currentView === 'simulate' && (
                                <Select onValueChange={handleCircuitChange} defaultValue={selectedCircuit.id}>
                                    <SelectTrigger className="w-[200px] text-xs h-8 bg-zinc-900 border-primary/20 hover:ring-2 hover:ring-primary/50 focus:ring-primary/50">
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
                        <CircuitControls />
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-1 pb-6 flex items-center justify-center">
                 <div className="w-full h-full rounded-md bg-zinc-900/50 p-6 flex items-center justify-center relative overflow-hidden ring-1 ring-inset ring-white/5 transition-all duration-300"
                    style={{
                        boxShadow: 'inset 0 2px 8px rgba(255, 0, 0, 0.08)',
                    }}
                 >
                    <RainEffect isRaining={simulationConfig.weather === "Light Rain" && isRunning && !isPaused} />
                    <WeatherWidget />
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedCircuit.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="w-full h-full flex items-center justify-center"
                        >
                            <CircuitComponent drivers={drivers} />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
}
