"use client";

import { motion } from 'framer-motion';

interface SeriesCardProps {
  series: {
    id: string;
    name: string;
    subtitle: string;
    icon: React.ReactNode;
  };
  onSelect: () => void;
}

export default function SeriesCard({ series, onSelect }: SeriesCardProps) {
  return (
    <motion.div
      onClick={onSelect}
      onKeyDown={(e) => e.key === 'Enter' && onSelect()}
      role="button"
      tabIndex={0}
      aria-label={`Select ${series.name}`}
      className="relative group w-full h-full p-8 flex flex-col items-center justify-center text-center bg-card border border-border/50 rounded-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/50 transition-colors duration-300 group-hover:haas-glow" />
      
      <div className="mb-6 text-primary group-hover:text-primary transition-colors duration-300">
        {series.icon}
      </div>
      
      <h2 className="text-2xl font-bold mb-2 text-foreground">{series.name}</h2>
      <p className="text-sm text-muted-foreground max-w-xs">{series.subtitle}</p>
    </motion.div>
  );
}
