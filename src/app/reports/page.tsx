
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileJson, FileText } from "lucide-react";
import { PageLayout } from "@/components/performance-centre/page-layout";

const Section = ({ title, description, children }: { title: string, description: string, children: React.ReactNode }) => (
    <Card>
        <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
            {children}
        </CardContent>
    </Card>
);

const DataPoint = ({ label, value }: { label: string, value: string }) => (
    <div className="flex justify-between items-baseline py-2 border-b border-border/50 last:border-b-0">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono font-semibold">{value}</span>
    </div>
);

export default function ReportsPage() {
  return (
    <PageLayout 
        title="Race Reports & Strategy Insights"
        description="Post-race analytics including race summary, stint breakdowns, pitstop audits, tyre degradation, ΔD decision logs, and export options (PDF/CSV/JSON)."
    >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 space-y-6">
                 <Section title="Race Summary" description="Auto-generated overview of the last simulation.">
                    <div className="space-y-2 text-sm">
                        <DataPoint label="Final Position" value="P1" />
                        <DataPoint label="Total Race Time" value="1:28:45.123" />
                        <DataPoint label="Safety Cars" value="1" />
                        <DataPoint label="Strategy Used" value="2-Stop (S-M-S)" />
                        <DataPoint label="Weather" value="Dry -> Light Rain" />
                    </div>
                </Section>
                <Section title="Export Options" description="Download raw and summarized race data.">
                     <div className="flex flex-col space-y-3">
                        <Button variant="outline"><Download className="mr-2 h-4 w-4" /> PDF Summary</Button>
                        <Button variant="outline"><FileText className="mr-2 h-4 w-4" /> CSV Lap Data</Button>
                        <Button variant="outline"><FileJson className="mr-2 h-4 w-4" /> JSON Telemetry</Button>
                    </div>
                </Section>
            </div>
            <div className="md:col-span-2 space-y-6">
                <Section title="Stint Breakdown" description="Performance analysis for each tyre stint.">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="bg-border/20 p-4 rounded-lg">
                           <h4 className="font-bold mb-2">Stint 1 (Soft)</h4>
                           <DataPoint label="Duration" value="18 Laps" />
                           <DataPoint label="Avg. Lap" value="1:18.234" />
                           <DataPoint label="Degradation" value="-0.8s" />
                        </div>
                        <div className="bg-border/20 p-4 rounded-lg">
                           <h4 className="font-bold mb-2">Stint 2 (Medium)</h4>
                           <DataPoint label="Duration" value="25 Laps" />
                           <DataPoint label="Avg. Lap" value="1:18.991" />
                           <DataPoint label="Degradation" value="-0.4s" />
                        </div>
                        <div className="bg-border/20 p-4 rounded-lg">
                           <h4 className="font-bold mb-2">Stint 3 (Soft)</h4>
                           <DataPoint label="Duration" value="12 Laps" />
                           <DataPoint label="Avg. Lap" value="1:17.985" />
                           <DataPoint label="Degradation" value="-0.7s" />
                        </div>
                    </div>
                </Section>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Section title="Optimal Pitstop Audit" description="Analysis of pit strategy effectiveness.">
                        <div className="space-y-2 text-sm">
                            <DataPoint label="Recommended Stop" value="Lap 19" />
                            <DataPoint label="Actual Stop" value="Lap 18" />
                            <DataPoint label="Time Gain/Loss" value="+0.45s (Undercut)" />
                            <DataPoint label="ΔD Spike" value="0.3 -> 0.1" />
                        </div>
                    </Section>
                    <Section title="Tyre Degradation Report" description="Car-specific tyre performance model.">
                         <div className="space-y-2 text-sm">
                            <DataPoint label="Deg. Model" value="High Front-Left" />
                            <DataPoint label="Heat Cycles" value="3" />
                            <DataPoint label="Cliff Point" value="~Lap 28 (Soft)" />
                            <DataPoint label="Usage Warning" value="Over-usage" />
                        </div>
                    </Section>
                </div>
            </div>
        </div>
    </PageLayout>
  );
}
