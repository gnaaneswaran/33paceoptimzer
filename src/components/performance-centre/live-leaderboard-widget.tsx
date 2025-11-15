"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSimulation } from "@/context/simulation-context";

export const LiveLeaderboardWidget = () => {
    const { drivers } = useSimulation();

    // Sort drivers by rank if it exists, otherwise use original order
    const sortedDrivers = [...drivers].sort((a: any, b: any) => (a.rank || a.pos) - (b.rank || b.pos));

    const getGap = (driver: any, leader: any) => {
        if (!leader || driver.shortName === leader.shortName) return 'Leader';
        if (typeof driver.gap === 'number') {
            return `+${driver.gap.toFixed(3)}`;
        }
        return driver.gap || '+0.000';
    };

    const leader = sortedDrivers[0];

    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle>Live Leaderboard</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0">
                <ScrollArea className="h-full">
                    <Table>
                        <TableHeader className="sticky top-0 bg-card z-10">
                            <TableRow>
                                <TableHead className="w-[50px] p-4">Pos</TableHead>
                                <TableHead className="p-4">Driver</TableHead>
                                <TableHead className="text-right p-4">Gap</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedDrivers.map((driver: any) => (
                                <TableRow key={driver.shortName}>
                                    <TableCell className="font-medium p-4">{driver.rank || driver.pos}</TableCell>
                                    <TableCell className="p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-4 rounded-full" style={{ backgroundColor: driver.teamColor }}></div>
                                            {driver.shortName}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right font-mono p-4">{getGap(driver, leader)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </ScrollArea>
            </CardContent>
        </Card>
    );
};
