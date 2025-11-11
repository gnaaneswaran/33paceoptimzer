"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Page A', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Page B', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Page C', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Page D', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'Page E', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Page F', uv: 2390, pv: 3800, amt: 2500 },
  { name: 'Page G', uv: 3490, pv: 4300, amt: 2100 },
];

const MiniChart = ({ data, dataKey, stroke, fill }: any) => (
    <ResponsiveContainer width="100%" height={30}>
        <AreaChart data={data}>
            <defs>
                <linearGradient id={`gradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={fill} stopOpacity={0.4}/>
                    <stop offset="95%" stopColor={fill} stopOpacity={0}/>
                </linearGradient>
            </defs>
            <Area type="monotone" dataKey={dataKey} stroke={stroke} fill={`url(#gradient-${dataKey})`} strokeWidth={2} />
        </AreaChart>
    </ResponsiveContainer>
);

export default function TelemetryPanel() {
    return (
        <Card className="bg-card border-border/50">
            <CardHeader>
                <CardTitle className="text-lg">Telemetry: VER</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 text-sm font-mono">
                <div className="space-y-1">
                    <div className="flex justify-between items-center text-muted-foreground">
                        <span>Speed</span>
                        <span className="font-bold text-foreground">321 <span className="text-xs">km/h</span></span>
                    </div>
                    <MiniChart data={data} dataKey="uv" stroke="#E6002B" fill="#E6002B" />
                </div>
                <div className="space-y-1">
                    <div className="flex justify-between items-center text-muted-foreground">
                        <span>Throttle</span>
                        <span className="font-bold text-foreground">98%</span>
                    </div>
                     <MiniChart data={data} dataKey="pv" stroke="#34D399" fill="#34D399" />
                </div>
                <div className="space-y-1">
                    <div className="flex justify-between items-center text-muted-foreground">
                        <span>Brake</span>
                        <span className="font-bold text-foreground">0%</span>
                    </div>
                     <MiniChart data={data} dataKey="amt" stroke="#F87171" fill="#F87171" />
                </div>
                <div className="space-y-1">
                    <div className="flex justify-between items-center text-muted-foreground">
                        <span>Gear</span>
                        <span className="font-bold text-foreground">8</span>
                    </div>
                    {/* No chart for gear, it's discrete */}
                    <div className="h-[30px] w-full bg-muted/20 rounded-sm" />
                </div>
            </CardContent>
        </Card>
    );
}
