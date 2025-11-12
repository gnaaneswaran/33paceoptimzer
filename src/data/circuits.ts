import { CotaCircuit } from "@/components/simulation/cota-circuit";
import { RedBullRingCircuit } from "@/components/simulation/redbull-ring-circuit";
import { GillesVilleneuveCircuit } from "@/components/simulation/gilles-villeneuve-circuit";
import { BarcelonaCatalunyaCircuit } from "@/components/simulation/barcelona-catalunya-circuit";
import { LeaderboardDriver } from "./leaderboard";

export type Circuit = {
    id: string;
    name: string;
    totalLaps: number;
    direction: 'clockwise' | 'counter-clockwise';
    component: React.ComponentType<{ drivers: LeaderboardDriver[] }>;
    location: {
        lat: number;
        lon: number;
    };
};

export const circuits: Circuit[] = [
    { 
        id: 'cota', 
        name: 'Circuit of The Americas (COTA)', 
        totalLaps: 56, 
        direction: 'counter-clockwise', 
        component: CotaCircuit,
        location: { lat: 30.1338, lon: -97.6411 }
    },
    { 
        id: 'redbull-ring', 
        name: 'Red Bull Ring (Austria)', 
        totalLaps: 71, 
        direction: 'clockwise', 
        component: RedBullRingCircuit,
        location: { lat: 47.2197, lon: 14.7647 }
    },
    { 
        id: 'gilles-villeneuve', 
        name: 'Circuit Gilles Villeneuve (Canada)', 
        totalLaps: 70, 
        direction: 'clockwise', 
        component: GillesVilleneuveCircuit,
        location: { lat: 45.5000, lon: -73.5228 }
    },
    { 
        id: 'barcelona-catalunya', 
        name: 'Circuit de Barcelona-Catalunya (Spain)', 
        totalLaps: 66, 
        direction: 'clockwise', 
        component: BarcelonaCatalunyaCircuit,
        location: { lat: 41.5700, lon: 2.2611 }
    },
];
