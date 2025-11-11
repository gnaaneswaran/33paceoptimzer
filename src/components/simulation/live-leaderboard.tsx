import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const initialDrivers = [
  { pos: 1, name: 'VER', lap: 52, lastLap: '1:12.909', gap: '+0.000', tyre: 'H', status: 'running' },
  { pos: 2, name: 'NOR', lap: 52, lastLap: '1:13.112', gap: '+8.123', tyre: 'H', status: 'running' },
  { pos: 3, name: 'LEC', lap: 52, lastLap: '1:13.054', gap: '+9.981', tyre: 'H', status: 'running' },
  { pos: 4, name: 'SAI', lap: 51, lastLap: '1:13.501', gap: '+1 Lap', tyre: 'M', status: 'running' },
  { pos: 5, name: 'HAM', lap: 51, lastLap: '1:13.837', gap: '+1 Lap', tyre: 'M', status: 'pitting' },
];

export default function LiveLeaderboard() {
    return (
        <Card className="bg-card border-border/50">
            <CardHeader>
                <CardTitle className="text-lg flex justify-between items-center">
                    <span>Live Leaderboard</span>
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-muted-foreground">LAP 52/71</span>
                        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow className="text-xs">
                            <TableHead className="w-10">Pos</TableHead>
                            <TableHead>Driver</TableHead>
                            <TableHead>Gap</TableHead>
                            <TableHead className="text-center">Tyre</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {initialDrivers.map((driver) => (
                            <TableRow key={driver.pos} className="font-mono text-sm">
                                <TableCell className="text-center">{driver.pos}</TableCell>
                                <TableCell className="font-semibold">{driver.name}</TableCell>
                                <TableCell>{driver.gap}</TableCell>
                                <TableCell className="text-center">
                                    <Badge 
                                        className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold
                                            ${driver.tyre === 'H' ? 'bg-white text-black' : ''}
                                            ${driver.tyre === 'M' ? 'bg-yellow-400 text-black' : ''}
                                            ${driver.tyre === 'S' ? 'bg-red-500 text-white' : ''}
                                        `}
                                    >{driver.tyre}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
