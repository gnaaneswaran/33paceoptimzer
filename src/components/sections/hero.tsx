"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

const MotionShape = () => (
  <div className="relative w-full h-full flex items-center justify-center opacity-30 md:opacity-50">
     <div className="absolute w-[200px] h-[300px] bg-primary/20 rounded-full blur-3xl animate-pulse" />
     <div 
        className="absolute w-full h-full"
        style={{
            background: `
                repeating-linear-gradient(
                    -45deg,
                    hsl(var(--primary) / 0.1),
                    hsl(var(--primary) / 0.1) 2px,
                    transparent 2px,
                    transparent 10px
                )
            `
        }}
     />
  </div>
);

const TelemetryPanel = () => (
    <div 
        className="relative w-full h-64 rounded-lg p-4 overflow-hidden border border-primary/20"
        style={{
             background: 'linear-gradient(180deg, rgba(230,0,43,0.08), rgba(0,0,0,0))'
        }}
    >
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-primary/20 via-primary/10 to-transparent animate-pulse" />
        <div className="relative h-full w-full">
            <p className="text-xs font-mono text-primary animate-pulse">LIVE TELEMETRY</p>
        </div>
        <style jsx>{`
            .bg-grid-pattern {
                background-image:
                    linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
                    linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px);
                background-size: 20px 20px;
            }
        `}</style>
    </div>
);


export default function Hero() {
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 speed-lines" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 grid grid-cols-12 gap-8 items-center">
        
        <div className="hidden lg:block lg:col-span-3">
          <MotionShape />
        </div>
        
        <div className="col-span-12 lg:col-span-6 flex flex-col items-center text-center">
          <h1 
            className="font-black tracking-tighter text-foreground"
            style={{ fontSize: 'clamp(40px, 8vw, 96px)', lineHeight: 1.05 }}
          >
            <span className="font-extrabold">Simulate</span> the Unpredictable.
          </h1>
          <p className="max-w-xl mt-6 text-base md:text-lg text-foreground/80">
            Experience live event simulations for Formula 1, Formula E, and intelligent traffic systems — powered by Monte Carlo intelligence.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
            <Button 
              asChild
              size="lg" 
              className="font-semibold text-base haas-glow haas-glow-hover transition-transform duration-300 hover:scale-105"
            >
              <Link href="/simulation">Start Simulation</Link>
            </Button>
            <Button 
              asChild
              variant="outline" 
              size="lg" 
              className="font-semibold text-base bg-transparent border-primary text-foreground backdrop-blur-sm transition-transform duration-300 hover:scale-105 hover:bg-primary/10"
            >
              <Link href="/simulation">View Demo</Link>
            </Button>
          </div>
            <div className="mt-12 flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-sm text-muted-foreground font-mono">
                <span>Agents Active: 120</span>
                <span className="text-primary/50 text-xs">•</span>
                <span>Avg Update: 180 ms</span>
                <span className="text-primary/50 text-xs">•</span>
                <span>Domains: 3</span>
            </div>
        </div>

        <div className="hidden lg:block lg:col-span-3">
           <TelemetryPanel />
        </div>
      </div>
    </section>
  );
}
