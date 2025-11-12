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
};

export const circuits: Circuit[] = [
    { id: 'cota', name: 'Circuit of The Americas (COTA)', totalLaps: 56, direction: 'counter-clockwise', component: CotaCircuit },
    { id: 'redbull-ring', name: 'Red Bull Ring (Austria)', totalLaps: 71, direction: 'clockwise', component: RedBullRingCircuit },
    { id: 'gilles-villeneuve', name: 'Circuit Gilles Villeneuve (Canada)', totalLaps: 70, direction: 'clockwise', component: GillesVilleneuveCircuit },
    { id: 'barcelona-catalunya', name: 'Circuit de Barcelona-Catalunya (Spain)', totalLaps: 66, direction: 'clockwise', component: BarcelonaCatalunyaCircuit },
];
