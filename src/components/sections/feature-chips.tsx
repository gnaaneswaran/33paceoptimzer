import { Badge } from "@/components/ui/badge";
import { Activity, BrainCircuit, Trophy, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Feature = {
  name: string;
  icon: LucideIcon;
};

const features: Feature[] = [
  { name: "Telemetry", icon: Activity },
  { name: "Strategy AI", icon: BrainCircuit },
  { name: "Live Leaderboards", icon: Trophy },
  { name: "Replay & Analysis", icon: Video },
];

export default function FeatureChips() {
  return (
    <section id="features" className="py-12 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {features.map((feature) => (
            <Badge
              key={feature.name}
              variant="secondary"
              className="py-2 px-4 text-sm font-medium border border-border/60 cursor-default"
            >
              <feature.icon className="mr-2 h-4 w-4 text-primary" />
              {feature.name}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
