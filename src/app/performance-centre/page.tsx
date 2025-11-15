
"use client";

import Header from "@/components/layout/header";
import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import PerformanceSidebarItems from "@/components/performance-centre/sidebar-items";
import { OptimalPitstopsWidget } from "@/components/performance-centre/optimal-pitstops-widget";
import { TelemetryStreamWidget } from "@/components/performance-centre/telemetry-stream-widget";
import { DecisionDivergenceWidget } from "@/components/performance-centre/decision-divergence-widget";
import { useSimulation } from "@/context/simulation-context";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";

const DriverSelector = () => {
    const { drivers, setSelectedDriver, selectedDriver } = useSimulation();

    if (!drivers || drivers.length === 0) {
        return null;
    }
    
    const selectedDriverShortName = selectedDriver?.shortName || drivers[0]?.shortName;

    const handleDriverChange = (shortName: string) => {
        const driver = drivers.find(d => d.shortName === shortName);
        if (driver) {
            setSelectedDriver(driver);
        }
    };
    
    return (
        <Select onValueChange={handleDriverChange} defaultValue={selectedDriverShortName}>
            <SelectTrigger className="w-[180px] h-9">
                <SelectValue placeholder="Select Driver..." />
            </SelectTrigger>
            <SelectContent>
                {drivers.map(driver => (
                     <SelectItem key={driver.shortName} value={driver.shortName}>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: driver.teamColor }} />
                            <span>{driver.name}</span>
                        </div>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
};


export default function PerformanceCentrePage() {
    const { isRunning, drivers } = useSimulation();

    if (!isRunning && drivers.length <= 1) {
        return (
            <div className="flex flex-col h-screen bg-background text-foreground">
                <Header />
                 <main className="flex-1 flex pt-16">
                    <SidebarProvider>
                        <div className="flex w-full h-full">
                            <Sidebar>
                                <PerformanceSidebarItems />
                            </Sidebar>
                            <SidebarInset>
                                <div className="flex-1 flex items-center justify-center">
                                    <Card className="w-full max-w-md text-center">
                                        <CardHeader>
                                            <CardTitle>No Active Simulation</CardTitle>
                                            <CardDescription>
                                                To view the Performance Centre, please start a race from the simulation page.
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <Button asChild>
                                                <Link href="/simulation">Start a New Simulation</Link>
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </div>
                            </SidebarInset>
                        </div>
                    </SidebarProvider>
                </main>
            </div>
        )
    }

  return (
    <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden">
        <Header />
        <main className="flex-1 flex pt-16 overflow-hidden">
            <SidebarProvider>
                <div className="flex w-full h-full">
                    <Sidebar>
                        <PerformanceSidebarItems />
                    </Sidebar>
                    <SidebarInset>
                        <ScrollArea className="h-full">
                            <div className="p-4 md:p-6 space-y-6">
                                <div className="flex justify-between items-center">
                                    <h1 className="text-3xl font-bold tracking-tight">Performance Centre</h1>
                                    <DriverSelector />
                                </div>
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                    <div className="lg:col-span-1">
                                        <DecisionDivergenceWidget />
                                    </div>
                                    <div className="lg:col-span-2">
                                        <OptimalPitstopsWidget />
                                    </div>
                                </div>
                                <TelemetryStreamWidget />
                            </div>
                        </ScrollArea>
                    </SidebarInset>
                </div>
            </SidebarProvider>
        </main>
    </div>
  );
}
