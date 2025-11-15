
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { PageLayout } from "@/components/performance-centre/page-layout";

const radarData = [
  { subject: 'Pace', A: 90, fullMark: 100 },
  { subject: 'Consistency', A: 75, fullMark: 100 },
  { subject: 'Tyre Mgmt', A: 85, fullMark: 100 },
  { subject: 'Aggression', A: 70, fullMark: 100 },
  { subject: 'Energy Mgmt', A: 80, fullMark: 100 },
];

const scoringCategories = [
    { title: "Pace Score", description: "Lap time relative to field baseline, weighted by tyre state, fuel load, and track evolution.", value: "92.1", color: "text-green-400" },
    { title: "Consistency Score", description: "Variation between consecutive laps and error detection from telemetry.", value: "88.5", color: "text-amber-400" },
    { title: "Aggression Index", description: "Overtake attempts, defensive moves, and braking depth analysis.", value: "75.3", color: "text-red-400" },
    { title: "Tyre & Energy Management", description: "Tyre conservation, ERS usage patterns, and overuse/underuse detection.", value: "95.8", color: "text-blue-400" },
];

const mistakeData = [
    { label: "Lock-up Events", value: "2", description: "Speed drop anomalies detected" },
    { label: "Wheelspin Moments", value: "5", description: "Traction loss on exit" },
    { label: "Track Limit Warnings", value: "3", description: "Running wide in key corners" },
    { label: "Random Spikes", value: "1", description: "Anomalous telemetry data point" },
];

const sectorData = [
    { sector: "Sector 1", strength: "Braking Technique", status: "strength", color: "bg-green-500/20 text-green-300" },
    { sector: "Sector 2", strength: "Mid-Corner Stability", status: "neutral", color: "bg-amber-500/20 text-amber-300" },
    { sector: "Sector 3", strength: "Exit Traction", status: "weakness", color: "bg-red-500/20 text-red-300" },
];

export default function DriverAnalysisPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <PageLayout
      title="Driver Analysis"
      description="Driver performance scoring: pace, consistency, aggression index, tyre/energy management, sector strengths, telemetry-based mistake detection, and radar-chart profiles."
    >
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4">
             <Card className="h-full">
                <CardHeader>
                    <CardTitle>Driver Profile: VER</CardTitle>
                    <CardDescription>Recent Trend: Improving</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center h-[260px] items-center">
                    {isMounted && (
                        <RadarChart cx={150} cy={130} outerRadius={80} width={300} height={260} data={radarData}>
                            <defs>
                                <linearGradient id="radarGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.6}/>
                                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.2}/>
                                </linearGradient>
                            </defs>
                            <PolarGrid stroke="hsl(var(--border))" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar name="VER" dataKey="A" stroke="hsl(var(--primary))" fill="url(#radarGradient)" fillOpacity={0.8} />
                        </RadarChart>
                    )}
                </CardContent>
            </Card>
        </div>
        <div className="col-span-12 lg:col-span-8 grid grid-cols-2 gap-6">
            {scoringCategories.map(cat => (
                <Card key={cat.title}>
                    <CardHeader>
                        <CardTitle className="text-lg">{cat.title}</CardTitle>
                        <CardDescription className="text-xs">{cat.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className={`text-5xl font-black ${cat.color}`}>{cat.value}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
         <div className="col-span-12 lg:col-span-8">
            <Card>
                <CardHeader>
                    <CardTitle>Mistake Detection</CardTitle>
                    <CardDescription>Telemetry-based event flagging from last session.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {mistakeData.map(item => (
                        <div key={item.label} className="bg-border/20 p-4 rounded-lg">
                            <p className="text-2xl font-bold text-primary">{item.value}</p>
                            <p className="text-sm font-semibold">{item.label}</p>
                            <p className="text-xs text-muted-foreground">{item.description}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
        <div className="col-span-12 lg:col-span-4">
             <Card>
                <CardHeader>
                    <CardTitle>Sector-Wise Breakdown</CardTitle>
                    <CardDescription>Strengths and weaknesses by track sector.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                     {sectorData.map(item => (
                        <div key={item.sector} className={`p-3 rounded-lg ${item.color}`}>
                            <p className="font-bold">{item.sector}</p>
                            <p className="text-sm">{item.strength}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>

      </div>
    </PageLayout>
  );
}
