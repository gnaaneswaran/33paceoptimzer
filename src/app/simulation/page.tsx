import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import SeriesSelector from "@/components/simulation/series-selector";
import CircuitViewer from "@/components/simulation/circuit-viewer";
import LiveLeaderboard from "@/components/simulation/live-leaderboard";
import TelemetryPanel from "@/components/simulation/telemetry-panel";
import StrategyPanel from "@/components/simulation/strategy-panel";
import { Button } from "@/components/ui/button";
import { Play, Pause, FastForward, Info, Download } from "lucide-react";

export default function SimulationPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 container-fluid mt-16">
        <div className="p-4 md:p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-primary">Run Simulation</h1>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm"><Play className="mr-2 h-4 w-4" /> Run Demo</Button>
              <Button variant="outline" size="sm"><Pause className="mr-2 h-4 w-4" /> Pause</Button>
              <Button variant="outline" size="sm"><FastForward className="mr-2 h-4 w-4" /> Speed x4</Button>
              <Button variant="outline" size="sm"><Info className="mr-2 h-4 w-4" /> Judge View</Button>
              <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export</Button>
            </div>
          </div>
          
          <SeriesSelector />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <div className="lg:col-span-2">
              <CircuitViewer />
            </div>
            <div className="flex flex-col gap-6">
              <LiveLeaderboard />
              <TelemetryPanel />
              <StrategyPanel />
            </div>
          </div>

          {/* Secondary Row: Replay, Timeline, etc. - Placeholder */}
          <div className="mt-6 p-6 bg-card border border-border/50 rounded-lg">
            <h3 className="font-semibold text-foreground">Session Timeline & Replay</h3>
            <div className="h-24 flex items-center justify-center text-muted-foreground">
              [Replay Scrubber and Event Timeline Placeholder]
            </div>
          </div>

          {/* Lower Section: Analytics, Export - Placeholder */}
           <div className="mt-6 p-6 bg-card border border-border/50 rounded-lg">
            <h3 className="font-semibold text-foreground">Comparative Analytics</h3>
            <div className="h-40 flex items-center justify-center text-muted-foreground">
              [Telemetry Comparison and Heatmap Placeholder]
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
