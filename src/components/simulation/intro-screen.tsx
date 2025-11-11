"use client";

import { motion } from 'framer-motion';
import { useSimulation } from '@/context/simulation-context';
import { Button } from '@/components/ui/button';

type Series = 'F1' | 'FE' | 'MotoGP';

const seriesTaglines: Record<Series, string> = {
  F1: "Precision. Power. Performance.",
  FE: "Efficiency in Every Electron.",
  MotoGP: "Lean, Grip, and Glory."
};

export default function IntroScreen() {
    const { selectedSeries, setSimulationState } = useSimulation();

    if (!selectedSeries) return null;

    return (
        <motion.div 
            className="min-h-[calc(100vh-theme(spacing.16))] w-full flex flex-col items-center justify-center p-4 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6">
                {seriesTaglines[selectedSeries]}
            </h1>
            <motion.p 
                className="text-lg text-muted-foreground mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
            >
                Prepare your grid for simulation...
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
                >
                    Simulate Race
                </Button>
            </motion.div>
        </motion.div>
    );
}
