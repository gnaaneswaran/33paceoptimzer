
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";
import { HelpCircle } from "lucide-react";

const data = Array.from({ length: 20 }, (_, i) => ({
  time: i,
  value: Math.random() * 0.2 + (i > 15 ? 0.8 : 0.1),
}));


export const DecisionDivergenceWidget = () => (
    <Card className="h-full flex flex-col">
        <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle>Decision Divergence (ΔD)</CardTitle>
                    <CardDescription>Deviation from optimal strategy</CardDescription>
                </div>
                <HelpCircle className="h-5 w-5 text-muted-foreground cursor-help" />
            </div>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-center items-center">
            <div className="text-6xl font-black text-amber-400 mb-4">
                0.82
            </div>
             <p className="text-sm text-muted-foreground mb-6">High Divergence - Pit stop overdue</p>
            <div className="w-full h-24">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorDD" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <Tooltip 
                             contentStyle={{
                                background: "hsl(var(--background))",
                                borderColor: "hsl(var(--border))",
                            }}
                            labelFormatter={() => ''}
                        />
                        <Area dataKey="value" type="monotone" strokeWidth={2} stroke="hsl(var(--primary))" fill="url(#colorDD)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </CardContent>
    </Card>
);
