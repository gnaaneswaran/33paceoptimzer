"use client";

import { motion } from 'framer-motion';
import { useSimulation } from '@/context/simulation-context';
import { Button } from '@/components/ui/button';

type Series = 'F1' | 'FE' | 'MotoGP';

const seriesContent: Record<Series, { tagline: string, subline: string }> = {
  F1: {
    tagline: "Precision. Power. Performance.",
    subline: "Prepare your grid for simulation...",
  },
  FE: {
    tagline: "Efficiency in Every Electron.",
    subline: "Prepare your grid for simulation — manage energy, battery, and regenerative braking strategy.",
  },
  MotoGP: {
    tagline: "Lean, Grip, and Glory.",
    subline: "Prepare your grid for simulation...",
  },
};

export default function IntroScreen() {
    const { selectedSeries, setSimulationState } = useSimulation();

    if (!selectedSeries) return null;
    
    const content = seriesContent[selectedSeries];

    return (
        <motion.div 
            className="min-h-[calc(100vh-theme(spacing.16))] w-full flex flex-col items-center justify-center p-4 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6">
                {content.tagline}
            </h1>
            <motion.p 
                className="text-lg text-muted-foreground mb-12 max-w-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
            >
                {content.subline}
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
            >
                <Button 
                    size="lg" 
                    className="font-semibold text-base haas-glow haas-glow-hover transition-transform duration-300 hover:scale-105"
                    onClick={() => setSimulationState('dashboard')}
                    style={selectedSeries === 'FE' ? { backgroundColor: '#00AEEF', textShadow: '0 0 8px rgba(0,174,239,0.5)' } : {}}
                >
                    Simulate Race
                </Button>
            </motion.div>
        </motion.div>
    );
}