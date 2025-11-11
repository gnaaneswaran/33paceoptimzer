"use client";

import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import {
    Car,
    Bolt,
    Bike,
    Menu,
    Play,
    Pause,
    FastForward,
    Info,
    Download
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

const seriesIcons = {
    F1: <Car className="size-5" />,
    FE: <Bolt className="size-5" />,
    MotoGP: <Bike className="size-5" />,
};

const MainDashboard = () => (
    <div className="flex-1 p-4 md:p-6 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <CircuitViewer />
            </div>
            <div className="flex flex-col gap-6">
                <LiveLeaderboard />
                <TelemetryPanel />
                <StrategyPanel />
            </div>
        </div>

        <div className="mt-6 p-6 bg-card border border-border/50 rounded-lg">
            <h3 className="font-semibold text-foreground">Session Timeline & Replay</h3>
            <div className="h-24 flex items-center justify-center text-muted-foreground">
            [Replay Scrubber and Event Timeline Placeholder]
            </div>
        </div>

        <div className="mt-6 p-6 bg-card border border-border/50 rounded-lg">
            <h3 className="font-semibold text-foreground">Comparative Analytics</h3>
            <div className="h-40 flex items-center justify-center text-muted-foreground">
            [Telemetry Comparison and Heatmap Placeholder]
            </div>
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
            // Add other views here
            default:
                return <MainDashboard />;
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
                        <Button variant="outline" size="sm"><Play className="mr-2 h-4 w-4" /> Run Demo</Button>
                        <Button variant="outline" size="sm"><Pause className="mr-2 h-4 w-4" /> Pause</Button>
                        <Button variant="outline" size="sm"><FastForward className="mr-2 h-4 w-4" /> Speed x4</Button>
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
