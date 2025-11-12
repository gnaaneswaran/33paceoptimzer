import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSimulation } from "@/context/simulation-context";

const DataPoint = ({ label, value, valueClassName }: { label: string; value: React.ReactNode, valueClassName?: string }) => (
    <div className="flex justify-between items-baseline">
        <span className="text-muted-foreground">{label}</span>
        <span className={`font-semibold text-foreground ${valueClassName}`}>{value}</span>
    </div>
);

const F1StrategyPanel = ({ currentLap, selectedCircuit }: { currentLap: number, selectedCircuit: any }) => (
  <>
    <CardHeader>
      <CardTitle className="text-lg">Stint & Telemetry: VER</CardTitle>
    </CardHeader>
    <CardContent className="text-sm font-mono grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
      <div className="space-y-3">
          <DataPoint label="Tyre" value={<Badge variant="secondary" className="bg-white text-black font-bold">Hard C2</Badge>} />
          <DataPoint label="Tyre Age" value="12 Laps" />
          <DataPoint label="Pace vs. Avg" value="-0.18s" valueClassName="text-green-400" />
          <DataPoint label="Est. Tyre Life" value="23 Laps" />
          <DataPoint label="Track Temp" value="42°C" />
      </div>
      <div className="space-y-3">
          <DataPoint label="Driver State" value={<Badge variant="secondary" className="bg-yellow-500/10 text-yellow-400">P1 - Leading</Badge>} />
          <DataPoint label="Current Lap" value={`${currentLap} / ${selectedCircuit.totalLaps}`} />
          <DataPoint label="Fuel Load" value="28 kg" />
          <DataPoint label="Next Pit Window" value="Laps 55-58" />
          <DataPoint label="Grip Level" value="96%" />
      </div>
    </CardContent>
  </>
);

const FEStrategyPanel = ({ currentLap, selectedCircuit }: { currentLap: number, selectedCircuit: any }) => (
  <>
    <CardHeader>
      <CardTitle className="text-lg text-[#00AEEF]">Energy & Strategy: DEV</CardTitle>
    </CardHeader>
    <CardContent className="text-sm font-mono grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
      <div className="space-y-3">
          <DataPoint label="Battery SoC" value="78%" valueClassName="text-cyan-400" />
          <DataPoint label="Energy Used" value="12.4 kWh" />
          <DataPoint label="Regen" value="+1.8 kWh" valueClassName="text-green-400" />
          <DataPoint label="Est. Range" value="18 Laps" />
          <DataPoint label="Batt. Temp" value="55°C" />
      </div>
      <div className="space-y-3">
          <DataPoint label="Driver State" value={<Badge variant="secondary" className="bg-yellow-500/10 text-yellow-400">P1 - Conserving</Badge>} />
          <DataPoint label="Current Lap" value={`${currentLap} / ${selectedCircuit.totalLaps}`} />
          <DataPoint label="Power Mode" value={<Badge variant="secondary" className="bg-purple-500/10 text-purple-400">RACE</Badge>} />
          <DataPoint label="Attack Modes" value="1 / 2 available" />
          <DataPoint label="Pace vs. Target" value="+0.05s" valueClassName="text-red-400" />
      </div>
    </CardContent>
  </>
);

export default function StrategyPanel() {
  const { selectedSeries, currentLap, selectedCircuit } = useSimulation();

  return (
    <Card className="bg-card border-border/50">
      {selectedSeries === 'FE' 
        ? <FEStrategyPanel currentLap={currentLap} selectedCircuit={selectedCircuit} />
        : <F1StrategyPanel currentLap={currentLap} selectedCircuit={selectedCircuit} />
      }
    </Card>
  );
}