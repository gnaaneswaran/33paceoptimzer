import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function StrategyPanel() {
  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Strategy: VER</CardTitle>
      </CardHeader>
      <CardContent className="text-sm font-mono space-y-4">
        <div>
          <h4 className="font-bold text-muted-foreground mb-2">Current Stint</h4>
          <div className="flex justify-between items-center">
            <span>Tyre: Hard (C2)</span>
            <span>Laps: 12/35</span>
          </div>
          <div className="w-full bg-muted/20 rounded-full h-1.5 mt-1">
            <div className="bg-primary h-1.5 rounded-full" style={{ width: `${(12/35)*100}%` }}></div>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-muted-foreground mb-2">Optimal Pit Window</h4>
          <div className="flex justify-between items-center">
            <span>Projected Laps</span>
            <Badge variant="secondary">55 - 58</Badge>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-muted-foreground mb-2">Projected Position</h4>
          <div className="flex justify-between items-center">
            <span>Post-Pit Position</span>
            <Badge variant="secondary">P3 (Gap: +2.4s)</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
