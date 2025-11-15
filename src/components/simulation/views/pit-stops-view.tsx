
"use client";

import { useSimulation } from "@/context/simulation-context";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function PitStopsView() {
    const { drivers } = useSimulation();

    // Create a flat list of all pit stops from all drivers
    const allPitStops = drivers.flatMap(driver => 
        (driver.pitStops || []).map(pitStop => ({
            ...pitStop,
            driverName: driver.name,
            driverShortName: driver.shortName,
            teamColor: driver.teamColor,
            totalStops: driver.pitStopsMade || 0
        }))
    ).sort((a, b) => b.lap - a.lap); // Sort by most recent lap first

    return (
        <ScrollArea className="h-full">
            <div className="p-4 md:p-6 h-full">
                <h2 className="text-2xl font-bold tracking-tight mb-6">Pit Stop Report</h2>
                <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Driver</TableHead>
                                <TableHead>Lap</TableHead>
                                <TableHead>Time Lost</TableHead>
                                <TableHead className="text-right">Total Stops</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {allPitStops.length > 0 ? (
                                allPitStops.map((pit, index) => (
                                    <TableRow key={`${pit.driverShortName}-${index}`}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: pit.teamColor }} />
                                                <span className="font-medium">{pit.driverName}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>{pit.lap}</TableCell>
                                        <TableCell>{(pit.pitTime / 1000).toFixed(2)}s</TableCell>
                                        <TableCell className="text-right">
                                            <Badge variant="secondary">{pit.totalStops}</Badge>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                                        No pit stops have been made yet.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </ScrollArea>
    );
}
