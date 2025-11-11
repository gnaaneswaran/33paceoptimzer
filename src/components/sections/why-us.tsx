import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Pro-grade training, zero track cost",
    description: "Practice racecraft, braking points and strategy repeatedly without expensive track time — realistic physics and tire models let drivers improve measurable lap time.",
    imageId: "pro-grade-training",
  },
  {
    title: "Official-grade telemetry & analytics",
    description: "Detailed telemetry (speed, throttle, gear, sector deltas) and replay tools give engineers and drivers actionable insight — the same metrics used by professional teams.",
    imageId: "telemetry-analytics",
  },
  {
    title: "Weather & scenario realism",
    description: "Dynamic weather and track-temperature simulation let you rehearse rain, safety cars and strategy shifts — train for conditions rarely encountered in a single track day.",
    imageId: "weather-realism",
  },
  {
    title: "Accessible, scalable competition",
    description: "From casual simracing to esports events: scalable multiplayer, low-latency leaderboards, and replay archives enable tournaments, broadcast overlays, and community growth.",
    imageId: "scalable-competition",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-card border-y">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            The Ultimate Race Command Center
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            Gain an unfair advantage with tools designed for champions.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const image = PlaceHolderImages.find(p => p.id === feature.imageId);
            return (
              <Card 
                key={feature.title} 
                className="bg-background/50 border-border/50 overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10"
              >
                {image && (
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      data-ai-hint={image.imageHint}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-lg font-bold">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
