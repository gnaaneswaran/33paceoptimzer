"use client";

import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import {
    Car,
    Bolt,
    Bike,
    Info,
    Download,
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
import { cn } from "@/lib/utils";


const seriesIcons = {
    F1: <Car className="size-5" />,
    FE: <Bolt className="size-5" />,
    MotoGP: <Bike className="size-5" />,
};

const MainDashboard = () => (
    <div className="flex flex-1 overflow-hidden h-full">
        <div className="w-[55%] h-full p-4 md:p-6">
            <CircuitViewer />
        </div>
        <div className="w-[25%] h-full flex flex-col gap-6 p-4 md:p-6 overflow-hidden">
            <LiveLeaderboard />
             <ScrollArea className="flex-1 pr-1">
                <div className="flex flex-col gap-6">
                    <TelemetryPanel />
                    <StrategyPanel />
                </div>
            </ScrollArea>
        </div>
    </div>
);


const DashboardContent = () => {
    const { selectedSeries, currentView } = useSimulation();
    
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

    return (
        <div className="flex flex-col flex-1 h-full bg-background">
            <div className="p-4 md:p-6 border-b border-border">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                         {selectedSeries && seriesIcons[selectedSeries]}
                        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-primary">
                            {selectedSeries} Simulation
                        </h1>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap justify-center">
                        <Button variant="outline" size="sm"><Info className="mr-2 h-4 w-4" /> Judge View</Button>
                        <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export</Button>
                    </div>
                </div>
            </div>
            <div className="flex-1 overflow-hidden">
                {renderContent()}
            </div>
        </div>
    );
};


export default function DashboardLayout() {
  return (
    <SidebarProvider>
        <div className="flex w-full h-full">
            <div className="w-[20%] border-r border-border">
                <Sidebar>
                    <SidebarItems />
                </Sidebar>
            </div>
            <SidebarInset className="w-[80%] flex-1">
                <DashboardContent />
            </SidebarInset>
        </div>
    </SidebarProvider>
  );
}
