"use client";

import { motion } from 'framer-motion';
import { Car, Bolt, Bike } from 'lucide-react';
import SeriesCard from './series-card';

type Series = 'F1' | 'FE' | 'MotoGP';

const seriesData = [
  { 
    id: 'F1' as Series, 
    name: 'Formula 1', 
    subtitle: 'Pace & strategy focus: DRS, tyre wear, and optimal pit windows.',
    icon: <Car className="size-12" /> 
  },
  { 
    id: 'FE' as Series, 
    name: 'Formula E', 
    subtitle: 'Energy management: Battery SoC, regenerative braking, and efficiency.',
    icon: <Bolt className="size-12" />
  },
  { 
    id: 'MotoGP' as Series, 
    name: 'MotoGP', 
    subtitle: 'Rider dynamics: Lean angle, grip heatmaps, and throttle/brake inputs.',
    icon: <Bike className="size-12" />
  },
];

interface SelectionScreenProps {
  onSelectSeries: (series: Series) => void;
}

export default function SelectionScreen({ onSelectSeries }: SelectionScreenProps) {
  return (
    <motion.div 
        className="min-h-[calc(100vh-theme(spacing.16))] w-full flex flex-col items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
    >
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-center mb-12">
        What do you want to simulate today?
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-6xl">
        {seriesData.map((series, index) => (
          <motion.div
            key={series.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.4 }}
          >
            <SeriesCard 
              series={series}
              onSelect={() => onSelectSeries(series.id)}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
