"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const series = [
  { id: "f1", name: "Formula 1", tooltip: "Pace & strategy focus: DRS, tyre wear, and optimal pit windows." },
  { id: "fe", name: "Formula E", tooltip: "Energy management: Battery SoC, regenerative braking, and efficiency." },
  { id: "motogp", name: "MotoGP", tooltip: "Rider dynamics: Lean angle, grip heatmaps, and throttle/brake inputs." },
];

export default function SeriesSelector() {
  const [activeTab, setActiveTab] = useState(series[0].id);

  return (
    <TooltipProvider>
      <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-card border border-border/50">
          {series.map((s) => (
            <Tooltip key={s.id} delayDuration={0}>
              <TooltipTrigger asChild>
                <TabsTrigger value={s.id} className="text-xs sm:text-sm data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:font-bold">
                  {s.name}
                </TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>{s.tooltip}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TabsList>
      </Tabs>
    </TooltipProvider>
  );
}
