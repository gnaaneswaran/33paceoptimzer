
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
    <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden">
        <Header />
        <main className="flex-1 flex pt-16 overflow-hidden">
            <SidebarProvider>
                <div className="flex w-full h-full">
                    <Sidebar>
                        <PerformanceSidebarItems />
                    </Sidebar>
                    <SidebarInset>
                        <div className="p-4 md:p-6 h-full">
                            <div className="h-full grid grid-cols-12 grid-rows-6 gap-6">
                                <div className="col-span-12 lg:col-span-4 row-span-6">
                                    <LiveLeaderboardWidget />
                                </div>
                                <div className="col-span-12 md:col-span-6 lg:col-span-4 row-span-3">
                                    <OptimalPitstopsWidget />
                                </div>
                                <div className="col-span-12 md:col-span-6 lg:col-span-4 row-span-3">
                                    <TelemetryStreamWidget />
                                </div>
                                <div className="col-span-12 lg:col-span-4 row-span-6">
                                    <DecisionDivergenceWidget />
                                </div>
                            </div>
                        </div>
                    </SidebarInset>
                </div>
            </SidebarProvider>
        </main>
    </div>
  );
}
