import { CotaCircuit } from "@/components/simulation/cota-circuit";
import { RedBullRingCircuit } from "@/components/simulation/redbull-ring-circuit";
import { GillesVilleneuveCircuit } from "@/components/simulation/gilles-villeneuve-circuit";
import { BarcelonaCatalunyaCircuit } from "@/components/simulation/barcelona-catalunya-circuit";
import { LeaderboardDriver } from "./leaderboard";

export type Circuit = {
    id: string;
    name: string;
    component: React.ComponentType<{ drivers: LeaderboardDriver[] }>;
};

export const circuits: Circuit[] = [
    { id: 'cota', name: 'Circuit of The Americas (COTA)', component: CotaCircuit },
    { id: 'redbull-ring', name: 'Red Bull Ring (Austria)', component: RedBullRingCircuit },
    { id: 'gilles-villeneuve', name: 'Circuit Gilles Villeneuve (Canada)', component: GillesVilleneuveCircuit },
    { id: 'barcelona-catalunya', name: 'Circuit de Barcelona-Catalunya (Spain)', component: BarcelonaCatalunyaCircuit },
];
