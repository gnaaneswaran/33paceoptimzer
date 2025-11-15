
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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
];

export const LiveLeaderboardWidget = () => (
    <Card className="h-full flex flex-col">
        <CardHeader>
            <CardTitle>Live Leaderboard</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto no-scrollbar">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[50px]">Pos</TableHead>
                        <TableHead>Driver</TableHead>
                        <TableHead className="text-right">Gap</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {placeholderData.map((driver) => (
                        <TableRow key={driver.pos}>
                            <TableCell className="font-medium">{driver.pos}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: driver.color }}></div>
                                    {driver.name}
                                </div>
                            </TableCell>
                            <TableCell className="text-right font-mono">{driver.gap}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
);
