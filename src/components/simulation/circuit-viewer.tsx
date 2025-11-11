import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CircuitSVG = () => (
    <svg viewBox="0 0 800 400" className="w-full h-full">
        <defs>
            <linearGradient id="drs-gradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(0,255,0,0.5)" />
                <stop offset="100%" stopColor="rgba(0,255,0,0)" />
            </linearGradient>
        </defs>
        {/* Track outline */}
        <path d="M 50,100 A 50,50 0 0 1 100,50 H 700 A 50,50 0 0 1 750,100 V 300 A 50,50 0 0 1 700,350 H 100 A 50,50 0 0 1 50,300 Z" fill="none" stroke="#333" strokeWidth="20" />
        
        {/* Pit Lane */}
        <path d="M 100,330 H 700" fill="none" stroke="#555" strokeWidth="2" strokeDasharray="5,5" />
        <text x="400" y="345" textAnchor="middle" fill="#888" fontSize="10" fontFamily="monospace">PIT LANE</text>

        {/* DRS Zone */}
        <rect x="250" y="30" width="300" height="20" fill="url(#drs-gradient)" />
        <text x="400" y="25" textAnchor="middle" fill="lime" fontSize="10" fontFamily="monospace">DRS ZONE</text>

        {/* Sector markers */}
        <line x1="250" y1="50" x2="250" y2="350" stroke="rgba(255,255,0,0.5)" strokeWidth="1" />
        <text x="245" y="180" textAnchor="end" fill="yellow" fontSize="10" transform="rotate(-90, 245, 180)">SECTOR 1</text>
        <line x1="550" y1="50" x2="550" y2="350" stroke="rgba(255,0,255,0.5)" strokeWidth="1" />
        <text x="555" y="220" textAnchor="start" fill="magenta" fontSize="10" transform="rotate(90, 555, 220)">SECTOR 2</text>
        <line x1="100" y1="40" x2="100" y2="60" stroke="white" strokeWidth="2" />
        <text x="95" y="35" textAnchor="end" fill="white" fontSize="10">START/FINISH</text>

        {/* Animated Agent (Car) */}
        <circle id="car" r="5" fill="#E6002B">
            <animateMotion dur="20s" repeatCount="indefinite" path="M 50,100 A 50,50 0 0 1 100,50 H 700 A 50,50 0 0 1 750,100 V 300 A 50,50 0 0 1 700,350 H 100 A 50,50 0 0 1 50,300 Z" />
        </circle>
        <circle r="5" fill="#6CD3BF">
            <animateMotion dur="20.2s" repeatCount="indefinite" path="M 50,100 A 50,50 0 0 1 100,50 H 700 A 50,50 0 0 1 750,100 V 300 A 50,50 0 0 1 700,350 H 100 A 50,50 0 0 1 50,300 Z" />
        </circle>
    </svg>
);


export default function CircuitViewer() {
    return (
        <Card className="h-[400px] lg:h-full bg-card border-border/50">
            <CardHeader>
                <CardTitle className="text-lg flex justify-between items-center">
                    <span>Circuit View</span>
                    <span className="text-xs font-mono text-muted-foreground">MONACO GRAND PRIX</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="h-full pb-6">
                <div className="w-full h-full rounded-md bg-zinc-900/50 p-4">
                    <CircuitSVG />
                </div>
            </CardContent>
        </Card>
    );
}
