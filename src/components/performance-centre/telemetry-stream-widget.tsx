
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export const TelemetryStreamWidget = () => (
    <Card className="h-full flex flex-col">
        <CardHeader>
            <CardTitle>Telemetry Stream</CardTitle>
            <CardDescription>Live data from car #1 (VER)</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 grid grid-cols-2 gap-4 font-mono text-sm">
            <div className="bg-border/20 p-3 rounded-lg">
                <p className="text-muted-foreground">Speed</p>
                <p className="text-2xl font-bold text-primary">328 <span className="text-base font-normal">km/h</span></p>
            </div>
             <div className="bg-border/20 p-3 rounded-lg">
                <p className="text-muted-foreground">RPM</p>
                <p className="text-2xl font-bold">11,800</p>
            </div>
             <div className="bg-border/20 p-3 rounded-lg">
                <p className="text-muted-foreground">Throttle</p>
                <p className="text-2xl font-bold text-green-400">100%</p>
            </div>
             <div className="bg-border/20 p-3 rounded-lg">
                <p className="text-muted-foreground">Brake</p>
                <p className="text-2xl font-bold text-red-400">0%</p>
            </div>
             <div className="bg-border/20 p-3 rounded-lg col-span-2">
                <p className="text-muted-foreground">DRS</p>
                <p className="text-2xl font-bold text-cyan-400">OPEN</p>
            </div>
             <div className="bg-border/20 p-3 rounded-lg">
                <p className="text-muted-foreground">Gear</p>
                <p className="text-2xl font-bold">8</p>
            </div>
             <div className="bg-border/20 p-3 rounded-lg">
                <p className="text-muted-foreground">ERS</p>
                <p className="text-2xl font-bold">92%</p>
            </div>
        </CardContent>
    </Card>
);
