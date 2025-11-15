
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import PerformanceSidebarItems from "@/components/performance-centre/sidebar-items";
import { LiveLeaderboardWidget } from "@/components/performance-centre/live-leaderboard-widget";
import { OptimalPitstopsWidget } from "@/components/performance-centre/optimal-pitstops-widget";
import { TelemetryStreamWidget } from "@/components/performance-centre/telemetry-stream-widget";
import { DecisionDivergenceWidget } from "@/components/performance-centre/decision-divergence-widget";

export default function PerformanceCentrePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
        <Header />
        <main className="flex-1 flex pt-16">
            <SidebarProvider>
                <div className="flex w-full min-h-[calc(100vh-8rem)]">
                    <div className="w-[20%] border-r border-border">
                        <Sidebar>
                            <PerformanceSidebarItems />
                        </Sidebar>
                    </div>
                    <SidebarInset className="w-[80%] flex-1">
                        <div className="p-4 md:p-6 h-full overflow-y-auto">
                            <h1 className="text-3xl font-bold tracking-tight mb-6">Performance Centre</h1>
                            <div className="grid grid-cols-12 gap-6 h-full">
                                <div className="col-span-12 lg:col-span-4 lg:row-span-6">
                                    <LiveLeaderboardWidget />
                                </div>
                                <div className="col-span-12 md:col-span-6 lg:col-span-4 lg:row-span-4">
                                    <OptimalPitstopsWidget />
                                </div>
                                <div className="col-span-12 md:col-span-6 lg:col-span-4 lg:row-span-6 lg:col-start-9">
                                    <DecisionDivergenceWidget />
                                </div>
                                <div className="col-span-12 lg:col-span-4 lg:row-span-6 lg:col-start-5">
                                    <TelemetryStreamWidget />
                                </div>
                            </div>
                        </div>
                    </SidebarInset>
                </div>
            </SidebarProvider>
        </main>
        <Footer />
    </div>
  );
}
