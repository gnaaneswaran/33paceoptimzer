
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

const TelemetryDataPoint = ({ label, value, unit, valueColor }: { label: string, value: string | number, unit?: string, valueColor?: string }) => (
    <div className="bg-border/20 p-3 rounded-lg">
        <p className="text-muted-foreground">{label}</p>
        <p className={`text-2xl font-bold ${valueColor}`}>
            {value} {unit && <span className="text-base font-normal">{unit}</span>}
        </p>
    </div>
);

export const TelemetryStreamWidget = () => (
    <Card className="h-full flex flex-col">
        <CardHeader>
            <CardTitle>Telemetry Stream</CardTitle>
            <CardDescription>Live data from car #1 (VER)</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
            <ScrollArea className="h-full pr-3">
                <div className="grid grid-cols-2 gap-4 font-mono text-sm">
                    <TelemetryDataPoint label="Speed" value={328} unit="km/h" valueColor="text-primary" />
                    <TelemetryDataPoint label="RPM" value="11,800" />
                    <TelemetryDataPoint label="Throttle" value="100%" valueColor="text-green-400" />
                    <TelemetryDataPoint label="Brake" value="0%" valueColor="text-red-400" />
                    <TelemetryDataPoint label="DRS" value="OPEN" valueColor="text-cyan-400" />
                    <TelemetryDataPoint label="Gear" value={8} />
                    <TelemetryDataPoint label="ERS Mode" value="Hotlap" />
                    <TelemetryDataPoint label="ERS Charge" value="92%" />
                    <TelemetryDataPoint label="Tyre Temp FL" value="98°C" />
                    <TelemetryDataPoint label="Tyre Temp FR" value="99°C" />
                    <TelemetryDataPoint label="Tyre Temp RL" value="102°C" />
                    <TelemetryDataPoint label="Tyre Temp RR" value="103°C" />
                </div>
            </ScrollArea>
        </CardContent>
    </Card>
);
