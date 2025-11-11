"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CotaCircuit } from './cota-circuit';
import cotaMetadata from '@/lib/cota-metadata.json';
import { useSimulation } from "@/context/simulation-context";

export default function CircuitViewer() {
    const { selectedSeries } = useSimulation();

    return (
        <Card className="h-[400px] lg:h-full bg-card border-border/50">
            <CardHeader>
                <CardTitle className="text-lg flex justify-between items-center">
                    <span>{cotaMetadata.name}</span>
                    <span className="text-xs font-mono text-muted-foreground">{selectedSeries}</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="h-full pb-6">
                <div className="w-full h-full rounded-md bg-zinc-900/50 p-4">
                    <CotaCircuit />
                </div>
            </CardContent>
        </Card>
    );
}
