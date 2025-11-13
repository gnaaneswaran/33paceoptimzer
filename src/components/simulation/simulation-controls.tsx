
"use client";

import { useSimulation } from "@/context/simulation-context";
import { Button } from "../ui/button";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SimulationControls() {
    const {
        isRunning,
        isPaused,
        simulationSpeed,
        runSimulation,
        pauseSimulation,
        resetSimulation,
        setSimulationSpeed
    } = useSimulation();

    const handleRunPause = () => {
        if (isRunning && !isPaused) {
            pauseSimulation();
        } else {
            runSimulation();
        }
    };

    return (
        <div className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border/50">
            <div className="flex items-center gap-2">
                 <Button variant="ghost" size="sm" onClick={handleRunPause}>
                    {isRunning && !isPaused ? <Pause className="mr-2 h-4 w-4" /> : <Play className={cn("mr-2 h-4 w-4", isRunning && isPaused ? "" : "text-primary")} />}
                    {isRunning && !isPaused ? "Pause" : "Play"}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => resetSimulation()}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset
                </Button>
            </div>
            <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-muted-foreground">Speed</label>
                <input
                    type="range"
                    min="0.25"
                    max="4"
                    step="0.25"
                    value={simulationSpeed}
                    onChange={(e) => setSimulationSpeed(parseFloat(e.target.value))}
                    className="w-32"
                />
                 <span className="text-sm font-mono text-foreground w-10 text-center">{simulationSpeed}x</span>
            </div>
        </div>
    );
}
