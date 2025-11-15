
"use client";

import { useSimulation, DriverConfig } from "@/context/simulation-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Button } from "../ui/button";
import { Flame, BrainCircuit, Zap, Thermometer, ChevronLeft, ChevronRight } from "lucide-react";
import { initialLeaderboardDrivers } from "@/data/leaderboard";
import { initialFELeaderboardDrivers } from "@/data/fe-leaderboard";

const tyreOptions = [
    { value: "Soft", label: "Soft", color: "bg-red-500" },
    { value: "Medium", label: "Medium", color: "bg-yellow-400" },
    { value: "Hard", label: "Hard", color: "bg-white" },
    { value: "Inter", label: "Inter", color: "bg-green-500" },
    { value: "Wet", label: "Wet", color: "bg-blue-500" },
]

const aggressionOptions = [
    { value: "Calm", label: "Calm Mode" },
    { value: "Balanced", label: "Balanced Mode" },
    { value: "Overdrive", label: "Overdrive Mode" },
    { value: "AI-Adaptive", label: "AI-Adaptive" },
];

const strategyOptions = [
    { value: "Undercut", label: "Undercut Specialist" },
    { value: "Overcut", label: "Overcut Gambler" },
    { value: "SafetyCar", label: "Safety Car Opportunist" },
    { value: "PaceSurge", label: "Pace-Surge Mode" },
];

const thermalOptions = [
    { value: "Cold", label: "Cold" },
    { value: "Optimal", label: "Optimal" },
    { value: "Hot-Blooded", label: "Hot-Blooded" },
];


const DriverConfigCard = ({ driver, config, onUpdate }: { driver: any, config: DriverConfig, onUpdate: (field: keyof DriverConfig, value: any) => void }) => {
    return (
        <Card className="bg-border/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                     <div className="w-1.5 h-6 rounded-full" style={{ backgroundColor: driver.teamColor }} />
                    {driver.name}
                </CardTitle>
                <div className="text-xl font-black text-muted-foreground/50">#{driver.number || driver.pos}</div>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 text-xs">
                <div>
                    <label className="font-medium text-muted-foreground flex items-center gap-1 mb-1"><Zap size={12}/>Tyre Compound</label>
                    <Select value={config.tyreCompound} onValueChange={(value) => onUpdate('tyreCompound', value)}>
                        <SelectTrigger className="h-8 text-xs">
                           <SelectValue placeholder="Select..." />
                        </SelectTrigger>
                        <SelectContent>
                            {tyreOptions.map(opt => (
                                <SelectItem key={opt.value} value={opt.value}>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-3 h-3 rounded-full ${opt.color}`} />
                                        {opt.label}
                                    </div>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <label className="font-medium text-muted-foreground flex items-center gap-1 mb-1"><Flame size={12} />Aggression</label>
                    <Select value={config.aggression} onValueChange={(value) => onUpdate('aggression', value)}>
                        <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                             {aggressionOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <label className="font-medium text-muted-foreground flex items-center gap-1 mb-1"><BrainCircuit size={12} />Strategy</label>
                    <Select value={config.strategy} onValueChange={(value) => onUpdate('strategy', value)}>
                        <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            {strategyOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <label className="font-medium text-muted-foreground flex items-center gap-1 mb-1"><Thermometer size={12}/>Thermal Rate</label>
                    <Select value={config.thermalEfficiency} onValueChange={(value) => onUpdate('thermalEfficiency', value)}>
                        <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            {thermalOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
        </Card>
    )
}

export default function DriverConfigScreen() {
    const { 
        setSimulationState, 
        simulationConfig,
        selectedSeries,
        driverConfigs,
        setDriverConfigs,
    } = useSimulation();

    const driversToShow = (selectedSeries === 'FE' ? initialFELeaderboardDrivers : initialLeaderboardDrivers).slice(0, simulationConfig.numCars);

    const handleUpdate = (driverId: string, field: keyof DriverConfig, value: any) => {
        setDriverConfigs(prev => ({
            ...prev,
            [driverId]: {
                ...prev[driverId],
                [field]: value
            }
        }))
    }

    return (
        <Card className="w-full max-w-4xl">
            <CardHeader>
                <CardTitle className="text-2xl">Driver Config</CardTitle>
                <CardDescription>
                    Assign individual strategies and behavioral profiles for each driver.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[50vh] pr-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {driversToShow.map(driver => (
                            <DriverConfigCard 
                                key={driver.shortName} 
                                driver={driver}
                                config={driverConfigs[driver.shortName]}
                                onUpdate={(field, value) => handleUpdate(driver.shortName, field, value)}
                            />
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={() => setSimulationState('configuring')}>
                    <ChevronLeft size={16} className="mr-2" /> Back
                </Button>
                <Button onClick={() => setSimulationState('dashboard')}>
                    Proceed to Simulation <ChevronRight size={16} className="ml-2" />
                </Button>
            </CardFooter>
        </Card>
    );
}
