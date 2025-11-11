import { Badge } from "@/components/ui/badge";

const features: string[] = [
  "Telemetry",
  "Strategy AI",
  "Live Leaderboards",
  "Replay & Analysis",
];

const FeatureIcon = () => (
  <div className="mr-2 h-3 w-3 relative">
    <div className="absolute h-full w-full rounded-full bg-primary/50" />
    <div className="absolute h-full w-full rounded-full bg-primary animate-ping" />
  </div>
);


export default function FeatureChips() {
  return (
    <section id="features" className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {features.map((feature) => (
            <Badge
              key={feature}
              variant="secondary"
              className="py-2 px-4 text-sm font-medium border border-border/60 cursor-default"
            >
              <FeatureIcon />
              {feature}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
