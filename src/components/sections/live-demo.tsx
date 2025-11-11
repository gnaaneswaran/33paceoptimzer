"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

const initialDrivers = [
  { pos: 1, name: 'VER', teamColor: '#3671C6', interval: '+0.000', change: 'none' },
  { pos: 2, name: 'LEC', teamColor: '#F91536', interval: '+0.283', change: 'none' },
  { pos: 3, name: 'NOR', teamColor: '#FF8000', interval: '+0.511', change: 'none' },
  { pos: 4, name: 'SAI', teamColor: '#F91536', interval: '+0.888', change: 'none' },
  { pos: 5, name: 'PER', teamColor: '#3671C6', interval: '+1.204', change: 'none' },
  { pos: 6, name: 'HAM', teamColor: '#6CD3BF', interval: '+1.532', change: 'none' },
  { pos: 7, name: 'RUS', teamColor: '#6CD3BF', interval: '+1.881', change: 'none' },
  { pos: 8, name: 'ALO', teamColor: '#358C75', interval: '+2.450', change: 'none' },
];

type Driver = typeof initialDrivers[0];

const ChangeIcon = ({ change }: { change: 'up' | 'down' | 'none' }) => {
    if (change === 'up') return <ArrowUp className="h-3 w-3 text-green-400" />;
    if (change === 'down') return <ArrowDown className="h-3 w-3 text-red-400" />;
    return <Minus className="h-3 w-3 text-muted-foreground" />;
};


export default function LiveDemo() {
  const [drivers, setDrivers] = useState<Driver[]>(initialDrivers);

  useEffect(() => {
    const interval = setInterval(() => {
      setDrivers(prevDrivers => {
        const newDrivers = [...prevDrivers];
        
        // Simulate a position swap
        const i = Math.floor(Math.random() * (newDrivers.length -1));
        const j = i + 1;

        if (Math.random() > 0.7) { // 30% chance of a swap
            // Swap drivers
            [newDrivers[i], newDrivers[j]] = [newDrivers[j], newDrivers[i]];

            // Update positions and change status
            newDrivers[i].pos = i + 1;
            newDrivers[i].change = 'down';
            newDrivers[j].pos = j + 1;
            newDrivers[j].change = 'up';
        } else {
             // Reset changes if no swap
            newDrivers.forEach(d => d.change = 'none');
        }

        // Update intervals
        let lastTime = 0;
        return newDrivers.map((driver, index) => {
            if (index > 0) {
                lastTime += Math.random() * 0.3 + 0.1;
                driver.interval = `+${lastTime.toFixed(3)}`;
            } else {
                driver.interval = '+0.000';
            }
            // Temporarily keep old pos for animation
            const oldDriver = prevDrivers.find(d => d.name === driver.name);
            return { ...driver, oldPos: oldDriver?.pos ?? driver.pos };
        });
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="live-demo" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary">
            Live Leaderboard Simulation
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            Watch our simulation engine in action with a real-time mock leaderboard.
          </p>
        </div>
        
        <div className="flex justify-center">
            <Card className="w-full max-w-md bg-card border-border/50">
                <CardHeader>
                    <CardTitle className="text-lg flex justify-between items-center">
                        <span>Live Standings</span>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-muted-foreground">LAP 52/71</span>
                            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                        </div>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative font-mono text-sm">
                        <AnimatePresence>
                        {drivers.map((driver) => (
                            <motion.div
                                key={driver.name}
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1, y: (driver.pos - 1) * 36 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="absolute w-full h-9 flex items-center justify-between px-2 rounded-md"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="w-4 text-center text-muted-foreground">{driver.pos}</span>
                                    <div className="w-1 h-4 rounded-full" style={{ backgroundColor: driver.teamColor }}></div>
                                    <span className="font-bold">{driver.name}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={cn("text-muted-foreground", driver.change === 'up' && 'text-green-400', driver.change === 'down' && 'text-red-400' )}>{driver.interval}</span>
                                    <ChangeIcon change={driver.change as any} />
                                </div>
                            </motion.div>
                        ))}
                        </AnimatePresence>
                        <div style={{ height: drivers.length * 36 }} />
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
