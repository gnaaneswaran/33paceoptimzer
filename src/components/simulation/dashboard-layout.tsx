"use client";

import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import {
    Car,
    Bolt,
    Bike,
    Play,
    Pause,
    FastForward,
    Info,
    Download,
    RotateCcw
} from "lucide-react";
import SidebarItems from "./sidebar-items";
import { useSimulation } from "@/context/simulation-context";
import { Button } from "../ui/button";
import CircuitViewer from "./circuit-viewer";
import LiveLeaderboard from "./live-leaderboard";
import TelemetryPanel from "./telemetry-panel";
import StrategyPanel from "./strategy-panel";
import DriversView from "./views/drivers-view";
import ConstructorsView from "./views/constructors-view";
import LeaderboardView from "./views/leaderboard-view";
import { ScrollArea } from "../ui/scroll-area";
import React from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";


const seriesIcons = {
    F1: <Car className="size-5" />,
    FE: <Bolt className="size-5" />,
    MotoGP: <Bike className="size-5" />,
};

const MainDashboard = () => (
    <div className="flex-1 p-4 md:p-6 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
            <div className="lg:col-span-7 xl:col-span-8 h-full">
                <CircuitViewer />
            </div>
            <div className="lg:col-span-5 xl:col-span-4 h-full flex flex-col gap-6">
                <LiveLeaderboard />
                 <ScrollArea className="flex-1">
                    <div className="flex flex-col gap-6 pr-1">
                        <TelemetryPanel />
                        <StrategyPanel />
                    </div>
                </ScrollArea>
            </div>
        </div>
    </div>
);


const DashboardContent = () => {
    const { selectedSeries, currentView, isRunning, isPaused, runSimulation, pauseSimulation, resetSimulation, simulationSpeed, setSimulationSpeed } = useSimulation();
    
    const renderContent = () => {
        switch (currentView) {
            case 'simulate':
                return <MainDashboard />;
            case 'drivers':
                return <DriversView />;
            case 'constructors':
                return <ConstructorsView />;
            case 'leaderboard':
                return <LeaderboardView />;
            default:
                return <MainDashboard />;
        }
    };

    const handleRunPause = () => {
        if (isRunning) {
            pauseSimulation();
        } else {
            runSimulation();
        }
    };

    return (
        <div className="flex flex-col flex-1 h-full">
            <div className="p-4 md:p-6 border-b border-border">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                         {selectedSeries && seriesIcons[selectedSeries]}
                        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-primary">
                            {selectedSeries} Simulation
                        </h1>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap justify-center">
                        <Button variant="outline" size="sm" onClick={handleRunPause}>
                            {isRunning && !isPaused ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                            {isRunning && !isPaused ? 'Pause' : 'Run'}
                        </Button>
                        <Button variant="outline" size="sm" onClick={resetSimulation}><RotateCcw className="mr-2 h-4 w-4" /> Reset</Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                               <Button variant="outline" size="sm"><FastForward className="mr-2 h-4 w-4" /> Speed x{simulationSpeed}</Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem onClick={() => setSimulationSpeed(0.5)}>x0.5</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setSimulationSpeed(1)}>x1</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setSimulationSpeed(2)}>x2</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setSimulationSpeed(4)}>x4</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <Button variant="outline" size="sm"><Info className="mr-2 h-4 w-4" /> Judge View</Button>
                        <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export</Button>
                    </div>
                </div>
            </div>
            {renderContent()}
        </div>
    );
};


export default function DashboardLayout() {
  return (
    <SidebarProvider>
        <div className="flex h-[calc(100vh-theme(spacing.16))]">
            <Sidebar>
                <SidebarItems />
            </Sidebar>
            <SidebarInset>
                <DashboardContent />
            </SidebarInset>
        </div>
    </SidebarProvider>
  );
}
