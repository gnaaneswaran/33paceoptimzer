
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";

const placeholderData = [
    { pos: 1, name: 'VER', gap: 'Leader', color: '#0600EF' },
    { pos: 2, name: 'NOR', gap: '+1.4s', color: '#FF7F11' },
    { pos: 3, name: 'HAM', gap: '+3.2s', color: '#DC0000' },
    { pos: 4, name: 'LEC', gap: '+5.8s', color: '#DC0000' },
    { pos: 5, name: 'PIA', gap: '+7.1s', color: '#FF7F11' },
    { pos: 6, name: 'ALO', gap: '+10.3s', color: '#006F3A' },
    { pos: 7, name: 'RUS', gap: '+12.5s', color: '#00D2BE' },
    { pos: 8, name: 'SAI', gap: '+15.0s', color: '#005AFF' },
    { pos: 9, name: 'TSU', gap: '+18.9s', color: '#0600EF' },
    { pos: 10, name: 'OCO', gap: '+22.4s', color: '#B3B3B3' },
    { pos: 11, name: 'ALB', gap: '+24.1s', color: '#005AFF' },
    { pos: 12, name: 'STR', gap: '+26.3s', color: '#006F3A' },
    { pos: 13, name: 'GAS', gap: '+28.9s', color: '#0052cc' },
    { pos: 14, name: 'HUL', gap: '+30.1s', color: '#00A86B' },
    { pos: 15, name: 'BEA', gap: '+32.5s', color: '#B3B3B3' },
    { pos: 16, name: 'BOT', gap: '+34.8s', color: '#00A86B' },
    { pos: 17, name: 'RIC', gap: '+36.2s', color: '#FF6A00' },
    { pos: 18, name: 'MAG', gap: '+38.0s', color: '#B3B3B3' },
    { pos: 19, name: 'SAR', gap: '+40.1s', color: '#005AFF' },
    { pos: 20, name: 'ZHO', gap: '+42.7s', color: '#00A86B' },
];

export const LiveLeaderboardWidget = () => (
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
                        {placeholderData.map((driver) => (
                            <TableRow key={driver.pos}>
                                <TableCell className="font-medium p-4">{driver.pos}</TableCell>
                                <TableCell className="p-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-1.5 h-4 rounded-full" style={{ backgroundColor: driver.color }}></div>
                                        {driver.name}
                                    </div>
                                </TableCell>
                                <TableCell className="text-right font-mono p-4">{driver.gap}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ScrollArea>
        </CardContent>
    </Card>
);
