
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/components/performance-centre/page-layout";

const StatusIndicator = ({ status }: { status: 'healthy' | 'warning' | 'error' }) => {
    const color = {
        healthy: 'bg-green-500',
        warning: 'bg-yellow-500',
        error: 'bg-red-500',
    }[status];
    return <div className={`w-3 h-3 rounded-full ${color}`}></div>;
}

const HealthBar = ({ label, value, status }: { label: string, value: string, status: 'healthy' | 'warning' | 'error' }) => (
    <div className="flex items-center gap-3">
        <StatusIndicator status={status} />
        <span className="text-sm font-medium w-32">{label}</span>
        <span className="text-sm font-mono text-muted-foreground">{value}</span>
    </div>
);


const engineStatus = [
    { label: "Simulation Mode", value: "Live", status: "healthy" },
    { label: "Current Tick Rate", value: "50 Hz", status: "healthy" },
    { label: "Avg. Compute", value: "18ms", status: "healthy" },
    { label: "Cloud Functions", value: "2/2 Active", status: "healthy" },
];

const streamStatus = [
    { label: "Leaderboard", value: "1s updates", status: "healthy" },
    { label: "Telemetry Pkts/s", value: "480", status: "healthy" },
    { label: "Dropped Packets", value: "0.01%", status: "warning" },
    { label: "Listeners", value: "3", status: "healthy" },
];

const backendHealth = [
    { label: "Firestore Reads", value: "1.2k/min", status: "warning" },
    { label: "Firestore Writes", value: "3.4k/min", status: "error" },
    { label: "RTDB Bandwidth", value: "2.1 MB/s", status: "healthy" },
    { label: "Load Warnings", value: "1 (High Writes)", status: "warning" },
]

const clientHealth = [
    { label: "Browser", value: "Chrome 125", status: "healthy" },
    { label: "Rendering FPS", value: "58", status: "warning" },
    { label: "CPU Load (UI)", value: "15%", status: "healthy" },
    { label: "Memory Usage", value: "256 MB", status: "healthy" },
]

export default function SystemInfoPage() {
  return (
    <PageLayout
        title="System Information"
        description="Live diagnostics of simulation engine, telemetry stream health, ΔD model status, Firebase usage metrics, device performance, and error logs."
    >
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
             <Card>
                <CardHeader>
                    <CardTitle>Simulation Engine</CardTitle>
                    <CardDescription>Core physics and logic controller status.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {engineStatus.map(item => <HealthBar key={item.label} {...item} />)}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Data Streams</CardTitle>
                    <CardDescription>Real-time data ingress and egress monitor.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {streamStatus.map(item => <HealthBar key={item.label} {...item} />)}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Backend Health</CardTitle>
                    <CardDescription>Firebase and server-side resource usage.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {backendHealth.map(item => <HealthBar key={item.label} {...item} />)}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Device/Client Info</CardTitle>
                    <CardDescription>User-side performance metrics.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     {clientHealth.map(item => <HealthBar key={item.label} {...item} />)}
                </CardContent>
            </Card>
        </div>
    </PageLayout>
  );
}
