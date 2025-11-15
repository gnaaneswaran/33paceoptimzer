"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { lap: 10, '1-Stop': 55, '2-Stop': 60 },
  { lap: 20, '1-Stop': 65, '2-Stop': 68 },
  { lap: 30, '1-Stop': 72, '2-Stop': 70 },
  { lap: 40, '1-Stop': 75, '2-Stop': 71 },
  { lap: 50, '1-Stop': 80, '2-Stop': 74 },
  { lap: 60, '1-Stop': 90, '2-Stop': 80 },
];

export const OptimalPitstopsWidget = () => (
    <Card className="h-full flex flex-col">
        <CardHeader>
            <CardTitle>Optimal Pitstops</CardTitle>
            <CardDescription>Projected race time based on strategy</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 -ml-6">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <defs>
                        <linearGradient id="color1Stop" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="color2Stop" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="lap" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `L${value}`} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}m`} />
                    <Tooltip
                        contentStyle={{
                            background: "hsl(var(--background))",
                            borderColor: "hsl(var(--border))",
                        }}
                    />
                    <Legend wrapperStyle={{fontSize: "12px"}} iconSize={10} />
                    <Area type="monotone" dataKey="1-Stop" stroke="hsl(var(--chart-1))" fill="url(#color1Stop)" />
                    <Area type="monotone" dataKey="2-Stop" stroke="hsl(var(--chart-2))" fill="url(#color2Stop)" />
                </AreaChart>
            </ResponsiveContainer>
        </CardContent>
    </Card>
);
