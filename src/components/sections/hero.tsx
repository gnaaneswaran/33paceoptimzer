"use client";

import { Button } from "@/components/ui/button";
import F1Car from "@/components/f1-car";

export default function Hero() {
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 hero-gradient z-10" />
        <div 
          className="absolute inset-0 z-0 opacity-[0.03]" 
          style={{
            backgroundImage: "url('/track-texture.svg')",
            backgroundRepeat: 'repeat',
          }}
        />
        <div className="absolute inset-0 speed-lines z-20" />
      </div>

      <div className="relative z-30 container mx-auto px-4 md:px-6 grid grid-cols-12 gap-8 items-center">
        <div className="hidden lg:block lg:col-span-4">
          <F1Car />
        </div>
        <div className="col-span-12 lg:col-span-8 flex flex-col items-center lg:items-start text-center lg:text-left">
          <h1 
            className="font-extrabold text-foreground tracking-tighter"
            style={{ fontSize: 'clamp(40px, 8vw, 96px)', lineHeight: 1.1 }}
          >
            Simulate the Unpredictable.
          </h1>
          <p className="max-w-xl mt-6 text-base md:text-lg text-foreground/80">
            Experience live event simulations for Formula 1, Formula E, and intelligent traffic systems — powered by Monte Carlo intelligence.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
            <Button 
              size="lg" 
              className="font-semibold text-base shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-105 hover:shadow-primary/40 focus:scale-105 focus:shadow-primary/40"
            >
              Start Simulation
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="font-semibold text-base bg-transparent md:bg-background/20 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-accent/80 focus:scale-105"
            >
              View Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
